import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import Bills from "../Pages/Bills";
import Profile from "../Pages/Profile";

const router= createBrowserRouter([
    {
        path:"/",
        Component:Root,
        children:[
            {index:true,Component:Home},
            {path:"bills",Component:Bills},
            {path:"profile",Component:Profile}
        ]
    }
])

export default router