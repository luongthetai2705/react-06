import { createContext, useReducer, useState } from "react";
import { authReducer, initialState } from "../reducers/AuthReducer";

export const GlobalContext = createContext()

function GlobalProvider({ children }) {
    const [authRedu, dispatch] = useReducer(authReducer, initialState)

    return (
        <GlobalContext.Provider value={{ authRedu, dispatch }}>
            {children}
        </GlobalContext.Provider>
    )
}

export default GlobalProvider