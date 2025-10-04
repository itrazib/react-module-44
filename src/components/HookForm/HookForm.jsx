import React from "react";
import useInputField from "../../Hooks/useInputField";

const HookForm = () => {
    const [name, nameOnChange] = useInputField('')
    const [email, emailOnChange] = useInputField('')
    const [password, passwordOnChange]  = useInputField('')
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log("submit",name,email,password)
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={nameOnChange}  defaultValue={name} placeholder="your name" /> <br />
        <input type="email" onChange={emailOnChange} defaultValue={email}  placeholder="email"/> <br />
        <input type="password" onChange={passwordOnChange} defaultValue={password} name="password" id="" /> <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default HookForm;
