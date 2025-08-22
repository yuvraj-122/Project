import { useContext, useEffect, useState } from "react"
import axios from "axios";
import { Link } from "react-router-dom";
import { userContext } from "../context/globalContext[1]";


function View()


{
    const [count, setcount] = useState(0) 
    const [userdata, setuserdata ] = useState([])
    const {token,header} = useContext(userContext)
    const imgCss = {width:"30px", height:"30px" , borderRadius :"50px"}



    async function fetchalldata()

  {
      const res = await  axios.get("http://localhost:8020/admin/showusers",header)
    //   console.log(res);
    setuserdata(res.data.userdata);
      
  }


    useEffect(()=>
    {
        fetchalldata()
    },[])

    async function deleteuser(uid)
    {
        if (confirm("sure, you want to delete...."))
        {
       const res =  await axios.delete(`http://localhost:8020/admin/deleteuser/${uid}`,header) 
       
       if(res.data.success)
       {
        alert(res.data.msg)
        fetchalldata()
       }
       }
        
    }
    // useEffect(()=> {
    //     console.log("hi from this side");
        
    // },[])
 return(
    
    <>
        <h1>login components</h1>   
        {userdata.length > 0 && (
            <table className="table table-bordered  table-striped w-75 mx-auto mt-4 text-centre">
                <thead>
                    <tr>
                        <th>profilePic</th>
                        <th>user name</th>
                        <th>email id</th>
                        <th>password</th>
                        <th>user role</th>
                        <th>active</th>
                        <th>Edit</th>
                        <th>Delete</th>

                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user)=>(

                        <tr>
                            <td><img src={user.profilepic ? `http://localhost:8020/${user.profilepic}`:`/images/im1.png`} style={imgCss} /></td>
                            <td>{user.username}</td>
                            <td>{user.emailid}</td>
                            <td>{user.password}</td>
                            <td>{user.hasrole}</td>
                            <td className={user.isActive ?'text-success':'text-danger'}> {user.isActive ? 'Active':'Inactive'}</td>
                            <td><Link to={`/dash/edituser/${user._id}`} className="btn btn-sm btn-outline-primary">Edit</Link></td>

                            <td>
                                <button onClick={()=>deleteuser(user._id)} className="btn btn-sm btn-outline-danger">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
        {/* <h4>{count}</h4>
        <button onClick={()=>setcount(count+1)}>Button</button> */}
    </>
 )
}
export default View