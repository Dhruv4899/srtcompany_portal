import {
  Zap,
  Plug,
  Gauge,
  HardHat,
  ShieldCheck,
  Link2,
  Wrench,
  Hammer,
  Lightbulb,
} from "lucide-react";

// Category id -> icon. SupplySection aur ProductCard dono yahin se lete hain.
export const categoryIcons = {
  switchgear: Zap,
  "wires-cables": Plug,
  "measuring-testing": Gauge,
  "tools-tackles": Hammer,
  "safety-products": HardHat,
  "earthing-materials": ShieldCheck,
  lugs: Link2,
  lighting: Lightbulb,
  hardware: Wrench,
};

export const iconFor = (categoryId) => categoryIcons[categoryId] || Wrench;
