import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";
import Navbar from "../Navbar";

export default function AppLayout() {
    const location = useLocation();

    useEffect(() => {
        window.HSStaticMethods.autoInit();
    }, [location.pathname]);

    return (
        <div>
            <Navbar />
            <main className="container mx-auto min-h-screen py-10">
                <Outlet />
            </main>
        </div>
    )
}