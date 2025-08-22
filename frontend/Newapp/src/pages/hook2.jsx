import axios from "axios";
import { useState } from "react";
function Hook2 ()
{

    const [ formdata, setformdata] = useState({})
    const [msg, setmsg] = useState(null)

function inputdata(e)
{
    setformdata({...formdata, [e.target.name] : e.target.value})
    
    // console.log(e);
    // console.log(e.target);
    // console.log(e.target.name);
    // console.log(e.target.value);
    
}


async function formhandler(event)
    {
        event.preventDefault()
          const res =await axios.post("http://localhost:8020/admin/adduser",formdata)
            setmsg(res.data.msg)          

    }
return(

<>
<h1>Hook 2</h1>
<div align = 'center'>
    <form method="post" onSubmit={formhandler}>
    username : <input type="text" name="unm" onInput={inputdata} /> <br />
    password : <input type="password" name="pwd" onInput={inputdata} /> <br />
    Email : <input type="email" name="mailid" onInput={inputdata} /> <br />
     <input type="submit" name="subBtn" /> <br />

    </form>

    {msg && ( <p className="alert alert-success w-50 mx-auto"> {msg} </p>)}






</div>
</>

)

}
export default Hook2