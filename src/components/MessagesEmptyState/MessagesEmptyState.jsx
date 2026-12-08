import React from 'react';
import { AllReadIllustration, NoResultsIllustration } from '../../assets/icons';
import './MessagesEmptyState.css';

const ILLUSTRATIONS = {
  'all-read': AllReadIllustration,
  'no-results': NoResultsIllustration,
};

// "Empty state · List": illustration 160, title, one line, optional secondary button.
const MessagesEmptyState = ({ scene = 'all-read', title, text, actionLabel, onAction }) => {
  const Illustration = ILLUSTRATIONS[scene] || AllReadIllustration;
  return (
    <div className="messages-empty-state" dir="rtl">
      <Illustration className="messages-empty-state__illustration" aria-hidden="true" focusable="false" />
      <h3 className="messages-empty-state__title">{title}</h3>
      {text && <p className="messages-empty-state__text">{text}</p>}
      {actionLabel && onAction && (
        <button className="messages-empty-state__action" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default MessagesEmptyState;
