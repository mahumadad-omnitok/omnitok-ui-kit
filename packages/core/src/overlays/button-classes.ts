import { cva } from 'class-variance-authority';

// Classes of AlertDialogAction and AlertDialogCancel. They reproduce the "default"
// and "outline" variants of the shadcn `buttonVariants` that admin-ui uses today,
// on the overlay tokens, so the dialog does not depend on the kit's Button.
export const overlayButton = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-overlay-control text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-5 py-2',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:ring-primary',
        outline:
          'border border-overlay-border bg-overlay-background hover:bg-overlay-muted hover:text-overlay-surface-foreground focus-visible:ring-overlay-ring',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);
