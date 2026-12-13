import { forwardRef, type ImgHTMLAttributes } from 'react';
// Official brand-kit files, byte-identical to the manual's brand-kit (assets/brand,
// checked against assets/brand/SHA256SUMS). They are never recoloured or cropped.
import logoHorizontal from '../../../../assets/brand/logos/omnitok-logo-horizontal.png';
import logoPurple from '../../../../assets/brand/logos/omnitok-logo-purple.png';
import logoTransparent from '../../../../assets/brand/logos/omnitok-logo-transparent.png';
import isotipo from '../../../../assets/brand/logos/omnitok-isotipo.png';
import lockupSolo from '../../../../assets/brand/lockups/omnitok-solo.png';
import lockupDsa from '../../../../assets/brand/lockups/omnitok-dsa.png';
import lockupContent from '../../../../assets/brand/lockups/omnitok-content.png';
import lockupPim from '../../../../assets/brand/lockups/omnitok-pim.png';
import lockupSuite from '../../../../assets/brand/lockups/omnitok-suite.png';
import glyphDsa from '../../../../assets/brand/glifos/burbuja-dsa.svg';
import glyphContent from '../../../../assets/brand/glifos/burbuja-content.svg';
import glyphPim from '../../../../assets/brand/glifos/burbuja-pim.svg';
import appIconDsa from '../../../../assets/brand/iconos-app/dsa.svg';
import appIconContent from '../../../../assets/brand/iconos-app/content.svg';
import appIconPim from '../../../../assets/brand/iconos-app/pim.svg';
import appIconSuite from '../../../../assets/brand/iconos-app/suite.svg';

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & { alt?: string };
type Asset = { src: string; width: number; height: number };

export type OmnitokLogoVariant = 'horizontal' | 'purple' | 'transparent' | 'isotipo';

const logos: Record<OmnitokLogoVariant, Asset> = {
  horizontal: { src: logoHorizontal, width: 674, height: 134 },
  purple: { src: logoPurple, width: 490, height: 500 },
  transparent: { src: logoTransparent, width: 490, height: 500 },
  isotipo: { src: isotipo, width: 365, height: 410 },
};

export interface OmnitokLogoProps extends ImgProps {
  /**
   * `horizontal`: wordmark in one line, purple (default).
   * `purple`: stacked wordmark, purple. `transparent`: stacked wordmark in white,
   * for dark surfaces. `isotipo`: the speech-bubble mark alone.
   */
  variant?: OmnitokLogoVariant;
}

/** Official Omnitok logo. Size it with `className` or `style` (height, auto width). */
export const OmnitokLogo = forwardRef<HTMLImageElement, OmnitokLogoProps>(
  ({ variant = 'horizontal', alt = 'Omnitok', ...props }, ref) => (
    <img ref={ref} alt={alt} {...logos[variant]} {...props} />
  ),
);
OmnitokLogo.displayName = 'OmnitokLogo';

export type ModuleLockupName = 'solo' | 'dsa' | 'content' | 'pim' | 'suite';

const lockups: Record<ModuleLockupName, Asset & { alt: string }> = {
  solo: { src: lockupSolo, width: 2100, height: 420, alt: 'Omnitok' },
  dsa: { src: lockupDsa, width: 2400, height: 225, alt: 'Omnitok DSA' },
  content: { src: lockupContent, width: 2400, height: 225, alt: 'Omnitok Content' },
  pim: { src: lockupPim, width: 2400, height: 225, alt: 'Omnitok PIM' },
  suite: { src: lockupSuite, width: 1770, height: 384, alt: 'Omnitok Suite' },
};

export interface ModuleLockupProps extends ImgProps {
  /** `solo` is Omnitok alone; `suite` is the three modules together. */
  module: ModuleLockupName;
}

/**
 * Official lockup "omnitok | <module>" (PNG 3x, transparent background).
 *
 * Known defect of the brand-kit files (2026-12): the wordmark area of the five
 * lockups is a flat, fully opaque #393689 rectangle, not the word "omnitok". Do not use this component in a product screen until design
 * supplies corrected files; the files are kept as delivered.
 */
export const ModuleLockup = forwardRef<HTMLImageElement, ModuleLockupProps>(
  ({ module, alt, ...props }, ref) => {
    const { alt: defaultAlt, ...asset } = lockups[module];
    return <img ref={ref} alt={alt ?? defaultAlt} {...asset} {...props} />;
  },
);
ModuleLockup.displayName = 'ModuleLockup';

export type ModuleGlyphName = 'dsa' | 'content' | 'pim';

const glyphs: Record<ModuleGlyphName, Asset & { alt: string }> = {
  dsa: { src: glyphDsa, width: 98, height: 111, alt: 'Omnitok DSA' },
  content: { src: glyphContent, width: 98, height: 111, alt: 'Omnitok Content' },
  pim: { src: glyphPim, width: 98, height: 111, alt: 'Omnitok PIM' },
};

export interface ModuleGlyphProps extends ImgProps {
  module: ModuleGlyphName;
}

/** Module bubble glyph (brand-kit "glifos"). Interfaces only, per the manual. */
export const ModuleGlyph = forwardRef<HTMLImageElement, ModuleGlyphProps>(
  ({ module, alt, ...props }, ref) => {
    const { alt: defaultAlt, ...asset } = glyphs[module];
    return <img ref={ref} alt={alt ?? defaultAlt} {...asset} {...props} />;
  },
);
ModuleGlyph.displayName = 'ModuleGlyph';

export type ModuleAppIconName = ModuleGlyphName | 'suite';

const appIcons: Record<ModuleAppIconName, Asset & { alt: string }> = {
  dsa: { src: appIconDsa, width: 104, height: 104, alt: 'Omnitok DSA' },
  content: { src: appIconContent, width: 104, height: 104, alt: 'Omnitok Content' },
  pim: { src: appIconPim, width: 104, height: 104, alt: 'Omnitok PIM' },
  suite: { src: appIconSuite, width: 104, height: 104, alt: 'Omnitok Suite' },
};

export interface ModuleAppIconProps extends ImgProps {
  module: ModuleAppIconName;
}

/** App icon 104x104 (brand-kit "iconos-app"). */
export const ModuleAppIcon = forwardRef<HTMLImageElement, ModuleAppIconProps>(
  ({ module, alt, ...props }, ref) => {
    const { alt: defaultAlt, ...asset } = appIcons[module];
    return <img ref={ref} alt={alt ?? defaultAlt} {...asset} {...props} />;
  },
);
ModuleAppIcon.displayName = 'ModuleAppIcon';
