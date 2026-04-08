import React,{useState} from "react";
import axios from "axios";

function AddStudent(){

const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[course,setCourse]=useState("");

const handleSubmit=(e)=>{

e.preventDefault();

axios.post(
"http://localhost:8080/students",

{
name:name,
email:email,
course:course
}

).then(()=>{

alert("Student Added");

setName("");
setEmail("");
setCourse("");

});

};

return(

<div>

<h2>Add Student</h2>

<form onSubmit={handleSubmit}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<br/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br/>

<input
placeholder="Course"
value={course}
onChange={(e)=>setCourse(e.target.value)}
/>

<br/>

<button type="submit">

Add Student

</button>

</form>

</div>

);

}

export default AddStudent;