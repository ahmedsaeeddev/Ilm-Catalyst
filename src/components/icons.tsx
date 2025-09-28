import Image from 'next/image';
import type { SVGProps } from "react";
import { cn } from '@/lib/utils';

export function IlmCatalystLogo({ className, ...props }: Omit<React.ComponentProps<typeof Image>, 'src' | 'alt'> & {className?: string}) {
  return (
    <div className={cn("bg-white rounded-full p-1", className)}>
        <Image
        src="https://raw.githubusercontent.com/ahmedsaeeddev/ilmCatalyst/main/ILMCATALYST.png"
        alt="IlmCatalyst Logo"
        width={40}
        height={40}
        {...props}
        />
    </div>
  );
}
