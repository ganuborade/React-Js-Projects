
import { useRef } from 'react';

const Login = () => {
    let emailRef=useRef();

    let passRef=useRef();
   
    let handlesubmit=(e)=>
    {
        e.preventDefault();
        console.log(emailRef)
        console.log(passRef)
    }
  return (
    <form onSubmit={handlesubmit}>
      <label htmlFor=''>Email</label>
      <input type='text' name="email" ref={emailRef}/>
      <br />
      <br />
      <label htmlFor=''>Password</label>        
      <input type='text' name="pass" ref={passRef}></input>

      <br />
      <button>submit</button>
    </form>
  );
};

export default Login;
