import React, { createContext, useContext, useEffect, useState } from 'react';
import { getUserDetails } from '../services/api/userApi';

// The logged-in user (GetUserDetails), as in the working messages client
const UserContext = createContext(null);

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getUserDetails()
      .then(setUser)
      .catch(setError);
  }, []);

  return (
    <UserContext.Provider value={{ user, error }}>
      {children}
    </UserContext.Provider>
  );
};

const useUserContext = () => useContext(UserContext) || { user: null, error: null };

export { UserContext, UserContextProvider, useUserContext };
