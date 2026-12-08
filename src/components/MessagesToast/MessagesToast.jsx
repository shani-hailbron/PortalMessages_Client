import React, { useEffect } from 'react';
import { TOAST_DURATION_MS, TOAST_TEXT } from '../../utils/Dec';
import './MessagesToast.css';

// Short notice at the bottom of the screen after an action, with optional "ביטול".
// Disappears by itself after about 6 seconds.
const MessagesToast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onClose, TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="messages-toast" role="status" dir="rtl">
      <span className="messages-toast__text">{toast.text}</span>
      {toast.onUndo && (
        <button
          type="button"
          className="messages-toast__undo"
          onClick={() => {
            toast.onUndo();
            onClose();
          }}
        >
          {TOAST_TEXT.UNDO}
        </button>
      )}
    </div>
  );
};

export default MessagesToast;
