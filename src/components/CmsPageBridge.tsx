import { ArrowUpRight, Megaphone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { CMS_PAGE_BLOCKS, useCmsBlock } from '../lib/siteCms';

export function GlobalCmsAnnouncementBar() {
  const { locale } = useLanguage();
  const block = useCmsBlock('cms-global-announcement', locale);
  if (!block.isCustomized || !block.title) return null;

  const isInternal = block.targetUrl.startsWith('/');
  return (
    <div
      role="region"
      aria-label={locale === 'en' ? 'Official announcement' : 'Annonce officielle'}
      style={{
        background: 'linear-gradient(90deg, #0b2358 0%, #16408f 65%, #c25e00 100%)',
        color: '#ffffff',
        padding: '9px 16px',
        fontSize: 13,
        lineHeight: 1.45,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        flexWrap: 'wrap',
        textAlign: 'center',
      }}
    >
      <Megaphone size={15} style={{ flexShrink: 0, color: '#fbbf24' }} />
      <strong style={{ fontWeight: 700 }}>{block.title}</strong>
      {block.excerpt && <span style={{ opacity: 0.92 }}>{block.excerpt}</span>}
      {block.targetUrl && block.targetLabel && (
        isInternal ? (
          <Link
            to={block.targetUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: '#ffffff',
              color: '#0b2358',
              padding: '4px 10px',
              borderRadius: 999,
              fontWeight: 700,
              fontSize: 12,
              textDecoration: 'none',
            }}
          >
            {block.targetLabel} <ArrowUpRight size={13} />
          </Link>
        ) : (
          <a
            href={block.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: '#ffffff',
              color: '#0b2358',
              padding: '4px 10px',
              borderRadius: 999,
              fontWeight: 700,
              fontSize: 12,
              textDecoration: 'none',
            }}
          >
            {block.targetLabel} <ArrowUpRight size={13} />
          </a>
        )
      )}
    </div>
  );
}

export function ActiveRouteCmsSection() {
  const { pathname } = useLocation();
  const { locale } = useLanguage();
  const normalized = pathname.replace(/^\/(en|es|pt)(?=\/|$)/, '') || '/';
  const matched = CMS_PAGE_BLOCKS.find(
    (b) => b.slug !== 'cms-global-announcement' && b.pageRoute === normalized
  );
  const block = useCmsBlock(matched?.slug || '__none__', locale);

  if (!matched || !block.isCustomized || !block.title) return null;

  const isInternal = block.targetUrl.startsWith('/');
  return (
    <section
      aria-label={locale === 'en' ? 'Editorial update' : 'Contenu éditorial administré'}
      style={{
        maxWidth: 1180,
        margin: '16px auto 0',
        padding: '0 16px',
      }}
    >
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #d7e3f4',
          borderLeft: '4px solid #ea580c',
          borderRadius: 16,
          padding: '18px 20px',
          boxShadow: '0 8px 24px rgba(10, 38, 86, 0.06)',
          display: 'grid',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gap: 6, flex: '1 1 280px' }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#ea580c' }}>
              {locale === 'en' ? 'HORIZONXPERT · OFFICIAL PORTAL UPDATE' : 'HORIZONXPERT · MISE À JOUR OFFICIELLE'}
            </span>
            <h2 style={{ margin: 0, fontSize: 'clamp(18px, 2.5vw, 24px)', color: '#0a2c58', lineHeight: 1.25 }}>
              {block.title}
            </h2>
            {block.excerpt && (
              <p style={{ margin: 0, fontSize: 14.5, color: '#334155', lineHeight: 1.6, fontWeight: 500 }}>
                {block.excerpt}
              </p>
            )}
            {block.body && (
              <p style={{ margin: 0, fontSize: 13.5, color: '#475569', lineHeight: 1.65, whiteSpace: 'pre-line' }}>
                {block.body}
              </p>
            )}
          </div>
          {block.imageUrl && (
            <img
              src={block.imageUrl}
              alt={block.imageAlt || block.title}
              style={{
                width: 'min(100%, 240px)',
                maxHeight: 160,
                objectFit: 'cover',
                borderRadius: 12,
                border: '1px solid #e2e8f0',
              }}
            />
          )}
        </div>
        {block.targetUrl && block.targetLabel && (
          <div>
            {isInternal ? (
              <Link
                to={block.targetUrl}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#0a315f',
                  color: '#ffffff',
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {block.targetLabel} <ArrowUpRight size={14} />
              </Link>
            ) : (
              <a
                href={block.targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#0a315f',
                  color: '#ffffff',
                  padding: '8px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {block.targetLabel} <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
