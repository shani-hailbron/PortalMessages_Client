import React from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import { AllMessagesArrowIcon } from '../../assets/icons';
import MessageRow from '../MessageRow/MessageRow';
import MessagesSectionIcon from '../MessagesSectionIcon/MessagesSectionIcon';
import MessagesStatus from '../MessagesStatus/MessagesStatus';
import { useMessagesData } from '../../hooks/useMessagesData';
import { withMessagesData } from '../../context/MessagesDataContext';
import {
  DATA_LOADING_TEXT, EMPTY_STATE, HOME_PREVIEW_COUNT, MESSAGES_PAGE_URL, MORE_TEXT,
} from '../../utils/Dec';
import './MessagesPanel.css';

const messageUrl = message => `${MESSAGES_PAGE_URL}?message=${encodeURIComponent(message.id)}`;

const linkContent = (
  <>
    <span>{MORE_TEXT.TO_ALL_MESSAGES}</span>
    <AllMessagesArrowIcon className="messages-home__all-link-icon" aria-hidden="true" focusable="false" />
  </>
);

const AllMessagesLink = ({ onShowAll }) => {
  const inRouter = useInRouterContext();

  if (onShowAll) {
    return (
      <a
        className="messages-home__all-link"
        href={MESSAGES_PAGE_URL}
        onClick={(event) => {
          event.preventDefault();
          onShowAll();
        }}
      >
        {linkContent}
      </a>
    );
  }

  if (inRouter) {
    return <Link className="messages-home__all-link" to={MESSAGES_PAGE_URL}>{linkContent}</Link>;
  }

  return <a className="messages-home__all-link" href={MESSAGES_PAGE_URL}>{linkContent}</a>;
};

// Home-page card: the latest messages, opening each one in the messages page.
const MessagesPanel = ({ onShowAll, onOpenMessage }) => {
  const { error, loading, messages, reload } = useMessagesData();
  const previewMessages = messages.slice(0, HOME_PREVIEW_COUNT);

  const openMessage = (message) => {
    if (onOpenMessage) {
      onOpenMessage(message);
      return;
    }
    window.location.href = messageUrl(message);
  };

  return (
    <section className="messages-home" dir="rtl" aria-labelledby="messages-home-title">
      <header className="messages-home__header">
        <div className="messages-home__title">
          <MessagesSectionIcon />
          <h2 id="messages-home-title">{MORE_TEXT.TITLE}</h2>
        </div>
        <AllMessagesLink onShowAll={onShowAll} />
      </header>

      {loading && (
        <div className="messages-home__skeleton" role="status" aria-label={DATA_LOADING_TEXT.LOADING_MESSAGES}>
          {Array.from({ length: HOME_PREVIEW_COUNT }, (_, index) => (
            <div key={index} className="messages-home__skeleton-row" aria-hidden="true">
              <span className="messages-home__skeleton-avatar" />
              <span className="messages-home__skeleton-line messages-home__skeleton-line--title" />
              <span className="messages-home__skeleton-line messages-home__skeleton-line--meta" />
            </div>
          ))}
        </div>
      )}
      {!loading && error && (
        <MessagesStatus variant="error" onRetry={reload}>{DATA_LOADING_TEXT.LOADING_FAILD}</MessagesStatus>
      )}
      {!loading && !error && previewMessages.length === 0 && (
        <MessagesStatus>{EMPTY_STATE.NO_MESSAGES_TITLE}</MessagesStatus>
      )}
      {!loading && !error && previewMessages.length > 0 && (
        <ul className="messages-home__list">
          {previewMessages.map((message, index) => (
            <li key={message.id} className="messages-home__item">
              {index > 0 && <span className="messages-home__divider" aria-hidden="true" />}
              <MessageRow message={message} showPreview={false} onSelect={openMessage} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default withMessagesData(MessagesPanel);
