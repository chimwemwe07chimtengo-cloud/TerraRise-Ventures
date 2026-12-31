import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface LightboxPhoto {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface ImageLightboxProps {
  photo: LightboxPhoto | null;
  onClose: () => void;
}

export function ImageLightbox({ photo, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, onClose]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#102438]/92 p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[100px] bg-white/12 text-white transition-colors hover:bg-[#E77B32]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="overflow-hidden rounded-[8px] bg-[#17324D]">
              <img
                src={photo.src}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
              <div className="px-5 py-4 text-white">
                <p className="font-display text-[16px] font-semibold text-white">{photo.title}</p>
                <p className="mt-0.5 font-sans text-[14px] text-[#D7E1EA]">{photo.subtitle}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
