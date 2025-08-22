import { useContext } from "react"
import {createContext, useState } from "react"

const UserNameContext = createContext()

function Hook4()
{
    const [name,SetName] = useState("sachin")
    return(
        <>
        <UserNameContext.Provider value={name} >
        <h1> Hook Demo 4</h1>
        <CompA />
        </UserNameContext.Provider>
        </>
    )

}

function CompA()
{
    return(
        <>
        <h4> Comp A</h4>
        <CompB />
        </>
    )
}

function CompB()
{
   const { name,SetName}= useContext(UserNameContext);

    return(
        <>
        <h4> Comp B</h4>
        Name:{name }
        <button onClick={()=> SetName('rahul')}>change name</button>
        
        </>
    )
}







export default Hook4