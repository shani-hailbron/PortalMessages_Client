import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { GetMessage, GetMessages } from '../services/api/MessagesApi';
import { UserContext, UserContextProvider /* , useUserContext */ } from './UserContext';
import { getAttachments, sortNewestFirst, toMessage } from '../utils/messagesUtils';
// import { READ_IDS_STORAGE_KEY } from '../utils/Dec';

const MessagesDataContext = createContext(null);

const toErrorMessage = error => error?.message
  || (error?.status ? `שגיאה ${error.status}` : String(error));

// Read / unread is turned off for now: every message is shown as read
// // The service does not keep read / unread, so it is saved in this browser,
// // separately for each user (until the user is loaded, for the browser).
// const getReadIdsKey = (user) => {
//   const userId = user?.TikSoherID ?? user?.TZ;
//   return userId ? `${READ_IDS_STORAGE_KEY}.${userId}` : READ_IDS_STORAGE_KEY;
// };

// const loadReadIds = (key) => {
//   try {
//     return new Set(JSON.parse(window.localStorage.getItem(key)) || []);
//   } catch {
//     return new Set();
//   }
// };

// const saveReadIds = (key, ids) => {
//   try {
//     window.localStorage.setItem(key, JSON.stringify([...ids]));
//   } catch {
//     // storage full or blocked: read state lasts until the page is reloaded
//   }
// };

const MessagesDataProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Read / unread is turned off for now: every message is shown as read
  // const { user } = useUserContext();
  // const readIdsKey = getReadIdsKey(user);
  // const readIds = useRef(null);
  // if (!readIds.current) readIds.current = loadReadIds(readIdsKey);

  // // When the user is loaded (or changes), show that user's read state
  // const loadedKey = useRef(readIdsKey);
  // useEffect(() => {
  //   if (loadedKey.current === readIdsKey) return;
  //   loadedKey.current = readIdsKey;
  //   readIds.current = loadReadIds(readIdsKey);
  //   setMessages(previous => previous.map(message => ({
  //     ...message, isRead: readIds.current.has(String(message.id)),
  //   })));
  // }, [readIdsKey]);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await GetMessages();
      if (!Array.isArray(response)) {
        throw new Error('Unexpected response from messages service.');
      }
      setMessages(sortNewestFirst(response.map(item => toMessage(item))));
    } catch (loadError) {
      setError(toErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const patchMessages = useCallback((ids, changes) => {
    const idSet = new Set(ids.map(String));
    setMessages(previous => previous.map(message => (
      idSet.has(String(message.id)) ? { ...message, ...changes } : message
    )));
  }, []);

  // // Resolves to true, like the other actions the page awaits
  // const setRead = useCallback((ids, isRead) => {
  //   ids.forEach(id => (isRead ? readIds.current.add(String(id)) : readIds.current.delete(String(id))));
  //   saveReadIds(loadedKey.current, readIds.current);
  //   patchMessages(ids, { isRead });
  //   return Promise.resolve(true);
  // }, [patchMessages]);

  // const markRead = useCallback(ids => setRead(ids, true), [setRead]);
  // const markUnread = useCallback(ids => setRead(ids, false), [setRead]);

  // The list comes without content; it is fetched when a message is opened.
  // contentStatus: 'loading' | 'ready' | 'error'
  const loadContent = useCallback(async (id) => {
    patchMessages([id], { contentStatus: 'loading' });
    try {
      const item = await GetMessage(id);
      patchMessages([id], {
        content: item?.content ? { kind: 'html', html: item.content } : null,
        attachments: getAttachments(item),
        contentStatus: 'ready',
      });
    } catch {
      patchMessages([id], { contentStatus: 'error' });
    }
  }, [patchMessages]);

  // const unreadCount = useMemo(() => messages.filter(message => !message.isRead).length, [messages]);

  const value = useMemo(() => ({
    error,
    loadContent,
    loading,
    // markRead,
    // markUnread,
    messages,
    reload: loadMessages,
    // unreadCount,
  }), [error, loadContent, loading, messages, loadMessages]);

  return (
    <MessagesDataContext.Provider value={value}>
      {children}
    </MessagesDataContext.Provider>
  );
};

// Lets a component work both inside the app (shared provider) and when
// consumed alone through module federation (own provider).
const withMessagesData = (Component) => {
  const WithMessagesData = (props) => {
    const context = React.useContext(MessagesDataContext);
    const userContext = React.useContext(UserContext);
    let content = <Component {...props} />;
    if (!context) content = <MessagesDataProvider>{content}</MessagesDataProvider>;
    if (!userContext) content = <UserContextProvider>{content}</UserContextProvider>;
    return content;
  };
  WithMessagesData.displayName = `withMessagesData(${Component.displayName || Component.name || 'Component'})`;
  return WithMessagesData;
};

export { MessagesDataContext, MessagesDataProvider, withMessagesData };
export default MessagesDataProvider;
