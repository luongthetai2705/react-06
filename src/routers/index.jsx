import { createBrowserRouter } from "react-router";
import RoutesPage from "../pages/RoutesPage";
import AboutPage from "../pages/AboutPage";
import StudentRanking from "../components/StudentRanking";

/**
    Cấu trúc của URL:
        4 phần:
            + origin
            + path
            + search/query
            + hash
 */

const routes = createBrowserRouter([
    {
        path: "/",
        element: <RoutesPage />
    },
    {
        path: "/about",
        element: <AboutPage />
    },
    {
        path: "/students",
        element: <StudentRanking />
    },
])

export default routes