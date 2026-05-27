import React,{useState} from "react";

import {useNavigate}
from "react-router-dom";

import "./LoginForm.css";

function LoginForm(){

const navigate=useNavigate();

const [formData,setFormData]=useState({
email:"",
password:""
});

const [errors,setErrors]=useState({});

const handleChange=(e)=>{

setFormData({
...formData,
[e.target.name]:
e.target.value
});

setErrors({
...errors,
[e.target.name]:""
});

};

const validate=()=>{

let newErrors={};

if(!formData.email){

newErrors.email=
"Email required";

}
else if(
!/\S+@\S+\.\S+/
.test(formData.email)
){

newErrors.email=
"Invalid email";

}

if(!formData.password){

newErrors.password=
"Password required";

}
else if(
formData.password.length<6
){

newErrors.password=
"Minimum 6 characters";

}

return newErrors;

};

const handleSubmit=(e)=>{

e.preventDefault();

const validationErrors=
validate();

if(
Object.keys(
validationErrors
).length>0
){

setErrors(
validationErrors
);

}
else{

navigate("/home");

}

};

return(

<div className="container">

<form
onSubmit={handleSubmit}
className="form"
>

<h2>Login</h2>

<input
type="text"
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
/>

{errors.email&&
<p className="error">
{errors.email}
</p>}

<input
type="password"
name="password"
placeholder="Password"
value={formData.password}
onChange={handleChange}
/>

{errors.password&&
<p className="error">
{errors.password}
</p>}

<button type="submit">
Login
</button>

</form>

</div>

);

}

export default LoginForm;