// src/contexts/UserContext.js
import { createContext, useState } from "react";

const UserContext = createContext({ name: "", setName: () => {} });

export const UserProvider = ({ children }) => {
  const [name, setName] = useState("홍길동");
  return (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
