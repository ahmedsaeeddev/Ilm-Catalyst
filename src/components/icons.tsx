import Image from 'next/image';
import type { SVGProps } from "react";

export function IlmCatalystLogo(props: Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'> & {className?: string}) {
  return (
    <Image
      src="https://raw.githubusercontent.com/ahmedsaeeddev/ilmCatalyst/main/ILMCATALYST.png"
      alt="IlmCatalyst Logo"
      width={40}
      height={40}
      {...props}
    />
  );
}
