import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  src,
  alt,
  caption,
  onClose,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/82 p-4 backdrop-blur-xs sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111315]/80 text-white transition-colors hover:bg-[#111315]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex max-h-[78vh] items-center justify-center overflow-auto bg-[#F1F1ED] p-2 sm:p-4">
          <img
            src={src}
            alt={alt}
            className="max-h-[72vh] w-auto rounded-lg object-contain"
          />
        </div>

        {caption && (
          <div className="border-t border-[#E6E6E1] bg-white px-5 py-3 text-sm font-medium text-[#111315]">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};
