// src/components/Particles.d.ts
import { FC } from "react";

export interface StaggeredMenuProps {
  position: string;
  items: typeof menuItems;
  socialItems: typeof socialItems;
  displaySocials: boolean;
  displayItemNumbering: boolean;
  menuButtonColor: string;
  openMenuButtonColor: string;
  changeMenuColorOnOpen: boolean;
  colors: string[];
  logoUrl: string;
  accentColor: string;
  onMenuOpen: () => void;
  onMenuClose: () => void;
}

declare const StaggeredMenu: FC<StaggeredMenuProps>;
export default StaggeredMenu;
