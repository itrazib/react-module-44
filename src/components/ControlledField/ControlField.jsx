import React, { useState } from "react";

const ControlField = () => {
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const handleOnSubmit = (e) =>{
        e.preventDefault()
          console.log(e.target.name.value)
            if(password.length < 6){
            setError("Password must be 6 character or longer")
          }
          else{
            setError('')
          }
    }
    const handlePasswordOnChange = (e) =>{
          console.log(e.target.value)
          setPassword(e.target.value)

        //   if(password.length < 6){
        //     setError("Password must be 6 character or longer")
        //   }
        //   else{
        //     setError('')
        //   }
    }
  return (
    <div>
      <form onSubmit={handleOnSubmit}>
        <input type="text" name="name" /> <br />
        <input type="password" onChange={handlePasswordOnChange} defaultValue={password} name="password" id="" /> <br />
        <input type="submit" value="Submit" />
      </form>
      <p style={{color: 'red'}}><small>{error}</small></p>
    </div>
  );
};

export default ControlField;
