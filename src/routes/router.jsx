import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
        path: "/",
        element: <h1>Home</h1>,
    },
    {
        path: "/about",
        element: <h1>About</h1>,
    },
    {
        path: "/contact",
        element: <h1>Contact</h1>,
    },
    {
        path: "/news",
        element: <h1>News</h1>,
    },
    {
        path: "/news/:id",
        element: <h1>News Details</h1>,
    },
    {
        path: "/category",
        element: <h1>Category</h1>,
    },
    {
        path: "/category/:id",
        element: <h1>Category Details</h1>,
    },
    {
        path: "/login",
        element: <h1>Login</h1>,
    },
    {
        path: "/register",
        element: <h1>Register</h1>,
    },
    {
        path: "/profile",
        element: <h1>Profile</h1>,
    },
    {
        path: "*",
        element: <h1>Not Found</h1>,
    },
]);
export default router;
