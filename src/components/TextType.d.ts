// src/components/Particles.d.ts
import { FC } from "react";

export interface TextTypeProps {
  text: string[];
  typingSpeed: number;
  pauseDuration: number;
  showCursor: boolean;
  cursorCharacter: string;
}

declare const TextType: FC<TextTypeProps>;
export default TextType;
