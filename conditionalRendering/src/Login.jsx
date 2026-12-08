import React from 'react'
import { useState } from 'react'

// const Login = () => {
//     let [login,setlogin]=useState(false);
//   return (
//     <div>
//        <button onClick={()=>setlogin(!login)}>
//         {Login?"Logout":"Login"}</button>

    

//       {login &&<h1>Welcome user</h1>}

//       {login===false&&<h1>Login please</h1>}

//       <h1>{login?"Welcome user":"login agin"}</h1>

//     </div>
//   )
// }

// export default Login


const Login = () => {

  let [login,setlogin]= useState(false);

  if(login){
    
    return(
    <>
    <button onClick={()=>setlogin(false)}>logout</button>
    <h1>Welcome user</h1>
    </>); 
  }
  else{
    return (
    <>
    <button onClick={()=>setlogin(true)}>login</button>
    <h1>Login again</h1>
    </>
    );
  }
}

export default Login
