import {useState,useContext} from "react";

import api from "../services/api";

import {AuthContext} from "../context/AuthContext";

function Login(){

const{

login

}=useContext(AuthContext);

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const submit=async(e)=>{

e.preventDefault();

const res=await api.post(

"/auth/login",

{

email,

password

}

);

login(

res.data.token,

res.data.user

);

alert("Login Success");

};

return(

<div>

<h1>Login</h1>

<form onSubmit={submit}>

<input

placeholder="Email"

onChange={e=>setEmail(e.target.value)}

/>

<input

type="password"

placeholder="Password"

onChange={e=>setPassword(e.target.value)}

/>

<button>

Login

</button>

</form>

</div>

);

}

export default Login;