import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Components/Navbar/Home/Home";

const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <HomeLayout></HomeLayout>
        },
        {
            path: "/home",
            element: <Home></Home>
        },
        {
            path: "/dashboard",
            element: <div>dashboard</div>
        }
    ]
)

export default router;

