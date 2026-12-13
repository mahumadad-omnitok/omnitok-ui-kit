import { useEffect, useRef, useState, type RefObject } from 'react';

interface UseModalScrollReturn {
  scrollRef: RefObject<HTMLDivElement>;
  canScrollUp: boolean;
  canScrollDown: boolean;
  isScrollable: boolean;
}

/** Tracks whether a scroll container overflows and where it is scrolled (for ScrollIndicator). */
export function useModalScroll(): UseModalScrollReturn {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    const check = () => {
      const { scrollTop, scrollHeight, clientHeight } = element;
      setIsScrollable(scrollHeight > clientHeight);
      setCanScrollUp(scrollTop > 0);
      setCanScrollDown(scrollTop < scrollHeight - clientHeight - 1);
    };

    check();
    element.addEventListener('scroll', check);
    const resizeObserver = new ResizeObserver(check);
    resizeObserver.observe(element);

    return () => {
      element.removeEventListener('scroll', check);
      resizeObserver.disconnect();
    };
  }, []);

  return { scrollRef, canScrollUp, canScrollDown, isScrollable };
}
