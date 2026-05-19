import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import './index.css'
import routes from './routers/index.jsx'
import StudentProvider from './contexts/StudentContext.jsx'

createRoot(document.getElementById('root')).render(
  // <GlobalProvider>
  //   <CountProvider>
  //     <App />
  //   </CountProvider>
  // </GlobalProvider>
  <StudentProvider>
    <RouterProvider router={routes} />
  </StudentProvider>
)
