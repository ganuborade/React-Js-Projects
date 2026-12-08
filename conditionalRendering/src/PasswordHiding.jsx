import React from 'react'
import { useState } from 'react'

const PasswordHiding = () => {
    let [hide,setHide] = useState(false);
  return (
    <div>
      <label htmlFor="">Password</label>
      <input type={hide?"text":"Password"}/>
      <button onClick={()=>setHide(!hide)}>
        {hide?"Hide":"unhide"}
        </button>
    </div>
  );
}

export default PasswordHiding
