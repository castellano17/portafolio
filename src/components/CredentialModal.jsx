import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconX, IconExternalLink, IconCalendar, IconLoader2 } from "@tabler/icons-react";
import { lockScroll, unlockScroll } from "../util/lenis";

const DRIVE_FILE_PATTERN = /drive\.google\.com\/file\/d\/([^/]+)/;

const toPreviewUrl = (link) => {
  const driveFileId = link.match(DRIVE_FILE_PATTERN)?.[1];
  return driveFileId ? `https://drive.google.com/file/d/${driveFileId}/preview` : link;
};

const CredentialModal = ({ study, labels, onClose }) => {
  const [isPreviewLoaded, setIsPreviewLoaded] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    lockScroll();
    closeButtonRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      unlockScroll();
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="credential-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8"
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md animate-fade-in" onClick={onClose} />

      <div className="relative glass glass-highlight bg-background/90 rounded-3xl w-full max-w-4xl max-h-full flex flex-col animate-modal-in">
        <header className="flex items-start gap-4 p-5 md:p-6 border-b border-primary/10">
          <div className="w-12 h-12 shrink-0 bg-white rounded-2xl p-1.5 flex items-center justify-center ring-1 ring-white/10">
            <img src={study.img} alt={study.institution} className="w-full h-full object-contain rounded-xl" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 text-cyan-500">
              <IconCalendar size={14} />
              <span className="font-mono text-[10px] uppercase tracking-widest">{study.date}</span>
            </div>
            <h4 id="credential-modal-title" className="text-lg md:text-xl font-heading font-bold leading-tight normal-case">
              {study.description}
            </h4>
            <p className="text-sm font-light text-primary/50 mt-1">{study.institution}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="glass p-2 rounded-xl text-primary/60 hover:text-accent-text transition-colors"
          >
            <IconX size={20} />
          </button>
        </header>

        <div className="p-3 md:p-4">
          <div className="relative w-full aspect-[4/3] max-h-[62vh] rounded-2xl overflow-hidden bg-primary/5 ring-1 ring-primary/10">
            {!isPreviewLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-primary/40">
                <IconLoader2 size={28} className="animate-spin text-cyan-400" />
                <span className="font-mono text-[10px] uppercase tracking-widest">{labels.loading}</span>
              </div>
            )}
            <iframe
              src={toPreviewUrl(study.previewLink ?? study.link)}
              title={study.description}
              allow="fullscreen"
              onLoad={() => setIsPreviewLoaded(true)}
              className={`w-full h-full transition-opacity duration-500 ${isPreviewLoaded ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>

        <footer className="flex justify-end px-5 pb-5 md:px-6 md:pb-6 pt-1">
          <a
            href={study.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 text-black font-mono font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-cyan-400 hover:gap-3 transition-all"
          >
            {labels.open}
            <IconExternalLink size={16} />
          </a>
        </footer>
      </div>
    </div>,
    document.body
  );
};

export default CredentialModal;
