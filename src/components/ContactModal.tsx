import { useEffect, useState } from 'react';
import { IconCheck, IconClose, IconCopy } from './Icons';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = 'muhammadhawaryaditya@gmail.com';

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Muhammad Hawary"
      onClick={onClose}
    >
      <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-bar">
          <span className="modal-index-tag">CURATORIAL INQUIRIES · 2026</span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close contact dialog"
          >
            <IconClose />
          </button>
        </div>

        <h2 className="contact-title">Let’s build something unforgettable.</h2>
        <p className="landing-tagline">
          Tersedia untuk kolaborasi website interaktif 3D, design system, dan creative engineering.
        </p>

        <div className="contact-copy-box">
          <span className="contact-email">{CONTACT_EMAIL}</span>
          <button type="button" className="nav-pill" onClick={handleCopy}>
            {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>
        </div>

        <div className="contact-links">
          <a
            href="mailto:muhammadhawaryaditya@gmail.com"
            className="cta-primary"
            style={{ height: 36, fontSize: 12.5 }}
          >
            Send Direct Email
          </a>
          <a
            href="https://github.com/warew-spec"
            target="_blank"
            rel="noreferrer"
            className="cta-secondary"
            style={{ height: 36, fontSize: 12.5 }}
          >
            GitHub
          </a>
          <a
            href="https://instagram.com/hawaryaditya"
            target="_blank"
            rel="noreferrer"
            className="cta-secondary"
            style={{ height: 36, fontSize: 12.5 }}
          >
            Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
