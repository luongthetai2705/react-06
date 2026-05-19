import React, { useCallback, useEffect, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import User from './components/User'
import ContextApi from './pages/ContextApi'
import CountProvider from './contexts/CountContext'

/**
  JSX: Javascript XML là một cú pháp mở rộng của javascript cho phep các bạn viết code giống HTML bên trong Javascript
  - JSX không phải HTML thật - nó được biên dịch sang các lệnh javascript thuần bởi Babel trước khi chạy trong trình duyệt

  / Quy tắc quan trọng của JSX
  + React.Fragment
  + class -> className (class là từ khóa trong javascript)
  + events viết theo dạng camelCase
  + Các thẻ tự đóng phải có dấu /: <img />, <br />, <input />
  + Những biểu thức javascipt trong jsx được bọc trong ngoặc {}
 */

/**
  // ========== ==========
  Components:
      Là một khối xây dựng độc lập của giao diện người dùng - kết hợp html css logic javascript thành một đơn vị có thể tái sử dụng
      Mỗi component nhận dữ liệu (props) và trả về phần tử giao diện JSX
    Quy tắc đặt tên của component:
      Luôn vết hoa chữ cái đầu.

  - Có 2 loại component:
    + Class component     -> Cách cũ
    // class App extends React.Component {
    //   render() {
    //     return (
    //       <div>
    //         <h4>Tai</h4>
    //         <p>Frontend developer</p>
    //       </div>
    //     )
    //   }
    // }

    + Function component  -> Cách mới
    // const App = () => <div>Hello cacs banj</div>
    - Tạo component

  Props: (properties)
    Cơ chế truyền dữ liệu từ component cha xuống component con.
    Props hoạt động giống như tham số của một hàm - component nhận props và dùng chúng để render giao diện

  Quy tắc bất diệt
    Props là read-only. Component con không được phép thay đổi giá trị của props nhận vào.

    prop-types -> lib
 */

/**
  // ========== ==========
    State: 
      là dữ liệu nội bộ của một component - dữ liệu của state thay đổi -> component re-render
    
    useState:
      const [state, setState] = useState(0)

     - state -> tên biến
     - setState -> hàm -> update state

     - useState -> hook -> giá trị khời tạo

     lifecycle -> Vòng đời của 1 component
      3 giai đoạn:
        + Mount: commponent khởi tạo -> state khởi tạo -> render jsx lần đầu -> Gán vào DOM
        + Update: State/Props thay đổi -> re-render -> diffing vơi DOM cũ -> Cập nhật vào DOM
        + Unmount: Component bị xóa khỏi câyn DOM ảo -> Clearup (timer, listener) -> Xóa khỏi DOM
*/

/** 
  // ========== ==========
    useEffect - Side effects & lifecycle:
    Side effects là mọi thứ tương tác của component với thế giới bên ngoài React - những thứ không thuần túy là nhận props/state -> trả về JSX
      - Fetch API
      - Timer 
      - localStorage
      - Subcription -> lắng nghe websocket(real-time), sự kiện

    Cú pháp 
      useEffect(() => {
        1. code side effects chạy ở đây
        
        return () => {
          2. Cleanup function 
          chạy trước khi effect chạy lại hoặc khi unmount
        }
      }, [3. dependency array])

      * 3 dạng useEffect:
        Dạng 1: Không có deps - chạy sau mỗi lần component re-render
        Dạng 2: Deps rỗng (mảng rỗng) - chỉ chạy một lần duy nhất khi MOUNT
        Dạng 3: Có deps - useEffet chạy lại mỗi khi giá trị trong deps thay đổi 

    Dọn dẹp side effect. Cleanup function
*/

/**
    Tối ưu hiệu năng
      - useCallback
      - useMemo
      - React.memo
 */

// const users = [
//   {
//     username: "Tai",
//     age: 28,
//     role: "admin"
//   },
//   {
//     username: "Huy",
//     age: 20,
//     role: "user"
//   },
// ]

// function App() {
//   // const handleClick = (username) => {
//   //   console.log(username)
//   // }

//   // const [count, setCount] = useState(0)

//   // const handleClick = () => {
//   //   // setCount(count + 1)
//   //   // setCount(count + 1)
//   //   // setCount(count + 1)
//   //   // setCount(count + 1)
//   //   // setCount(count + 1)

//   //   setCount((pre) => pre + 1)
//   //   setCount(function (pre) {
//   //     return pre + 1
//   //   })
//   //   setCount((pre) => pre + 1)
//   //   setCount((pre) => pre + 1)

//   //   // console.log("count in: ", count)
//   // }

//   // console.log("count out: ", count)

//   // const [user, setUser] = useState({
//   //   name: "Tai",
//   //   age: 28,
//   //   address: {
//   //     city: "HCM",
//   //     district: "1",
//   //     ward: "ThuDuc"
//   //   }
//   // })

//   // const handleClick = () => {
//   //   setUser(pre => {
//   //     return {
//   //       ...pre,
//   //       address: {
//   //         ...pre.address,
//   //         city: "HN"
//   //       }
//   //     }
//   //   })
//   // }

//   const [count, setCount] = useState(0)

//   // const handleClick = () => {
//   //   setCount(count + 1)
//   // }

//   // useEffect(() => {
//   //   console.log("effect")
//   // }, [])

//   // console.log("component")

//   return (
//     <>
//       <Header />

//       <main>
//         {/* {users.map(item =>
//           <User
//             key={item.username}
//             {...item}
//             handleClick={handleClick}
//           />)
//         } */}

//         <p>{count}</p>
//         <button onClick={handleClick}>Click</button>
//       </main>
//     </>
//   )
// }

// const App = () => {
//   const [isActive, setIsActive] = useState(true)
//   const [count, setCount] = useState(0)

//   const handleClick = () => {
//     setIsActive(false)
//   }

//   const handleCount = () => {
//     setCount(pre => pre + 1)
//   }

//   return (
//     <div>
//       <div>Hello {isActive ? <CountComponent handleCount={handleCount} count={count} /> : ""}</div>
//       <p>App: {count}</p>
//       <button onClick={handleClick}>Click active</button>
//     </div>
//   )
// }

// const CountComponent = ({ handleCount, count }) => {
//   useEffect(() => {
//     const timer = setInterval(() => {
//       handleCount()
//     }, 1000)

//     return () => clearInterval(timer)
//   }, [])

//   return (
//     <p>{count}</p>
//   )
// }
// function App() {
//   const [count, setCount] = useState(0);
//   const [name, setName] = useState("");

//   useEffect(() => {
//     document.title = count > 0 ? `(${count}) Thông báo mới | App` : "App"
//   }, [count])

//   useEffect(() => {
//     if (name) {
//       document.title = "Username changed to: ..."

//       const timer = setTimeout(() => {
//         document.title = "App"
//       }, 3000)

//       return () => clearTimeout(timer)
//     }
//   }, [name])

//   return (
//     <>
//       <h1>Notification Badge</h1>
//       <p>{count}</p>
//       <button onClick={() => setCount(count + 1)}>Tăng thông báo</button>
//       <button onClick={() => setCount(0)}>Reset</button>


//       <input type="text" onChange={(e) => setName(e.target.value)} />
//     </>
//   )
// }

// function App() {
//   return (
//     <div>
//       <CountDown initialSecond={10} />
//     </div>
//   )
// }

// const CountDown = ({ initialSecond }) => {
//   const [seconds, setSeconds] = useState(initialSecond)
//   const [isRunning, setIsRunning] = useState(false)

//   return (
//     <div>
//       <p>{seconds === 0 ? "Hết giờ" : seconds}</p>

//       <button>Start/Pause</button>
//       <button>Reset</button>
//     </div>
//   )
// }

/**
    Tối ưu hiệu năng:
    React.memo(Component)
      - Bọc component và ghi nhớ kết quả rende.
      - Component chi re-render khi props thực sự thay đổi. === (shallow comparion) Dữ liệu nguyên thủy (strring, number, boolean, ...)
      - object/array/function -> luôn luôn re-render

    useCallback - Ghi nhớ function
      Ổn định tham chiếu function qua các lần render
      cú pháp: useCallback(fn, deps)

    useMemo - Ghi nhớ giá trị tính toán
      Cache kết quả.
 */

// function App() {
//   const [count, setCount] = useState(0)
//   const [username, setUsername] = useState({
//     name: "tai"
//   })

//   let user = useMemo(() => {
//     return {}
//   }, [])

//   const handleUser = useCallback(() => {
//     console.log(username)
//   }, [])

//   const handleClick = () => {
//     setCount(count + 1)
//   }

//   console.log("parent")

//   return (
//     <div>
//       <UserCpn username={user} />
//       <ChildCpn count={count} />
//       <button onClick={handleClick}>Click</button>
//     </div>
//   )
// }

// const ChildCpn = React.memo(({ count }) => {
//   console.log("children")

//   return (
//     <p>{count}</p>
//   )
// })

// const UserCpn = React.memo(({ username }) => {
//   console.log("User")

//   return (
//     <button>User</button>
//   )
// })

// export default App


/**
 * B1: tạo ra 1 hàm tính tổng từ 1 -> 500.000
      Cho 2 component.
        ParentComponent *
          - state count, 
          button -> count + 1
        ChildrenComponent: props count -> count
*/


// const ParentComponent = () => {
// const [count, setCount] = useState(0)

// const handleClick = () => {
//   setCount(count + 1)
// }

// const calculate = () => {
//   let sum = 0;
//   for (let i = 1; i <= 1000000000; i++) {
//     sum += i;
//   }
//   return sum;
// }

// const sum = useMemo(() => {
//   return calculate()
// }, [])

//   const [theme, setTheme] = useLocalStorage('theme')
//   const [user, setUser] = useLocalStorage("user")

//   const handleTheme = () => {
//     setTheme("light")
//   }

//   const handleUser = () => {
//     setUser({ name: "tai", age: 28 })
//   }

//   return (
//     <div>
//       <p>{JSON.parse(theme)}</p>
//       <p>{JSON.parse(user)}</p>

//       <button onClick={handleTheme}>Click</button>
//       <button onClick={handleUser}>Click user</button>
//       {/* <ChildrenComponent count={count} />
//       <p style={{ color: "red" }}>{sum}</p>
//       <button onClick={handleClick}>Click</button> */}
//     </div>
//   )
// }

// // const ChildrenComponent = ({ count }) => {
// //   return (
// //     <p>{count}</p>
// //   )
// // }

// /** 
//     Custom hooks - đóng gói logic tái sử dụng
//       - Quy tắc đặt tên use...
//  */

// function useLocalStorage(key, initialValue) {
//   const [value, setValue] = useState(() => {
//     const item = window.localStorage.getItem(key)
//     return item ? JSON.stringify(item) : initialValue
//   })

//   const setStoredValue = (newValue) => {
//     setValue(newValue)
//     window.localStorage.setItem(key, JSON.stringify(newValue))
//   }

//   return [value, setStoredValue]
// }


export default function App() {
  return (
    <CountProvider>
      <ContextApi />
    </CountProvider>
  )
}

