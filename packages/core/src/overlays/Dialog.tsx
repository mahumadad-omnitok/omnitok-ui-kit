import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from './cn';
import { useModalScroll } from './useModalScroll';
import { ScrollIndicator } from './ScrollIndicator';

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-overlay bg-overlay-backdrop/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

// Width scale of the modal. An explicit `className="max-w-..."` still wins through
// tailwind-merge (escape hatch, e.g. a full-screen modal).
const dialogSizes = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl',
} as const;

type DialogSize = keyof typeof dialogSizes;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & { showClose?: boolean; size?: DialogSize }
>(({ className, children, showClose = true, size = 'lg', ...props }, ref) => {
  const { scrollRef, canScrollUp, canScrollDown, isScrollable } = useModalScroll();

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        aria-modal="true"
        className={cn(
          'fixed left-[50%] top-[50%] z-modal grid w-full translate-x-[-50%] translate-y-[-50%] gap-4',
          dialogSizes[size],
          'bg-overlay-glass/95 backdrop-blur-xl border border-overlay-glass/20 shadow-2xl rounded-overlay-modal p-0',
          'duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
          'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
          // Responsive height and scroll handling
          'omk-modal-responsive overflow-hidden flex flex-col',
          className,
        )}
        {...props}
      >
        {/* Decorative gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-overlay-tint-from/50 via-transparent to-overlay-tint-to/50 pointer-events-none" />

        {/* Content wrapper with scroll */}
        <div className="relative flex flex-col overflow-hidden">
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-overlay omk-modal-scroll">
            {children}
          </div>

          {/* Scroll indicators */}
          <ScrollIndicator canScrollUp={canScrollUp} canScrollDown={canScrollDown} isScrollable={isScrollable} />
        </div>

        {showClose && (
          <DialogPrimitive.Close className="absolute right-4 top-4 z-30 rounded-overlay-control p-2 opacity-70 ring-offset-overlay-background transition-all hover:opacity-100 hover:bg-overlay-muted/80 focus:outline-none focus:ring-2 focus:ring-overlay-ring focus:ring-offset-2 disabled:pointer-events-none">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col space-y-2 text-center sm:text-left pb-4 border-b border-overlay-divider',
      // The scroll container has no vertical padding (only px), so the sticky header sits flush with
      // the top edge and its background covers the content when scrolling.
      // pr-8 reserves the room of the close button (absolute right-4) so a long title is not covered.
      'sticky top-0 z-sticky pt-overlay pr-8 bg-overlay-glass/95 backdrop-blur-sm',
      className,
    )}
    {...props}
  />
);
DialogHeader.displayName = 'DialogHeader';

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4 border-t border-overlay-divider mt-6',
      // Own bottom padding (the scroll container does not give it); see DialogHeader.
      'sticky bottom-0 z-sticky pb-overlay bg-overlay-glass/95 backdrop-blur-sm',
      className,
    )}
    {...props}
  />
);
DialogFooter.displayName = 'DialogFooter';

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      'text-2xl font-bold leading-none tracking-tight bg-gradient-to-r from-overlay-title-from to-overlay-title-to bg-clip-text text-transparent',
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn('text-sm text-overlay-text-secondary mt-1', className)} {...props} />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
