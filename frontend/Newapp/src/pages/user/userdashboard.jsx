import {Link, Outlet} from "react-router-dom"
import Navbar from "../../components/usernav"


function Userdash()


{
    return (
        <>
        <Navbar />
        <h1>user dashboard</h1>
        <Outlet />

        
        
        
        </>



    )



}

export default Userdash