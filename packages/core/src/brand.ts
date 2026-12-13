// Entry point of @omnitok/ui/brand. Separate from the main entry on purpose: the
// logo files are inlined (Vite does that in library mode) and weigh ~315 KB as
// base64, which the components bundle must not carry for consumers that do not
// use them.
export {
  OmnitokLogo,
  ModuleLockup,
  ModuleGlyph,
  ModuleAppIcon,
} from './brand/logos';
export type {
  OmnitokLogoProps,
  OmnitokLogoVariant,
  ModuleLockupProps,
  ModuleLockupName,
  ModuleGlyphProps,
  ModuleGlyphName,
  ModuleAppIconProps,
  ModuleAppIconName,
} from './brand/logos';
