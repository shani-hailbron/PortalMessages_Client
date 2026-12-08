import React from 'react';
import { UnreadDotIcon, UnreadDotNeutralIcon } from '../../assets/icons';
import { formatListTime, getMessageMeta, isBereavement } from '../../utils/messagesUtils';
import { MORE_TEXT } from '../../utils/Dec';
import './MessageRow.css';

// One row of the messages list. Used in the messages page (with preview line)
// and in the home-page card (compact, without preview).
const MessageRow = ({ message, selected = false, showPreview = true, onSelect }) => {
  const unread = !message.isRead;
  const bereavement = isBereavement(message);
  const DotIcon = bereavement ? UnreadDotNeutralIcon : UnreadDotIcon;
  const classes = [
    'message-row',
    unread ? 'message-row--unread' : 'message-row--read',
    bereavement ? 'message-row--bereavement' : '',
    selected ? 'message-row--selected' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={() => onSelect(message)}
      aria-current={selected ? 'true' : undefined}
      dir="rtl"
    >
      <span className="message-row__text">
        <span className="message-row__title-row">
          {unread && (
            <span className="message-row__dot">
              <DotIcon aria-hidden="true" focusable="false" />
              <span className="messages-visually-hidden">{MORE_TEXT.FILTER_UNREAD}</span>
            </span>
          )}
          <span className="message-row__title">{message.title}</span>
        </span>
        <span className="message-row__meta-row">
          <span className="message-row__meta">{getMessageMeta(message)}</span>
          {message.isImportant && <span className="message-row__important">{MORE_TEXT.IMPORTANT}</span>}
        </span>
        {showPreview && message.preview && (
          <span className="message-row__preview">{message.preview}</span>
        )}
      </span>
      <span className="message-row__time">{formatListTime(message.publishedAt)}</span>
    </button>
  );
};

export default MessageRow;
