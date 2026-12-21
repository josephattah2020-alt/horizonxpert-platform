import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { getV4Copy } from '../lib/v4I18n';

interface HxHorizontalRailProps {
  children: ReactNode;
  itemCount: number;
  label?: string;
  cardMinWidth?: number;
  className?: string;
}

export default function HxHorizontalRail({
  children,
  itemCount,
  label,
  cardMinWidth = 285,
  className = '',
}: HxHorizontalRailProps) {
  const { locale } = useLanguage();
  const copy = getV4Copy(locale);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(1);

  function syncScrollState() {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    if (maxScroll > 0 && itemCount > 1) {
      const ratio = el.scrollLeft / maxScroll;
      const idx = Math.min(itemCount, Math.max(1, Math.round(ratio * (itemCount - 1)) + 1));
      setActiveIndex(idx);
    } else {
      setActiveIndex(1);
    }
  }

  useEffect(() => {
    syncScrollState();
    const onResize = () => syncScrollState();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [itemCount]);

  function scrollByDirection(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(cardMinWidth + 16, Math.round(el.clientWidth * 0.82));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  return (
    <div className={`hx-rail-shell ${className}`.trim()}>
      <div className="hx-rail-controls" aria-label={label || copy.swipeHint}>
        <span className="hx-rail-swipe-pill">
          <MoveHorizontal size={14} aria-hidden="true" />
          <span>{copy.swipeHint}</span>
          <strong>
            {activeIndex} / {itemCount}
          </strong>
        </span>
        <div className="hx-rail-arrows">
          <button
            type="button"
            className="hx-rail-arrow-btn"
            onClick={() => scrollByDirection(-1)}
            disabled={!canPrev}
            aria-label={copy.prev}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="hx-rail-arrow-btn"
            onClick={() => scrollByDirection(1)}
            disabled={!canNext}
            aria-label={copy.next}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="hx-rail-viewport">
        <div
          ref={trackRef}
          className="hx-rail-track"
          style={{ ['--hx-rail-card-w' as string]: `${cardMinWidth}px` }}
          onScroll={syncScrollState}
        >
          {children}
        </div>
        {canNext && <div className="hx-rail-fade-right" aria-hidden="true" />}
      </div>
    </div>
  );
}
