import katex from 'katex';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderTex(tex, displayMode = false) {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return `<code>${escapeHtml(tex)}</code>`;
  }
}

/**
 * Render markdown prose containing:
 * - Display math: $$...$$
 * - Inline math: $...$
 * - Wikilinks: [[note-id]] or [[note-id|Custom label]]
 * - Inline bold (**...**), italic (*...*), inline code (`...`)
 * - Bullet lists and numbered lists
 */
export function renderRichMarkdown(markdown, notesById = new Map()) {
  if (!markdown) return '';

  // 1. Stash math blocks so markdown formatting never touches LaTeX backslashes or underscores
  const tokens = [];
  const stash = (html) => {
    const key = `@@TOKEN_${tokens.length}@@`;
    tokens.push(html);
    return key;
  };

  let text = markdown;

  // Display math $$...$$
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) =>
    stash(`<div class="math-display">${renderTex(expr, true)}</div>`)
  );

  // Inline code `...`
  text = text.replace(/`([^`\n]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));

  // Inline math $...$
  text = text.replace(/\$([^\n$]+?)\$/g, (_, expr) =>
    stash(`<span class="math-inline">${renderTex(expr, false)}</span>`)
  );

  // Wikilinks [[id]] or [[id|label]]
  text = text.replace(/\[\[([a-zA-Z0-9_-]+)(?:\|([^\]]+))?\]\]/g, (_, targetId, customLabel) => {
    const target = notesById.get(targetId);
    const label = customLabel ? customLabel.trim() : target ? target.title : targetId;
    const missingClass = target ? '' : ' is-missing';
    const statusAttr = target ? ` data-status="${escapeHtml(target.status)}"` : '';
    return stash(
      `<button type="button" class="wikilink${missingClass}" data-note-link="${escapeHtml(targetId)}"${statusAttr}>${escapeHtml(label)}</button>`
    );
  });

  // Escape remaining raw HTML before applying inline formatting
  text = escapeHtml(text);

  // Inline formatting
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');

  // Split into block-level paragraphs / lists
  const lines = text.split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }

    // Standalone display math token
    if (/^@@TOKEN_\d+@@$/.test(line)) {
      blocks.push(line);
      i += 1;
      continue;
    }

    // Unordered list
    if (/^-\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        const parts = [lines[i].trim().replace(/^-\s+/, '')];
        i += 1;
        while (
          i < lines.length &&
          lines[i].trim() &&
          !/^-\s+/.test(lines[i].trim()) &&
          !/^\d+\.\s+/.test(lines[i].trim())
        ) {
          parts.push(lines[i].trim());
          i += 1;
        }
        items.push(`<li>${parts.join(' ')}</li>`);
      }
      blocks.push(`<ul class="prose-list">${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const parts = [lines[i].trim().replace(/^\d+\.\s+/, '')];
        i += 1;
        while (
          i < lines.length &&
          lines[i].trim() &&
          !/^\d+\.\s+/.test(lines[i].trim()) &&
          !/^-\s+/.test(lines[i].trim())
        ) {
          parts.push(lines[i].trim());
          i += 1;
        }
        items.push(`<li>${parts.join(' ')}</li>`);
      }
      blocks.push(`<ol class="prose-list prose-olist">${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^-\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^@@TOKEN_\d+@@$/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    blocks.push(`<p>${para.join(' ')}</p>`);
  }

  let html = blocks.join('\n');
  // Restore stashed tokens (may need 2 passes if nested, though ours are flat)
  html = html.replace(/@@TOKEN_(\d+)@@/g, (_, idx) => tokens[Number(idx)]);
  return html;
}

/**
 * Render an inline string (e.g. a proof step summary or symbol meaning) without wrapping <p>.
 */
export function renderInline(text, notesById = new Map()) {
  const html = renderRichMarkdown(text, notesById).trim();
  const singleP = html.match(/^<p>([\s\S]*)<\/p>$/);
  return singleP ? singleP[1] : html;
}
