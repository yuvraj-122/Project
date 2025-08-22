import { Link, Outlet } from "react-router-dom"
import Navbar from "../components/mynav"


function Dash ()
{

    return(
        <>
        <Navbar />
        <h1>Dashboard</h1>
        <Outlet />
        <Link to='/dash/home'>Home</Link>
        </>
    )

}

export default Dash
