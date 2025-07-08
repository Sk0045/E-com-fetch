import { createContext, useEffect, useState } from "react";

export const BioData = createContext();

export const BioPro = ({ children }) => {
  const [user, setUser] = useState(null);  // user = user object
  const [token, setToken] = useState(null); // token = auth token
  const [loading, setLoading] = useState(true); // loading = true until we verify storage

  useEffect(() => {
    const savedUser = localStorage.getItem("User");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }

    setLoading(false); // finished checking
  }, []);

  return (
    <BioData.Provider value={{ user, setUser, token, setToken, loading }}>
      {children}
    </BioData.Provider>
  );
};
