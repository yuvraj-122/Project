import { useState } from "react";

function Hook1() {
    console.log("component rendered..");
    let [count, setCount] = useState(0)
    
    return(
        <>
        <h1>hook demo</h1>
        <div align = 'center'>
            count : {count} <br />
            <button onClick={() => setCount(count+1)}>Button</button>

        </div>
        
        </>
    )
}
export default Hook1