import { useRef } from "react"

function Hook3()
{
    const inpRef = useRef(null)
    function btnClick()
    {
        console.log(inpRef.current);
        console.log(inpRef.current.name);
        console.log(inpRef.current.value);
        inpRef.current.style.border='2px solid blue'
        
    }

    return(
        <>
        <h1>Hook demo 3</h1>
        <input type="text" name="unm" ref={inpRef} />
        <button onClick={btnClick}>Button</button>
        
        
        </>
    )
}
export default Hook3