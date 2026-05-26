import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import AppLayout from "./components/layouts/AppLayout";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: AppLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/Favorites",
                Component: Favorites
            },
        ]
    },
])