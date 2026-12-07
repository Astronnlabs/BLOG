import React from 'react';
import { Lightbulb, Info, AlertTriangle } from 'lucide-react';

/**
 * Renders structured article content blocks into rich HTML.
 * Supports: paragraph, heading, list, table, quote, callout, image
 * 
 * Inline formatting in text:
 *   **bold** → <strong>
 *   *italic* → <em>
 *   [text](url) → <a>
 *   `code` → <code>
 */

function parseInlineFormatting(text) {
  if (!text) return '';

  // Process in order: links first, then bold, italic, code
  let result = text;

  // Links: [text](url)
  result = result.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, text, url) => {
      const isExternal = url.startsWith('http');
      return `<a href="${url}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''} class="text-[#8B5CF6] dark:text-[#A78BFA] underline decoration-[#8B5CF6]/30 underline-offset-2 hover:decoration-[#8B5CF6] transition-colors">${text}</a>`;
    }
  );

  // Bold: **text**
  result = result.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong>$1</strong>'
  );

  // Italic: *text*
  result = result.replace(
    /\*([^*]+)\*/g,
    '<em>$1</em>'
  );

  // Inline code: `code`
  result = result.replace(
    /`([^`]+)`/g,
    '<code>$1</code>'
  );

  return result;
}

function RichText({ text }) {
  return <span dangerouslySetInnerHTML={{ __html: parseInlineFormatting(text) }} />;
}

function CalloutIcon({ variant }) {
  switch (variant) {
    case 'tip': return <Lightbulb className="w-5 h-5 flex-shrink-0" />;
    case 'warning': return <AlertTriangle className="w-5 h-5 flex-shrink-0" />;
    default: return <Info className="w-5 h-5 flex-shrink-0" />;
  }
}

export default function ArticleRenderer({ content }) {
  return (
    <div className="prose-article">
      {content.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index}>
                <RichText text={block.text} />
              </p>
            );

          case 'heading':
            if (block.level === 2) {
              return (
                <h2 key={index} id={block.id}>
                  {block.text}
                </h2>
              );
            }
            return (
              <h3 key={index} id={block.id}>
                {block.text}
              </h3>
            );

          case 'list':
            if (block.ordered) {
              return (
                <ol key={index}>
                  {block.items.map((item, i) => (
                    <li key={i}><RichText text={item} /></li>
                  ))}
                </ol>
              );
            }
            return (
              <ul key={index}>
                {block.items.map((item, i) => (
                  <li key={i}><RichText text={item} /></li>
                ))}
              </ul>
            );

          case 'table':
            return (
              <div key={index} className="overflow-x-auto -mx-4 sm:mx-0">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      {block.headers.map((header, i) => (
                        <th key={i}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci}><RichText text={cell} /></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'quote':
            return (
              <blockquote key={index}>
                <RichText text={block.text} />
                {block.cite && (
                  <footer className="mt-2 text-xs font-semibold text-gray-500 not-italic">
                    — {block.cite}
                  </footer>
                )}
              </blockquote>
            );

          case 'callout':
            return (
              <div key={index} className={`callout callout-${block.variant || 'info'}`}>
                <div className="flex items-start gap-3">
                  <CalloutIcon variant={block.variant} />
                  <div>
                    {block.title && (
                      <div className="font-bold text-sm mb-1">{block.title}</div>
                    )}
                    <div className="text-sm leading-relaxed">
                      <RichText text={block.text} />
                    </div>
                  </div>
                </div>
              </div>
            );

          case 'image':
            return (
              <figure key={index} className="my-6">
                <img
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  className="w-full rounded-2xl"
                  loading="lazy"
                />
                {block.caption && (
                  <figcaption className="mt-2 text-center text-xs text-gray-500 dark:text-gray-400">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
