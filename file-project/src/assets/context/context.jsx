import { createContext, useEffect, useState } from "react";

export let Create = createContext();
export default function Data({ children }) {
  const [names, setNames] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [user, setUser] = useState(null);
  const [registeredUser, setRegisteredUser] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedUser = localStorage.getItem("authRegisteredUser");
    if (storedUser) {
      setRegisteredUser(JSON.parse(storedUser));
    }
  }, []);

  function create() {
    const newUser = {
      name: names,
      email,
      password,
      imageUrl,
    };
    localStorage.setItem("authRegisteredUser", JSON.stringify(newUser));
    setRegisteredUser(newUser);
    setUser(null);
  }

  return (
    <Create.Provider
      value={{
        names,
        setNames,
        email,
        setEmail,
        password,
        setPassword,
        imageUrl,
        setImageUrl,
        user,
        setUser,
        registeredUser,
        setRegisteredUser,
        create,
      }}
    >
      {children}
    </Create.Provider>
  );
}
