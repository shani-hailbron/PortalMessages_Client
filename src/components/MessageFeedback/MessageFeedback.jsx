import React from 'react';
import { FEEDBACK_TEXT } from '../../utils/Dec';
import './MessageFeedback.css';

// Feedback at the end of a message (not shown for bereavement notices).
const MessageFeedback = ({ message, onFeedback }) => {
  const answered = Boolean(message.feedback);
  const askSenderHref = message.senderEmail
    ? `mailto:${message.senderEmail}?subject=${encodeURIComponent(message.title)}`
    : undefined;

  return (
    <div className="message-feedback" role={answered ? 'status' : undefined}>
      <div className="message-feedback__text">
        <p className="message-feedback__title">
          {answered ? FEEDBACK_TEXT.THANKS_TITLE : FEEDBACK_TEXT.QUESTION}
        </p>
        <p className="message-feedback__subtitle">
          {answered ? FEEDBACK_TEXT.THANKS_SUBTITLE : FEEDBACK_TEXT.QUESTION_SUBTITLE}
        </p>
      </div>
      <div className="message-feedback__actions">
        {!answered && (
          <>
            <button type="button" className="message-feedback__button" onClick={() => onFeedback(message.id, true)}>
              {FEEDBACK_TEXT.YES}
            </button>
            <button type="button" className="message-feedback__button" onClick={() => onFeedback(message.id, false)}>
              {FEEDBACK_TEXT.NO}
            </button>
          </>
        )}
        {askSenderHref && (
          <a className="message-feedback__ask" href={askSenderHref}>{FEEDBACK_TEXT.ASK_SENDER}</a>
        )}
      </div>
    </div>
  );
};

export default MessageFeedback;
