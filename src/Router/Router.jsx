import {createBrowserRouter,} from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import TourDetails from "../Pages/TourDetails";
import HotelDetails from "../Pages/HotelDetails";
import Registration from "../Pages/Registration";
import Login from "../Pages/Login";
import ProtectedRoute from "./ProtectedRoute";
export const router = createBrowserRouter([{
    path:"/",
    Component:HomeLayout,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:"/tour/:id",
            element:<ProtectedRoute><TourDetails></TourDetails></ProtectedRoute>
        },
        {
            path:"/hotel/:id",
            element:<ProtectedRoute><HotelDetails></HotelDetails></ProtectedRoute>
        },
        {
            path:"/register",
            Component:Registration
        },
        {
            path:"/login",
            Component:Login
        },
    ]
}])
