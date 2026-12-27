import { Maximize2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { SCREENSHOTS } from '@/shared/constants/screenshots';
import { assetUrl } from '@/shared/utils/assetUrl';
import { useI18n } from '../providers/I18nProvider';
import { Lightbox, type LightboxImage } from './Lightbox';
import { Reveal } from './Reveal';

export function ScreenshotGallery() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  // Remember the opener: Safari does not focus a button when it is clicked, so the browser cannot restore focus for us.
  const opener = useRef<HTMLElement | null>(null);
  const close = () => {
    setOpen(null);
    const el = opener.current;
    requestAnimationFrame(() => el?.focus());
  };

  const images: LightboxImage[] = SCREENSHOTS.map((s) => {
    const text = t.screenshots.items.find((i) => i.id === s.id);
    return { src: assetUrl(s.file), alt: text?.alt ?? '', caption: text?.title ?? '', width: s.width, height: s.height };
  });

  return (
    <>
      <ul className="gallery" role="list">
        {SCREENSHOTS.map((s, i) => {
          const text = t.screenshots.items.find((x) => x.id === s.id);
          return (
            <li key={s.id}>
              <Reveal delay={(i % 2) * 80}>
                <figure className="shot">
                  <button type="button" className="shot__button" onClick={(e) => {
                      opener.current = e.currentTarget;
                      setOpen(i);
                    }} aria-label={`${t.screenshots.open}: ${text?.title ?? ''}`}>
                    <img src={images[i].src} alt={images[i].alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                    <span className="shot__zoom" aria-hidden="true"><Maximize2 size={18} /></span>
                  </button>
                  <figcaption>
                    <strong>{text?.title}</strong>
                    <span>{text?.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <p className="muted small">{t.screenshots.note}</p>
      {open !== null && <Lightbox images={images} index={open} onIndexChange={setOpen} onClose={close} />}
    </>
  );
}
