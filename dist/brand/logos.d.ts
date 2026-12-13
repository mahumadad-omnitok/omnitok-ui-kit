import { ImgHTMLAttributes } from 'react';

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
    alt?: string;
};
export type OmnitokLogoVariant = 'horizontal' | 'purple' | 'transparent' | 'isotipo';
export interface OmnitokLogoProps extends ImgProps {
    /**
     * `horizontal`: wordmark in one line, purple (default).
     * `purple`: stacked wordmark, purple. `transparent`: stacked wordmark in white,
     * for dark surfaces. `isotipo`: the speech-bubble mark alone.
     */
    variant?: OmnitokLogoVariant;
}
/** Official Omnitok logo. Size it with `className` or `style` (height, auto width). */
export declare const OmnitokLogo: import('react').ForwardRefExoticComponent<OmnitokLogoProps & import('react').RefAttributes<HTMLImageElement>>;
export type ModuleLockupName = 'solo' | 'dsa' | 'content' | 'pim' | 'suite';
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
export declare const ModuleLockup: import('react').ForwardRefExoticComponent<ModuleLockupProps & import('react').RefAttributes<HTMLImageElement>>;
export type ModuleGlyphName = 'dsa' | 'content' | 'pim';
export interface ModuleGlyphProps extends ImgProps {
    module: ModuleGlyphName;
}
/** Module bubble glyph (brand-kit "glifos"). Interfaces only, per the manual. */
export declare const ModuleGlyph: import('react').ForwardRefExoticComponent<ModuleGlyphProps & import('react').RefAttributes<HTMLImageElement>>;
export type ModuleAppIconName = ModuleGlyphName | 'suite';
export interface ModuleAppIconProps extends ImgProps {
    module: ModuleAppIconName;
}
/** App icon 104x104 (brand-kit "iconos-app"). */
export declare const ModuleAppIcon: import('react').ForwardRefExoticComponent<ModuleAppIconProps & import('react').RefAttributes<HTMLImageElement>>;
export {};
//# sourceMappingURL=logos.d.ts.map