/**
 * Maps each file in `src/assets/` to exactly one UI role (no remote placeholders).
 *
 * | File                 | Where it appears on the page |
 * |----------------------|------------------------------|
 * | hero-cleaning.jpg    | Hero full-bleed background; “Carpet floor cleaning” service card (in-home context). |
 * | before-carpet.jpg    | Before/after slider — left / “Before” side only. |
 * | after-carpet.jpg     | Before/after slider — “After” side; “Carpet cleaning” service card (clean result). |
 * | upholstery.jpg       | “Upholstery cleaning” service card only. |
 * | rug.jpg              | “Rug cleaning” service card only. |
 */
import heroCleaning from "./hero-cleaning.jpg";
import beforeCarpet from "./before-carpet.jpg";
import afterCarpet from "./after-carpet.jpg";
import upholstery from "./upholstery.jpg";
import rug from "./rug.jpg";

export const landingImages = {
  heroBackground: heroCleaning,
  beforeAfter: {
    before: beforeCarpet,
    after: afterCarpet,
  },
  services: {
    carpetCleaning: afterCarpet,
    upholstery,
    rug,
    carpetFloor: heroCleaning,
  },
} as const;
