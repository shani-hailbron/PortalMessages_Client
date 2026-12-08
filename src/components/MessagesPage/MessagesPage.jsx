import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SearchIcon } from '../../assets/icons';
import FilterChip from '../FilterChip/FilterChip';
import MessageReadingPane from '../MessageReadingPane/MessageReadingPane';
import MessageTypeDropdown from '../MessageTypeDropdown/MessageTypeDropdown';
import MessagesEmptyState from '../MessagesEmptyState/MessagesEmptyState';
import MessagesList from '../MessagesList/MessagesList';
import MessagesStatus from '../MessagesStatus/MessagesStatus';
import MessagesToast from '../MessagesToast/MessagesToast';
import { useMessagesData } from '../../hooks/useMessagesData';
import { withMessagesData } from '../../context/MessagesDataContext';
import { canPublishMessages, filterMessages } from '../../utils/messagesUtils';
import { useUserContext } from '../../context/UserContext';
import {
  ALL_TYPES, DATA_LOADING_TEXT, EMPTY_STATE, MORE_TEXT, PANE_TEXT, URLS, READ_FILTER, TOAST_TEXT,
} from '../../utils/Dec';
import './MessagesPage.css';

const MESSAGE_PARAM = 'message';

const readMessageIdFromUrl = () => new URLSearchParams(window.location.search).get(MESSAGE_PARAM);

const buildMessageLink = (id) => {
  const url = new URL(window.location.href);
  url.searchParams.set(MESSAGE_PARAM, id);
  return url.toString();
};

const writeMessageIdToUrl = (id) => {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(MESSAGE_PARAM, id);
  else url.searchParams.delete(MESSAGE_PARAM);
  window.history.replaceState(window.history.state, '', url);
};

const MessagesPage = () => {
  // "הודעה חדשה" (opens the add-message page in a new tab) by the user's permission
  const { user } = useUserContext();
  const canPublish = canPublishMessages(user);
  const {
    error, loadContent, loading, messages, reload,
    // markRead, markUnread, unreadCount, (read / unread is turned off for now)
  } = useMessagesData();

  const [searchText, setSearchText] = useState('');
  const [readFilter, setReadFilter] = useState(READ_FILTER.ALL);
  const [type, setType] = useState(ALL_TYPES);
  const [selectedId, setSelectedId] = useState(readMessageIdFromUrl);
  const [paneClosed, setPaneClosed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [toast, setToast] = useState(null);
  const [keepIds, setKeepIds] = useState(() => new Set());

  const visibleMessages = useMemo(
    () => filterMessages(messages, { readFilter, type, searchText, keepIds }),
    [messages, readFilter, type, searchText, keepIds],
  );

  // The chosen message, or the first one in the list
  const selectedMessage = useMemo(() => {
    if (paneClosed) return null;
    return visibleMessages.find(message => String(message.id) === String(selectedId))
      || visibleMessages[0]
      || null;
  }, [paneClosed, selectedId, visibleMessages]);

  // The list comes without content: fetch it when a message is shown
  useEffect(() => {
    if (selectedMessage && !selectedMessage.contentStatus) loadContent(selectedMessage.id);
  }, [selectedMessage, loadContent]);

  const position = selectedMessage ? visibleMessages.indexOf(selectedMessage) + 1 : 0;
  // const visibleUnreadCount = visibleMessages.filter(message => !message.isRead).length;

  // // Opening a message (from the list or a link) marks it as read and keeps it in
  // // the "unread" list for now. The first message shown by default stays unread.
  // useEffect(() => {
  //   if (!selectedMessage || selectedMessage.isRead) return;
  //   if (String(selectedMessage.id) !== String(selectedId)) return;
  //   setKeepIds(previous => new Set(previous).add(String(selectedMessage.id)));
  //   markRead([selectedMessage.id]);
  // }, [selectedMessage, selectedId, markRead]);

  useEffect(() => {
    if (loading) return;
    const chosen = selectedMessage && String(selectedMessage.id) === String(selectedId);
    writeMessageIdToUrl(chosen ? selectedMessage.id : null);
  }, [loading, selectedId, selectedMessage]);

  const selectMessage = useCallback((message) => {
    setPaneClosed(false);
    setSelectedId(message.id);
  }, []);

  const goTo = (offset) => {
    const next = visibleMessages[position - 1 + offset];
    if (next) selectMessage(next);
  };

  const closeToast = useCallback(() => setToast(null), []);

  // const markAllRead = async () => {
  //   const ids = visibleMessages.filter(message => !message.isRead).map(message => message.id);
  //   if (!ids.length) return;
  //   setKeepIds(new Set());
  //   const succeeded = await markRead(ids);
  //   if (!succeeded) return;
  //   setToast({
  //     text: TOAST_TEXT.MARKED_READ(ids.length),
  //     onUndo: () => markUnread(ids),
  //   });
  // };

  const copyLink = async () => {
    if (!selectedMessage) return;
    try {
      await navigator.clipboard.writeText(buildMessageLink(selectedMessage.id));
      setToast({ text: TOAST_TEXT.LINK_COPIED });
    } catch {
      setToast({ text: TOAST_TEXT.LINK_COPY_FAILED });
    }
  };

  const changeFilter = (setter) => (value) => {
    setter(value);
    setPaneClosed(false);
    setSelectedId(null);
    setKeepIds(new Set());
  };

  const hasActiveSearch = Boolean(searchText.trim());
  const isEmpty = !loading && !error && visibleMessages.length === 0;

  let emptyState = null;
  if (isEmpty && hasActiveSearch) {
    emptyState = (
      <MessagesEmptyState
        scene="no-results"
        title={EMPTY_STATE.NO_RESULTS_TITLE}
        text={EMPTY_STATE.NO_RESULTS_TEXT}
        actionLabel={EMPTY_STATE.CLEAN_SEARCH}
        onAction={() => changeFilter(setSearchText)('')}
      />
    );
  } else if (isEmpty && readFilter === READ_FILTER.UNREAD) {
    emptyState = (
      <MessagesEmptyState
        title={EMPTY_STATE.ALL_READ_TITLE}
        text={EMPTY_STATE.ALL_READ_TEXT}
        actionLabel={EMPTY_STATE.SHOW_ALL}
        onAction={() => changeFilter(setReadFilter)(READ_FILTER.ALL)}
      />
    );
  } else if (isEmpty) {
    emptyState = (
      <MessagesEmptyState
        scene="no-results"
        title={EMPTY_STATE.NO_MESSAGES_TITLE}
        text={EMPTY_STATE.NO_MESSAGES_TEXT}
        actionLabel={type !== ALL_TYPES ? EMPTY_STATE.SHOW_ALL : undefined}
        onAction={() => changeFilter(setType)(ALL_TYPES)}
      />
    );
  }

  const showPane = !loading && !isEmpty && Boolean(selectedMessage);
  const showList = !(showPane && expanded);

  return (
    <main className="messages-page" dir="rtl">
      <header className="messages-page__header">
        <h1 className="messages-page__title">{MORE_TEXT.TITLE}</h1>
        <div className="messages-page__actions">
          <label className="messages-search">
            <span className="messages-visually-hidden">{MORE_TEXT.SEARCH_PLACEHOLDER}</span>
            <SearchIcon aria-hidden="true" focusable="false" />
            <input
              type="search"
              value={searchText}
              onChange={event => changeFilter(setSearchText)(event.target.value)}
              placeholder={MORE_TEXT.SEARCH_PLACEHOLDER}
            />
          </label>
          {canPublish && (
            <a
              className="messages-page__new"
              href={URLS.NEW_MESSAGE}
              target="_blank"
              rel="noopener noreferrer"
            >
              {MORE_TEXT.NEW_MESSAGE}
            </a>
          )}
        </div>
      </header>

      <div className="messages-page__filters" role="group" aria-label={MORE_TEXT.TITLE}>
        <FilterChip
          label={MORE_TEXT.FILTER_ALL}
          selected={readFilter === READ_FILTER.ALL}
          onClick={() => changeFilter(setReadFilter)(READ_FILTER.ALL)}
        />
        {/* Read / unread is turned off for now
        <FilterChip
          label={unreadCount > 0 ? `${MORE_TEXT.FILTER_UNREAD} · ${unreadCount}` : MORE_TEXT.FILTER_UNREAD}
          selected={readFilter === READ_FILTER.UNREAD}
          onClick={() => changeFilter(setReadFilter)(READ_FILTER.UNREAD)}
        />
        */}
        <MessageTypeDropdown value={type} onChange={changeFilter(setType)} />
      </div>

      {error ? (
        <MessagesStatus variant="error" onRetry={reload}>{DATA_LOADING_TEXT.LOADING_FAILD}</MessagesStatus>
      ) : (
        <div className="messages-page__body">
          {showList && (
            <MessagesList
              messages={visibleMessages}
              selectedId={selectedMessage?.id}
              onSelect={selectMessage}
              loading={loading}
              // unreadCount={visibleUnreadCount}
              // onMarkAllRead={markAllRead}
              emptyState={emptyState}
              wide={!showPane}
            />
          )}
          {showPane && (
            <MessageReadingPane
              message={selectedMessage}
              position={position}
              total={visibleMessages.length}
              expanded={expanded}
              onClose={() => { setPaneClosed(true); setExpanded(false); }}
              onToggleExpand={() => setExpanded(value => !value)}
              onNext={() => goTo(1)}
              onPrevious={() => goTo(-1)}
              onCopyLink={copyLink}
              onRetryContent={() => loadContent(selectedMessage.id)}
            />
          )}
          {!loading && !isEmpty && !showPane && (
            <p className="messages-visually-hidden" role="status">{PANE_TEXT.SELECT_MESSAGE}</p>
          )}
        </div>
      )}

      <MessagesToast toast={toast} onClose={closeToast} />
    </main>
  );
};

export default withMessagesData(MessagesPage);
