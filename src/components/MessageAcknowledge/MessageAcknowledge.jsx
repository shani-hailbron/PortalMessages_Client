import React from 'react';
import { ACKNOWLEDGE_TEXT } from '../../utils/Dec';
import { formatDate, formatDateTime } from '../../utils/messagesUtils';
import './MessageAcknowledge.css';

// Read confirmation for mandatory messages (procedures, security).
// Pending: button + deadline. Confirmed: date and time of the confirmation.
const MessageAcknowledge = ({ message, onAcknowledge }) => {
  if (message.acknowledgedAt) {
    return (
      <div className="message-ack message-ack--confirmed" role="status">
        <div className="message-ack__text">
          <p className="message-ack__title">{ACKNOWLEDGE_TEXT.CONFIRMED_TITLE}</p>
          <p className="message-ack__subtitle">{formatDateTime(message.acknowledgedAt)}</p>
        </div>
        <p className="message-ack__confirmed">{ACKNOWLEDGE_TEXT.CONFIRMED_BADGE}</p>
      </div>
    );
  }

  return (
    <div className="message-ack message-ack--pending">
      <div className="message-ack__text">
        <p className="message-ack__title">{ACKNOWLEDGE_TEXT.PENDING_TITLE}</p>
        {message.ackDeadline && (
          <p className="message-ack__subtitle">
            {ACKNOWLEDGE_TEXT.PENDING_SUBTITLE(formatDate(message.ackDeadline))}
          </p>
        )}
      </div>
      <button type="button" className="message-ack__button" onClick={() => onAcknowledge(message.id)}>
        {ACKNOWLEDGE_TEXT.BUTTON}
      </button>
    </div>
  );
};

export default MessageAcknowledge;
