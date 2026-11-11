
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type VelvanaButtonProps = {
  children: ReactNode;
  className?: string;
  icon?: boolean;
} & React.ComponentProps<typeof Button>;

export function VelvanaButton({
  children,
  className,
  icon = false,
  ...props
}: VelvanaButtonProps) {
  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
    >
      <Button
        {...props}
        className={cn(
          "rounded-full bg-primary px-8 py-6 text-base font-semibold text-primary-foreground shadow-md transition-all hover:shadow-xl",
          className
        )}
      >
        {children}

        {icon && <ArrowRight className="ml-2 h-4 w-4" />}
      </Button>
    </motion.div>
  );
}