import Home from "../pages/Home";
import Search from "../pages/Search";
import { HOME_ROUTE, SEARCH_ROUTE } from "../utils/consts";

export const PublicRoutes = [
    {
        path: HOME_ROUTE,
        element: Home,
    },
    {
        path: SEARCH_ROUTE,
        element: Search,
    }
]