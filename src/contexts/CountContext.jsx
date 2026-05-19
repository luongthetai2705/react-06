import { createContext, useState } from "react";

export const CountContext = createContext();

function CountProvider({ children }) {
    const [count, setCount] = useState(0);
    const [user, setUser] = useState({
        name: "tai",
    });

    const handleCount = () => {
        setCount((pre) => pre + 1);
    };

    return (
        <CountContext.Provider value={{ count, handleCount, user, setUser }}>
            {children}
        </CountContext.Provider>
    );
}

export default CountProvider;