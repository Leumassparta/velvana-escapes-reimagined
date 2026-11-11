import { DESTINATIONS } from "./destinations";

export const CATEGORIES = [
  { name: "Coastal", description: "Turquoise waters, white sands, and the rhythm of the ocean.", color: "bg-blue-500" },
  { name: "Safari", description: "Game drives, the Big Five, and the wild heart of Africa.", color: "bg-amber-600" },
  { name: "Highlands", description: "Cool air, misty peaks, and hidden waterfalls.", color: "bg-green-600" },
  { name: "Desert", description: "Endless dunes, ancient cultures, and the silence of the sand.", color: "bg-orange-500" },
  { name: "Islands", description: "Secluded beaches, Swahili culture, and pristine marine life.", color: "bg-cyan-500" },
  { name: "Cultural", description: "Villages, traditions, markets, and the stories of the land.", color: "bg-purple-600" },
  { name: "Luxury", description: "Five-star camps, private lodges, and unforgettable moments.", color: "bg-velvana-gold" },
  { name: "Adventure", description: "Hiking, climbing, and the thrill of the unknown.", color: "bg-red-600" },
  { name: "Photography", description: "Golden light, dramatic landscapes, and unforgettable moments.", color: "bg-indigo-600" },
  { name: "Corporate", description: "Team retreats, meetings, and corporate experiences.", color: "bg-slate-600" },
  { name: "Student", description: "Educational adventures for curious minds.", color: "bg-teal-600" },
  { name: "Weekend", description: "Short escapes for when you need a break.", color: "bg-lime-600" },
];

export function getDestinationsByCategory(category: string) {
  return DESTINATIONS.filter((d) => d.category === category);
}