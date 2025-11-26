import { createBrowserRouter } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import App from "../App";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Userdashboard from "../modules/UserDashboard";
import MyOrder from "../components/MyOrder";
import MyPlant from "../components/MyPlant";
import Address from "../components/Address";
import AccountSettings from "../modules/AccountSettings";
import UserLayout from "../layouts/UserLayout";
import ForgetPassword from "../auth/ForgetPassword";

let router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <LandingPage />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/forgotpassword",
                element: <ForgetPassword />
            },
            {
                path: "/usersdashboard",
                element:<UserLayout/>,
                children: [
                    {
                        index: true,
                        element: <Userdashboard />,
                    },
                    {
                        path: "/usersdashboard/myorders",
                        element: <MyOrder />,
                    },
                    {
                        path: "/usersdashboard/myplants",
                        element: <MyPlant />,
                    },
                    {
                        path: "/usersdashboard/mybookings",
                        element: <><h1>My bookings</h1></>,
                    },
                    {
                        path: "/usersdashboard/address",
                        element: <Address />,
                    },
                    {
                        path: "/usersdashboard/accountsettings",
                        element: <AccountSettings />,
                    },
                ]
            },
        ]
    }
])


export default router;