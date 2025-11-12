import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  let [name,setName] = useState("");
  let [pass,setPass] = useState("");
  let navigate = useNavigate();
  function handleSubmit(e){
    e.preventDefault();
    if(name==="" || pass === ""){
        alert("Enter the Fields");
    }
    navigate('/home');
    setName("");
    setPass("");
  }
  return (
      <div>
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} placeholder='UserName' onChange={e=>setName(e.target.value)}/><br/>
            <input type="password" value={pass} placeholder='Password' onChange={e=>setPass(e.target.value)}/><br/>
            <button type="submit">Login</button>
        </form>
    </div>
  )
}