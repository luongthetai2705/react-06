import { createContext, useReducer } from "react";
import { initialState, studentReducer } from "../reducers/StudentReducer";

export const StudentContext = createContext()

function StudentProvider({ children }) {
    const [state, dispatch] = useReducer(studentReducer, initialState)

    return (
        <StudentContext.Provider value={{ state, dispatch }}>
            {children}
        </StudentContext.Provider>
    )
}

export default StudentProvider