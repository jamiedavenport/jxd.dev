// The site's icon set: Lucide, drawn by src/components/Icon.astro with square ends and mitred joins
// to match the square buttons and panel line art. Add an icon here before using it, so the set
// stays small. Kept in TypeScript so data files such as the catalog can name icons with type checks.
// Where Lucide has no fitting icon, src/lib/custom-icons.ts draws one to the same rules.
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  DraftingCompass,
  FlaskConical,
  Globe,
  Handshake,
  Layers,
  LifeBuoy,
  Star,
  Mail,
  Menu,
  Minus,
  NotebookPen,
  Package,
  PanelsTopLeft,
  Plus,
  Puzzle,
  Rocket,
  Wrench,
  X,
} from "@lucide/astro";
import { customIcons } from "@/lib/custom-icons";

export const icons = {
  arrowRight: ArrowRight,
  calendar: Calendar,
  check: Check,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  close: X,
  compass: DraftingCompass,
  flask: FlaskConical,
  globe: Globe,
  handshake: Handshake,
  layers: Layers,
  lifeBuoy: LifeBuoy,
  mail: Mail,
  menu: Menu,
  minus: Minus,
  notebook: NotebookPen,
  package: Package,
  plus: Plus,
  puzzle: Puzzle,
  rocket: Rocket,
  star: Star,
  website: PanelsTopLeft,
  wrench: Wrench,
  ...customIcons,
};

export type IconName = keyof typeof icons;
