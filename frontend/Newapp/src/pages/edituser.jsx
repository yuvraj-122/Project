import axios from "axios"
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { userContext } from "../context/globalContext[1]";

function Edituser()
{
     const params = useParams()
     const [userdata, setuserdata] = useState({})
     const [formdata, setformdata] = useState({})
     const {header} = useContext(userContext);
     async function fetchuser()

     {
       const res = await axios.get(`http://localhost:8020/admin/edituser/${params.uid}`,header)
        setuserdata(res.data.user)
     }
     useEffect(() =>
    {
        fetchuser()
    },[])

    function inphandler(e)
    {
        setformdata({...formdata, [e.target.name]:e.target.value})
    }
    async function formhandler (e)
    {
        e.preventDefault()
     const res =  await axios.patch(`http://localhost:8020/admin/edituser/${params.uid}`,formdata,header)  
     if(res.data.user)
        alert(res.data.msg)      
    }
    return(
        <>
        <h1>Edit user page</h1>
        <form onSubmit={formhandler}>
        <table >
            <tbody>
                <tr>
                    <td>username</td>
                    <td><input type="text" name="unm" Value={userdata.username}/></td>
                </tr> 
                <tr>
                    <td>password</td>
                    <td><input type="text" name="pwd" defaultValue={userdata.password} onInput={inphandler} /></td>
                </tr>
                <tr>
                    <td>Email id</td>
                    <td><input type="mailid" name="emailid" defaultValue={userdata.emailid} onInput={inphandler}/></td>
                </tr>
                <tr>
                    <td><input type="submit" name="subbtn" value="update" /></td>
                </tr>
            </tbody>
        </table>
        </form>
        </>
    )
}

export default Edituser