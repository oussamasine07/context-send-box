import { createBrowserRouter } from "react-router-dom";
import Home from "./components/pages/Home";
import Post from "./components/pages/Post";
import CreatePost from "./components/pages/CreatePost";
import UpdatePost from "./components/pages/UpdatePost";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/post/:id",
        element: <Post />
    },
    {
        path: "/create",
        element: <CreatePost />
    },
    {
        path: "/update/:id",
        element: <UpdatePost />
    }
])