import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import MessagesPage from './components/MessagesPage/MessagesPage';
import MessagesPanel from './components/MessagesPanel/MessagesPanel';
import { MESSAGES_PAGE_URL } from './utils/Dec';
import MessagesDataProvider from './context/MessagesDataContext';
import { UserContextProvider } from './context/UserContext';

// The app is served under /PortalChadashotAndIdkunim_Client
const basename = process.env.NODE_ENV !== 'development' ? '/PortalChadashotAndIdkunim_Client' : '';

const MessagesHomeRoute = () => {
  const navigate = useNavigate();
  return (
    <MessagesPanel
      onShowAll={() => navigate(MESSAGES_PAGE_URL)}
      onOpenMessage={message => navigate(`${MESSAGES_PAGE_URL}?message=${encodeURIComponent(message.id)}`)}
    />
  );
};

function App() {
  return (
    <BrowserRouter basename={basename}>
      <UserContextProvider>
        <MessagesDataProvider>
          <Routes>
            <Route path="/" element={<MessagesHomeRoute />} />
            <Route path={MESSAGES_PAGE_URL} element={<MessagesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MessagesDataProvider>
      </UserContextProvider>
    </BrowserRouter>
  );
}

export default App;
