import React from 'react';
import {
  ChevronLeftIcon, ChevronRightDisabledIcon, ChevronRightIcon, CloseIcon, CollapseIcon,
  ExpandIcon, LinkIcon, PrintIcon,
} from '../../assets/icons';
import { MessageHtml, MessagePdf } from './MessageBody';
import { DownloadFile } from '../../services/api/MessagesApi';
import { getMessageTitle, getPublishedText, isBereavement, isPdf } from '../../utils/messagesUtils';
import { PANE_TEXT } from '../../utils/Dec';
import './MessageReadingPane.css';

const IconButton = ({ label, onClick, disabled = false, children }) => (
  <button
    type="button"
    className="pane-icon-button"
    aria-label={label}
    data-tooltip={label}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

const MessageReadingPane = ({
  message,
  position,
  total,
  expanded = false,
  onClose,
  onToggleExpand,
  onNext,
  onPrevious,
  onCopyLink,
  onRetryContent,
}) => {
  const pdf = isPdf(message);
  const bereavement = isBereavement(message);
  const fileUrl = message.content?.fileUrl;
  const hasPrevious = position > 1;
  const hasNext = position < total;
  const openFile = () => {
    if (fileUrl) window.open(fileUrl, '_blank', 'noopener,noreferrer');
  };
  const attachments = message.attachments || [];

  return (
    <article className="reading-pane" aria-labelledby="reading-pane-title">
      <header className="reading-pane__header">
        <div className="reading-pane__toolbar">
          <div className="reading-pane__meta">
            <span className={`reading-pane__category${bereavement ? ' reading-pane__category--neutral' : ''}`}>
              {message.categoryLabel}
            </span>
            {bereavement && message.department && (
              <span className="reading-pane__department">{message.department}</span>
            )}
          </div>

          {/* Laid out left-to-right exactly as in the design */}
          <div className="reading-pane__tools" dir="ltr">
            <IconButton label={PANE_TEXT.CLOSE} onClick={onClose}>
              <CloseIcon aria-hidden="true" focusable="false" />
            </IconButton>
            <span className="reading-pane__divider" aria-hidden="true" />
            <IconButton label={expanded ? PANE_TEXT.COLLAPSE : PANE_TEXT.EXPAND} onClick={onToggleExpand}>
              {expanded
                ? <CollapseIcon aria-hidden="true" focusable="false" />
                : <ExpandIcon aria-hidden="true" focusable="false" />}
            </IconButton>
            <IconButton label={PANE_TEXT.PRINT} onClick={() => window.print()}>
              <PrintIcon aria-hidden="true" focusable="false" />
            </IconButton>
            <IconButton label={PANE_TEXT.COPY_LINK} onClick={onCopyLink}>
              <LinkIcon aria-hidden="true" focusable="false" />
            </IconButton>
            <span className="reading-pane__divider" aria-hidden="true" />
            <div className="reading-pane__nav">
              <IconButton label={PANE_TEXT.NEXT} onClick={onNext} disabled={!hasNext}>
                <ChevronLeftIcon aria-hidden="true" focusable="false" />
              </IconButton>
              <IconButton label={PANE_TEXT.PREVIOUS} onClick={onPrevious} disabled={!hasPrevious}>
                {hasPrevious
                  ? <ChevronRightIcon aria-hidden="true" focusable="false" />
                  : <ChevronRightDisabledIcon aria-hidden="true" focusable="false" />}
              </IconButton>
              <span className="reading-pane__position" dir="rtl">
                {`${position} ${PANE_TEXT.OF} ${total}`}
              </span>
            </div>
          </div>
        </div>

        <h2 id="reading-pane-title" className="reading-pane__title">{getMessageTitle(message)}</h2>

        <div className="reading-pane__dates">
          <span>{getPublishedText(message)}</span>
          {pdf && (
            <button
              type="button"
              className="reading-pane__open-file"
              onClick={openFile}
              aria-disabled={!fileUrl}
            >
              {PANE_TEXT.OPEN_IN_NEW_WINDOW}
            </button>
          )}
        </div>
      </header>

      <div className="reading-pane__body">
        {pdf
          ? <MessagePdf key={message.id} content={message.content} />
          : (
            <MessageHtml
              key={message.id}
              title={getMessageTitle(message)}
              html={message.content?.html}
              status={message.contentStatus}
              onRetry={onRetryContent}
            />
          )}
      </div>

      {attachments.length > 0 && (
        <footer className="reading-pane__actions">
          {attachments.map(attachment => (
            <button
              key={attachment.path}
              type="button"
              className="reading-pane__download"
              title={attachment.name}
              onClick={() => DownloadFile(attachment.path, attachment.name).catch(console.error)}
            >
              {attachment.kind === 'image' ? PANE_TEXT.DOWNLOAD_IMAGE : PANE_TEXT.DOWNLOAD_FILE}
            </button>
          ))}
        </footer>
      )}
    </article>
  );
};

export default MessageReadingPane;
