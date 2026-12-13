import { RefObject } from 'react';

interface UseModalScrollReturn {
    scrollRef: RefObject<HTMLDivElement>;
    canScrollUp: boolean;
    canScrollDown: boolean;
    isScrollable: boolean;
}
/** Tracks whether a scroll container overflows and where it is scrolled (for ScrollIndicator). */
export declare function useModalScroll(): UseModalScrollReturn;
export {};
//# sourceMappingURL=useModalScroll.d.ts.map