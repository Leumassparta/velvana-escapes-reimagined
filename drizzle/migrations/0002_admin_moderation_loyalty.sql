-- ===== Review moderation =====
ALTER TABLE public.reviews ADD COLUMN status text NOT NULL DEFAULT 'pending';
UPDATE public.reviews SET status = 'approved';
ALTER TABLE public.reviews ADD CONSTRAINT reviews_status_check CHECK (status IN ('pending', 'approved', 'rejected'));
GRANT SELECT (status) ON public.reviews TO anon;

DROP POLICY "Public can read reviews" ON public.reviews;
CREATE POLICY "Public can read approved reviews" ON public.reviews FOR SELECT TO anon, authenticated USING (status = 'approved');
CREATE POLICY "Users read own reviews" ON public.reviews FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins read all reviews" ON public.reviews FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins moderate reviews" ON public.reviews FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete reviews" ON public.reviews FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Members' new or edited reviews always wait for approval; admins and imports keep the given status.
CREATE OR REPLACE FUNCTION public.set_review_author()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  SELECT p.name, p.image INTO NEW.author_name, NEW.author_image FROM public.profiles p WHERE p.id = NEW.user_id;
  NEW.updated_at = now();
  IF auth.uid() IS NOT NULL AND NOT public.has_role(auth.uid(), 'admin') THEN
    NEW.status = 'pending';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.set_review_author() FROM PUBLIC, anon, authenticated;

-- ===== Inquiries: service requests + status tracking =====
ALTER TABLE public.inquiries DROP CONSTRAINT inquiries_kind_check;
ALTER TABLE public.inquiries ADD CONSTRAINT inquiries_kind_check CHECK (kind IN ('contact', 'booking', 'flights', 'hotels', 'visa', 'insurance'));
ALTER TABLE public.inquiries ADD COLUMN status text NOT NULL DEFAULT 'new';
ALTER TABLE public.inquiries ADD CONSTRAINT inquiries_status_check CHECK (status IN ('new', 'in_progress', 'confirmed', 'closed'));
ALTER TABLE public.inquiries ADD COLUMN admin_notes text;
ALTER TABLE public.inquiries ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
GRANT UPDATE (status, admin_notes) ON public.inquiries TO authenticated;

DROP POLICY "Anyone can send an inquiry" ON public.inquiries;
CREATE POLICY "Anyone can send an inquiry" ON public.inquiries FOR INSERT TO anon, authenticated
  WITH CHECK (
    length(name) BETWEEN 1 AND 200
    AND length(email) BETWEEN 3 AND 320
    AND coalesce(length(message), 0) <= 5000
    AND status = 'new'
    AND admin_notes IS NULL
  );
CREATE POLICY "Admins update inquiries" ON public.inquiries FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER inquiries_updated_at BEFORE UPDATE ON public.inquiries FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ===== Bookings created by admins from booking requests =====
ALTER TABLE public.bookings ADD COLUMN inquiry_id uuid REFERENCES public.inquiries(id) ON DELETE SET NULL;
ALTER TABLE public.bookings ADD COLUMN title text;
ALTER TABLE public.bookings ADD COLUMN points_awarded integer NOT NULL DEFAULT 0;
CREATE INDEX bookings_inquiry_idx ON public.bookings(inquiry_id);
GRANT INSERT ON public.bookings TO authenticated;
CREATE POLICY "Admins create bookings" ON public.bookings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== Loyalty: 1 point per US dollar on confirmed/completed bookings =====
CREATE OR REPLACE FUNCTION public.loyalty_tier_for(_points integer)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT CASE
    WHEN _points >= 10000 THEN 'Legend'
    WHEN _points >= 5000 THEN 'Voyager'
    WHEN _points >= 1000 THEN 'Adventurer'
    ELSE 'Explorer'
  END
$$;

CREATE OR REPLACE FUNCTION public.award_booking_points()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target integer;
  previous integer;
  delta integer;
BEGIN
  target := CASE
    WHEN NEW.status IN ('confirmed', 'completed') AND upper(NEW.currency) = 'USD' THEN greatest(floor(NEW.amount)::integer, 0)
    ELSE 0
  END;
  -- Imported bookings (no signed-in user) are already counted in the imported points balance.
  IF TG_OP = 'INSERT' AND auth.uid() IS NULL THEN
    NEW.points_awarded := target;
    RETURN NEW;
  END IF;
  previous := CASE WHEN TG_OP = 'UPDATE' THEN OLD.points_awarded ELSE 0 END;
  delta := target - previous;
  NEW.points_awarded := target;
  IF delta <> 0 THEN
    INSERT INTO public.loyalty_points (user_id, points, tier)
    VALUES (NEW.user_id, greatest(delta, 0), public.loyalty_tier_for(greatest(delta, 0)))
    ON CONFLICT (user_id) DO UPDATE
      SET points = greatest(public.loyalty_points.points + delta, 0),
          tier = public.loyalty_tier_for(greatest(public.loyalty_points.points + delta, 0));
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.award_booking_points() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER bookings_award_points BEFORE INSERT OR UPDATE OF status, amount, currency ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.award_booking_points();

-- ===== Admin uploads for catalog photos =====
CREATE POLICY "Admins upload media" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update media" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete media" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));