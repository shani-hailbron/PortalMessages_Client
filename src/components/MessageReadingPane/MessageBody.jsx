import React, { useMemo, useRef, useState } from 'react';
import { PANE_TEXT, URLS } from '../../utils/Dec';

const ZOOM_STEP = 10;
const ZOOM_MIN = 50;
const ZOOM_MAX = 200;

const escapeAttribute = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// The message content from the service is a full HTML notice (its own styles,
// tables and images). It is shown in a sandboxed frame — no scripts, and its
// styles don't leak into the portal — and scaled down to fit the pane.
const buildDocument = (html) => {
  const base = URLS.CONTENT_BASE
    ? `<base href="${escapeAttribute(URLS.CONTENT_BASE)}" target="_blank">`
    : '<base target="_blank">';
  return `<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8">${base}`
    + '<style>html,body{margin:0;background:#fff;}body{font-family:Rubik,Arial,sans-serif;}</style>'
    + `</head><body>${html}</body></html>`;
};

export const MessageHtml = ({ title, html, status, onRetry }) => {
  const frameRef = useRef(null);
  const [height, setHeight] = useState(0);
  const srcDoc = useMemo(() => (html ? buildDocument(html) : ''), [html]);

  const fitToPane = () => {
    const frame = frameRef.current;
    const doc = frame?.contentDocument;
    if (!doc?.body) return;
    const scale = Math.min(1, frame.clientWidth / doc.documentElement.scrollWidth);
    if (scale < 1) doc.body.style.zoom = scale;
    setHeight(doc.documentElement.scrollHeight);
  };

  if (status === 'error') {
    return (
      <div className="message-document message-document--status" role="alert">
        <p>{PANE_TEXT.CONTENT_FAILED}</p>
        <button type="button" className="message-document__retry" onClick={onRetry}>{PANE_TEXT.RETRY}</button>
      </div>
    );
  }
  if (status !== 'ready' && !html) {
    return (
      <div className="message-document message-document--status" role="status">
        <p>{PANE_TEXT.LOADING_CONTENT}</p>
      </div>
    );
  }
  if (!html) {
    return (
      <div className="message-document message-document--status">
        <p>{PANE_TEXT.NO_CONTENT}</p>
      </div>
    );
  }

  return (
    <article className="message-document message-document--html">
      <iframe
        ref={frameRef}
        className="message-document__frame"
        title={title}
        srcDoc={srcDoc}
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        onLoad={fitToPane}
        style={height ? { height } : undefined}
      />
    </article>
  );
};

// A file message: PDF toolbar and the file itself (shown from content.fileUrl)
export const MessagePdf = ({ content }) => {
  const [zoom, setZoom] = useState(100);

  return (
    <>
      <div className="message-pdf-toolbar">
        <div className="message-pdf-toolbar__file">
          <span className="message-pdf-toolbar__type">PDF</span>
          <span className="message-pdf-toolbar__name">{content.fileName}</span>
          <span className="message-pdf-toolbar__info">
            {[PANE_TEXT.PAGE_OF(1, content.pages || 1), content.fileSize].filter(Boolean).join(' · ')}
          </span>
        </div>
        <div className="message-pdf-toolbar__zoom" dir="ltr">
          <button
            type="button"
            aria-label={PANE_TEXT.ZOOM_OUT}
            disabled={zoom <= ZOOM_MIN}
            onClick={() => setZoom(value => Math.max(ZOOM_MIN, value - ZOOM_STEP))}
          >
            −
          </button>
          <span aria-live="polite">{`${zoom}%`}</span>
          <button
            type="button"
            aria-label={PANE_TEXT.ZOOM_IN}
            disabled={zoom >= ZOOM_MAX}
            onClick={() => setZoom(value => Math.min(ZOOM_MAX, value + ZOOM_STEP))}
          >
            +
          </button>
        </div>
      </div>

      <div className="message-pdf-page" style={{ zoom: zoom / 100 }}>
        {content.fileUrl && (
          <iframe className="message-pdf-page__frame" src={content.fileUrl} title={content.fileName} />
        )}
      </div>
    </>
  );
};
