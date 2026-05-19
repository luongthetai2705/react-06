import React, { useContext } from 'react'
import { GlobalContext } from '../contexts/GlobalContext';

/**
    Context Api:
        Chia sẻ dữ liệu
        Props drilling: là việc truyền props qua nhiều component trung gian
        - code dài
        - khó bảo trì (maintain)
        - component phụ thuộc với nhau
        - khó mở rộng
    
    Context API:
        - Chia se dữ liệu global
        - không cần truyền props qua nhieuf tầng nữa

    createContext -> react

    Provide: dùng để cung cấp dữ liệu cho toàn bộ component con
 */

/**
    Yêu cầu:
    Tạo 3 component
    - Header
    - Main
    - Footer

    Tạo context và trong đó có value = {
        theme: "light",
        account: {
            name: "",
            email: "",
            role: ""
        }
    }

    In ra giao diện:
    - Header -> email - role
    - main -> name
    - footer -> email

    Chức năng:
    Footer -> button -> toggle theme (light/dark)

    theme - light: background: trắng,  màu chữ: đen
            - dark:  background: đen,    màu chũ: trắng

    Yêu cầu nâng cao -> không được sử dụng state trong component

    Context + useReducer
        -> pattern -> state management
*/

export default function ContextApi() {
    // const { theme } = useContext(GlobalContext)
    const { authRedu, dispatch } = useContext(GlobalContext)

    // const styles = theme === "light" ?
    //     {
    //         backgroundColor: "white",
    //         color: "black"
    //     } :
    //     {
    //         backgroundColor: "black",
    //         color: "white"
    //     }

    return (
        <div
        //  className={`${theme === "dark" ? "darkTheme" : "lightTheme"}`}
        // style={styles}
        >
            {JSON.stringify(authRedu)}
            {/* <Header />
            <Main />
            <Footer /> */}
            <button onClick={() => dispatch({ type: "LOGIN" })}>Login</button>
        </div>
    );
}

const Header = () => {
    const { account } = useContext(GlobalContext)
    const { email, role } = account

    return (
        <header>{email} - {role}</header>
    )
}

const Main = () => {
    const { account } = useContext(GlobalContext)
    const { name } = account

    return (
        <main>{name}</main>
    )
}

const Footer = () => {
    const { theme, handleTheme } = useContext(GlobalContext)

    return (
        <footer>
            <p>footer</p>
            <button onClick={handleTheme}>{theme === "light" ? "dark" : "light"}</button>
        </footer>
    )
}