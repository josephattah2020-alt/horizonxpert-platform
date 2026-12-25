import { useState } from 'react';
import { Check, Copy, Mail, Share2 } from 'lucide-react';
import { useLanguage } from '../lib/Language';

export interface CampaignShareToolbarProps {
  title: string;
  summary?: string;
  url?: string;
  compact?: boolean;
  dark?: boolean;
}

export default function CampaignShareToolbar({
  title,
  summary = '',
  url,
  compact = false,
  dark = false,
}: CampaignShareToolbarProps) {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [copied, setCopied] = useState(false);

  const shareUrl =
    url ||
    (typeof window !== 'undefined'
      ? window.location.href
      : 'https://horizonxpert-portal.phattah6.workers.dev/projects');

  const text = summary ? `${title} — ${summary}` : title;
  const encUrl = encodeURIComponent(shareUrl);
  const encText = encodeURIComponent(text);
  const encTitle = encodeURIComponent(title);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }

  const btnStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: compact ? 6 : 8,
    padding: compact ? '6px 10px' : '8px 13px',
    borderRadius: 999,
    fontSize: compact ? 12 : 12.8,
    fontWeight: 700,
    textDecoration: 'none',
    border: dark ? '1px solid rgba(255,255,255,0.22)' : '1px solid #D8E2F2',
    background: dark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
    color: dark ? '#FFFFFF' : '#0B1D45',
    cursor: 'pointer',
    transition: 'transform 0.15s ease, border-color 0.15s ease',
    whiteSpace: 'nowrap',
  };

  return (
    <div
      style={{
        background: dark ? 'rgba(255,255,255,0.06)' : '#F8FAFF',
        border: dark ? '1px solid rgba(255,255,255,0.16)' : '1px solid #DCE5F5',
        borderRadius: 14,
        padding: compact ? '10px 12px' : '14px 16px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          marginBottom: 10,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: compact ? 12 : 13,
            fontWeight: 800,
            color: dark ? '#F7B34D' : '#002382',
          }}
        >
          <Share2 size={14} />
          {fr ? 'Partager cette campagne & mobiliser votre réseau' : 'Share this campaign & mobilize your network'}
        </span>
        {copied && (
          <span style={{ fontSize: 12, fontWeight: 700, color: dark ? '#86EFAC' : '#087A5B' }}>
            {fr ? 'Lien copié ✓' : 'Link copied ✓'}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {/* Official WhatsApp SVG */}
        <a
          href={`https://wa.me/?text=${encText}%20${encUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          style={btnStyle}
          aria-label="WhatsApp"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#25D366"
              d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.12.08.7-.16 1.38Z"
            />
          </svg>
          WhatsApp
        </a>

        {/* Official Facebook SVG */}
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          style={btnStyle}
          aria-label="Facebook"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#1877F2"
              d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"
            />
          </svg>
          Facebook
        </a>

        {/* Official LinkedIn SVG */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          style={btnStyle}
          aria-label="LinkedIn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#0A66C2"
              d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            />
          </svg>
          LinkedIn
        </a>

        {/* Official X (Twitter) SVG */}
        <a
          href={`https://twitter.com/intent/tweet?text=${encText}&url=${encUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          style={btnStyle}
          aria-label="X"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill={dark ? '#FFFFFF' : '#000000'}
              d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
            />
          </svg>
          X
        </a>

        {/* Official Telegram SVG */}
        <a
          href={`https://t.me/share/url?url=${encUrl}&text=${encText}`}
          target="_blank"
          rel="noopener noreferrer"
          style={btnStyle}
          aria-label="Telegram"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#229ED9"
              d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
            />
          </svg>
          Telegram
        </a>

        {/* Email */}
        <a
          href={`mailto:?subject=${encTitle}&body=${encText}%0A%0A${encUrl}`}
          style={btnStyle}
          aria-label="E-mail"
        >
          <Mail size={15} color={dark ? '#F7B34D' : '#0032A8'} />
          E-mail
        </a>

        {/* Copy link */}
        <button type="button" onClick={() => void handleCopy()} style={btnStyle}>
          {copied ? <Check size={14} color="#087A5B" /> : <Copy size={14} color={dark ? '#F7B34D' : '#0032A8'} />}
          {copied ? (fr ? 'Copié' : 'Copied') : fr ? 'Copier le lien' : 'Copy link'}
        </button>
      </div>
    </div>
  );
}
