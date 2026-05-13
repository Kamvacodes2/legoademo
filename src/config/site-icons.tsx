import type { LucideIcon } from "lucide-react";
import {
  Star,
  BadgeCheck,
  Wind,
  Truck,
  Layers,
  Sofa,
  Brush,
  Wrench,
  Clock,
  ShieldCheck,
  MapPin,
} from "lucide-react";

export const siteIcons = {
  star: Star,
  badgeCheck: BadgeCheck,
  wind: Wind,
  truck: Truck,
  layers: Layers,
  sofa: Sofa,
  brush: Brush,
  wrench: Wrench,
  clock: Clock,
  shieldCheck: ShieldCheck,
  mapPin: MapPin,
} as const satisfies Record<string, LucideIcon>;

export type SiteIconKey = keyof typeof siteIcons;

export function SiteIcon({ name, className }: { name: SiteIconKey; className?: string }) {
  const I = siteIcons[name];
  return <I className={className} />;
}
