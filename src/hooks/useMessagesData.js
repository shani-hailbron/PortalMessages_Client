import { useContext } from 'react';
import { MessagesDataContext } from '../context/MessagesDataContext';

const useMessagesData = () => {
  const context = useContext(MessagesDataContext);
  if (!context) {
    throw new Error('useMessagesData must be used inside <MessagesDataProvider>.');
  }
  return context;
};

export { useMessagesData };
