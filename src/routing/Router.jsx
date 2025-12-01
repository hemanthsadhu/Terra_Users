import { createBrowserRouter } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import App from "../App";
import BookAppointment from "../bookings/BookAppointment";
import MyBookings from "../bookings/MyBookings";

let router = createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                index:true,
                element:<LandingPage/>
            }
        ]
    },
    {
        path:"/book",
        element:<BookAppointment/>, 
    },
    {
        path:"/mybookings",
        element:<MyBookings/>,
    }


])


export default router;