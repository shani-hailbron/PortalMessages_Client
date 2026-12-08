import React from 'react';
import MessageRow from '../MessageRow/MessageRow';
import { groupByDay } from '../../utils/messagesUtils';
import { DATA_LOADING_TEXT, MORE_TEXT } from '../../utils/Dec';
import './MessagesList.css';

const SKELETON_ROWS = 6;

const MessageRowSkeleton = () => (
  <div className="message-skeleton" aria-hidden="true">
    <span className="message-skeleton__avatar" />
    <span className="message-skeleton__line message-skeleton__line--title" />
    <span className="message-skeleton__line message-skeleton__line--meta" />
    <span className="message-skeleton__line message-skeleton__line--preview" />
    <span className="message-skeleton__line message-skeleton__line--time" />
  </div>
);

const DaySeparator = ({ label }) => (
  <div className="day-separator" role="presentation">
    <span className="day-separator__label">{label}</span>
    <span className="day-separator__line" />
  </div>
);

// "Card · כל ההודעות": list header (unread count + mark all read), rows grouped
// by day, or a skeleton / empty state in their place.
const MessagesList = ({
  messages,
  selectedId,
  onSelect,
  loading = false,
  // unreadCount = 0,
  // onMarkAllRead,
  emptyState = null,
  wide = false,
}) => {
  const showRows = !loading && messages.length > 0;

  return (
    <section className={`messages-list${wide ? ' messages-list--wide' : ''}`} aria-label={MORE_TEXT.TITLE}>
      {/* Read / unread is turned off for now
      {showRows && (
        <div className="messages-list__header">
          <span className="messages-list__count" role="status">
            {unreadCount > 0 ? `${unreadCount} ${MORE_TEXT.FILTER_UNREAD}` : MORE_TEXT.NO_UNREAD}
          </span>
          {unreadCount > 0 && (
            <button type="button" className="messages-list__mark-all" onClick={onMarkAllRead}>
              {MORE_TEXT.MARK_ALL_READ}
            </button>
          )}
        </div>
      )}
      */}

      <div className="messages-list__scroll">
        {loading && (
          <div role="status" aria-label={DATA_LOADING_TEXT.LOADING_MESSAGES}>
            {Array.from({ length: SKELETON_ROWS }, (_, index) => <MessageRowSkeleton key={index} />)}
          </div>
        )}

        {showRows && groupByDay(messages).map(group => (
          <div key={group.label} className="messages-list__group">
            <DaySeparator label={group.label} />
            {group.messages.map(message => (
              <MessageRow
                key={message.id}
                message={message}
                selected={String(message.id) === String(selectedId)}
                onSelect={onSelect}
              />
            ))}
          </div>
        ))}

        {!loading && messages.length === 0 && (
          <div className="messages-list__empty">{emptyState}</div>
        )}
      </div>
    </section>
  );
};

export default MessagesList;
