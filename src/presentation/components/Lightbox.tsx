import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useI18n } from '../providers/I18nProvider';

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface Props {
  images: readonly LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Accessible modal image viewer: Escape closes, arrow keys navigate, focus is kept inside. */
export function Lightbox({ images, index, onIndexChange, onClose }: Props) {
  const { t, fill, dir } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const image = images[index];
  const last = images.length - 1;

  const go = (delta: number) => onIndexChange((index + delta + images.length) % images.length);
  // In RTL the visual left arrow means "next".
  const leftDelta = dir === 'rtl' ? 1 : -1;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') go(leftDelta);
      else if (e.key === 'ArrowRight') go(-leftDelta);
      else if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button');
        if (!focusable?.length) return;
        const first = focusable[0];
        const lastEl = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={image.caption} ref={dialogRef} onClick={onClose}>
      <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="lightbox__close" onClick={onClose} aria-label={t.common.close}>
          <X size={20} aria-hidden="true" />
        </button>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
        <p className="lightbox__caption" aria-live="polite">
          {image.caption} <span>{fill(t.screenshots.imageOf, { n: index + 1, total: images.length })}</span>
        </p>
        {last > 0 && (
          <>
            <button type="button" className="lightbox__nav lightbox__nav--left" onClick={() => go(leftDelta)} aria-label={dir === 'rtl' ? t.common.next : t.common.previous}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--right" onClick={() => go(-leftDelta)} aria-label={dir === 'rtl' ? t.common.previous : t.common.next}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
