import React from 'react';
import { DATA_LOADING_TEXT } from '../../utils/Dec';
import './MessagesStatus.css';

const MessagesStatus = ({ children, onRetry, role, variant = 'state' }) => {
  if (variant === 'error') {
    return (
      <div className="messages-status messages-status--error" role={role || 'alert'}>
        <span>{children}</span>
        {onRetry && (
          <button className="messages-status__retry" type="button" onClick={onRetry}>
            {DATA_LOADING_TEXT.RETRY}
          </button>
        )}
      </div>
    );
  }

  return (
    <p className={`messages-status messages-status--${variant}`} role={role}>
      {children}
    </p>
  );
};

export default MessagesStatus;
