import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from './cn';

interface ScrollIndicatorProps {
  canScrollUp: boolean;
  canScrollDown: boolean;
  isScrollable: boolean;
  className?: string;
}

/** Fading chevrons at the top and bottom edge of a scrollable dialog body. */
export function ScrollIndicator({ canScrollUp, canScrollDown, isScrollable, className }: ScrollIndicatorProps) {
  if (!isScrollable) return null;

  return (
    <>
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-8 pointer-events-none z-20 transition-opacity duration-300',
          'bg-gradient-to-b from-overlay-glass/90 to-transparent',
          canScrollUp ? 'opacity-100' : 'opacity-0',
          className,
        )}
      >
        <div className="flex justify-center pt-2">
          <ChevronUp className="h-4 w-4 text-overlay-scroll animate-bounce" />
        </div>
      </div>

      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 h-8 pointer-events-none z-20 transition-opacity duration-300',
          'bg-gradient-to-t from-overlay-glass/90 to-transparent',
          canScrollDown ? 'opacity-100' : 'opacity-0',
          className,
        )}
      >
        <div className="flex justify-center pb-2 items-end h-full">
          <ChevronDown className="h-4 w-4 text-overlay-scroll animate-bounce" />
        </div>
      </div>
    </>
  );
}
