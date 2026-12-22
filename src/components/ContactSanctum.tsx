import { useEffect, useRef, useState } from 'react';
import { museumAudio } from '../audio/museumAudio';
import { IconCheck, IconCopy } from './Icons';

interface ContactSanctumProps {
  active: boolean;
  visible: boolean;
  onReturnTop: () => void;
}

interface ContactChannel {
  id: 'github' | 'email' | 'instagram';
  index: string;
  code: string;
  name: string;
  role: string;
  handle: string;
  href: string;
  copyValue: string;
  actionLabel: string;
  accent: string;
}

// Akun asli Muhammad Hawary
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'github',
    index: '01',
    code: 'HWY·2026·C01',
    name: 'GitHub',
    role: 'CODE REPOSITORIES & EXPERIMENTS',
    handle: 'github.com/warew-spec',
    href: 'https://github.com/warew-spec',
    copyValue: 'https://github.com/warew-spec',
    actionLabel: 'Open GitHub',
    accent: '#E9C27A',
  },
  {
    id: 'email',
    index: '02',
    code: 'HWY·2026·C02',
    name: 'Email',
    role: 'DIRECT INQUIRIES & COLLABORATIONS',
    handle: 'muhammadhawaryaditya@gmail.com',
    href: 'mailto:muhammadhawaryaditya@gmail.com',
    copyValue: 'muhammadhawaryaditya@gmail.com',
    actionLabel: 'Send Email',
    accent: '#F6D28B',
  },
  {
    id: 'instagram',
    index: '03',
    code: 'HWY·2026·C03',
    name: 'Instagram',
    role: 'VISUAL LOGS & CREATIVE DISPATCH',
    handle: '@hawaryaditya',
    href: 'https://instagram.com/hawaryaditya',
    copyValue: 'https://instagram.com/hawaryaditya',
    actionLabel: 'Open Instagram',
    accent: '#E5988B',
  },
];

const BARCODE_BARS = [
  2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1,
];

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'github':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 19c-4.3 1.3-4.3-2.3-6-2.8m12 5.3v-3.5a3.1 3.1 0 0 0-.9-2.4c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a12.7 12.7 0 0 0-6.7 0C5.8 1.3 4.7 1.7 4.7 1.7a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.2 8.9c0 5.2 3.2 6.4 6.2 6.7a3.1 3.1 0 0 0-.9 2.4v3.5"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'email':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="2.8"
            y="4.8"
            width="18.4"
            height="14.4"
            rx="2.6"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <path
            d="M3.5 6.2L11.1 12a1.5 1.5 0 0 0 1.8 0l7.6-5.8"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="17.3" cy="6.8" r="1.15" fill="currentColor" />
        </svg>
      );
  }
}

export function ContactSanctum({ active, visible, onReturnTop }: ContactSanctumProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [torn, setTorn] = useState(false);
  const [dispatchedChannel, setDispatchedChannel] = useState<string | null>(null);
  const [wibTime, setWibTime] = useState('');

  // Live WIB (UTC+7) timestamp printed on the museum exit pass
  useEffect(() => {
    if (!visible) return;
    const formatWib = () => {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '--:--:--';
      }
    };
    setWibTime(formatWib());
    const id = window.setInterval(() => setWibTime(formatWib()), 1000);
    return () => window.clearInterval(id);
  }, [visible]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!active) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 6.5;
    const rx = (0.5 - py) * 5;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '30%');
  };

  const stampTicket = (label: string) => {
    museumAudio.playTicketTear();
    setDispatchedChannel(label);
    setTorn(true);
  };

  const handleCopy = async (ch: ContactChannel) => {
    try {
      await navigator.clipboard.writeText(ch.copyValue);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = ch.copyValue;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    setCopiedId(ch.id);
    stampTicket(`${ch.name.toUpperCase()} COPIED`);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === ch.id ? null : prev));
    }, 1800);
  };

  return (
    <div className="contact-sanctum" aria-label="Hall IV Museum Exit Ticket">
      <div className="contact-content">
        <div
          ref={stageRef}
          className="exit-ticket-stage"
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <div className={`exit-ticket ${torn ? 'is-torn' : ''}`}>
            {/* Main Archival Pass */}
            <div className="ticket-main">
              <div className="ticket-foil-sheen" aria-hidden="true" />

              <div className="ticket-top-strip">
                <span>HAWARY ARCHIVE · EXIT PASS</span>
                <span>HALL IV · NO. 2026-0412</span>
              </div>

              <div className="ticket-heading-block">
                <h2 className="contact-title-main">Take a Piece of the Archive.</h2>
                <p className="contact-subtitle">
                  Pilih saluran di bawah untuk merobek stub tiket, menyalin alamat, atau langsung
                  terhubung.
                </p>
              </div>

              <div className="ticket-channels" role="list" aria-label="Contact channels">
                {CONTACT_CHANNELS.map((ch) => {
                  const isCopied = copiedId === ch.id;
                  return (
                    <div
                      key={ch.id}
                      role="listitem"
                      className="ticket-channel-row"
                      style={{ '--ch-accent': ch.accent } as React.CSSProperties}
                    >
                      <div className="ticket-ch-left">
                        <div className="ticket-ch-icon">
                          <ChannelIcon id={ch.id} />
                        </div>
                        <div className="ticket-ch-info">
                          <div className="ticket-ch-meta">
                            <span className="ticket-ch-code">{ch.code}</span>
                            <span className="ticket-ch-sep">·</span>
                            <span className="ticket-ch-role">{ch.role}</span>
                          </div>
                          <div className="ticket-ch-title-line">
                            <strong className="ticket-ch-name">{ch.name}</strong>
                            <span className="ticket-ch-handle">{ch.handle}</span>
                          </div>
                        </div>
                      </div>

                      <div className="ticket-ch-actions">
                        <a
                          href={ch.href}
                          target={ch.id === 'email' ? undefined : '_blank'}
                          rel={ch.id === 'email' ? undefined : 'noreferrer'}
                          className="plaque-btn-primary"
                          onClick={() => stampTicket(`${ch.name.toUpperCase()} OPENED`)}
                        >
                          <span>{ch.actionLabel}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                        <button
                          type="button"
                          className={`plaque-btn-copy ${isCopied ? 'is-copied' : ''}`}
                          onClick={() => handleCopy(ch)}
                          aria-label={`Copy ${ch.name} handle`}
                        >
                          {isCopied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Embossed Crimson-Gold Wax Seal stamped on tear */}
              {torn && (
                <div className="ticket-wax-seal" aria-hidden="true">
                  <div className="wax-seal-inner">
                    <span className="wax-seal-top">VISITED</span>
                    <span className="wax-seal-mark">HWY</span>
                    <span className="wax-seal-year">2026</span>
                  </div>
                </div>
              )}
            </div>

            {/* Perforated Tear Seam */}
            <div className="ticket-perforation" aria-hidden="true" />

            {/* Detachable Museum Stub */}
            <button
              type="button"
              className={`ticket-stub ${torn ? 'is-torn' : ''}`}
              onClick={() => {
                if (torn) {
                  museumAudio.playUiClick();
                  setTorn(false);
                  setDispatchedChannel(null);
                } else {
                  stampTicket('PASS STAMPED');
                }
              }}
              aria-label={torn ? 'Re-seal exit ticket stub' : 'Tear and stamp exit ticket stub'}
            >
              <div className="stub-top">
                <span className="stub-kicker">ADMIT ONE</span>
                <span className="stub-title">EXIT STUB</span>
              </div>

              <div className="stub-barcode" aria-hidden="true">
                {BARCODE_BARS.map((w, i) => (
                  <span
                    key={i}
                    className="stub-bar"
                    style={{ height: `${w * 2}px` }}
                  />
                ))}
              </div>

              <div className="stub-meta">
                <span>WIB {wibTime || '00:00:00'}</span>
                <span>{dispatchedChannel ?? 'AVAILABLE FOR COMMISSIONS'}</span>
              </div>

              <span className="stub-action-label">
                {torn ? 'Re-seal Pass ↺' : 'Tear & Stamp'}
              </span>
            </button>
          </div>
        </div>

        <footer className="contact-telemetry-bar">
          <div className="telemetry-item">
            <span className="telemetry-dot" aria-hidden="true" />
            <span>AVAILABLE FOR COMMISSIONS</span>
          </div>
          <div className="telemetry-item telemetry-clock">
            <span>INDONESIA · WIB {wibTime || '00:00:00'}</span>
          </div>
          <button type="button" className="telemetry-return-btn" onClick={onReturnTop}>
            <span>Return to Hall I</span>
            <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
