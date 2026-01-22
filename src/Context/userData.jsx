import { createContext, useState } from "react";

export let UserData = createContext();

export function UserDataProvider({ children }) {
  const [Token, setToken] = useState(
    localStorage.getItem("userToken"));

  return (
    <UserData.Provider value={{ Token, setToken }}>
      {children}
    </UserData.Provider>
  );
}
