import { useState } from "react";

const  Hooks=()=>
{
   

    const [count,setCount]=useState(0);
    const handleButtonClick = ()=>
    {
        setCount(()=> count+1);
    }

    return(
        <>
        {count}
        <button onClick={handleButtonClick}>Increment</button>
         <button onClick={()=>setCount(count-1)}>Decrease</button>
        <h1>Hello</h1>
        </>
    )
};

export default Hooks