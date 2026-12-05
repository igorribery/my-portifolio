'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Screenshot that magnifies the point under the mouse on hover and opens
 * full size on click (or tap). Escape or a click outside closes it.
 */
export function ZoomImage({ src, alt, width, height }: Props) {
  const frame = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function follow(event: React.MouseEvent<HTMLButtonElement>) {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    frame.current?.style.setProperty('--zx', `${x}%`);
    frame.current?.style.setProperty('--zy', `${y}%`);
  }

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', close);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button
        ref={frame}
        type="button"
        className="zoom-frame"
        onMouseMove={follow}
        onClick={() => setOpen(true)}
        aria-label={`Ampliar: ${alt}`}
      >
        <Image src={src} alt={alt} width={width} height={height} unoptimized />
      </button>
      {open && createPortal(
        <div className="zoom-overlay" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          <Image src={src} alt={alt} width={width} height={height} unoptimized />
          <button type="button" className="zoom-close" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
        </div>,
        document.body,
      )}
    </>
  );
}
