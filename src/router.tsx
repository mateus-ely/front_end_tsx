import { createBrowserRouter, Outlet } from "react-router";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Header from "./components/Header";
import Pedidos from "./pages/Pedidos";

const Layout = () => {
    return (
        <div className="bg-red-500 flex min-h-screem flex-col">
            <Header />
            <Outlet />
        </div>
    );
};


export const router = createBrowserRouter([

    {
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/pedidos",
                element: <Pedidos />,
            },
        ],
    },

    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    }
])
