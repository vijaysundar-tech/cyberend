import React,{useState} from "react";

export default function RegexForm()
{
    let [formData,setFormDate] = useState({name:"",email:"",password:""});
    let [message,setMessage] = useState("");
    let [submitData,setSubmitData] = useState(null);

    const handleChange=(event)=>{
        let {name,value} = event.target;
        setFormDate((prev)=>({
                ...prev,
                [name]:value
        }));
    }

    // regex Pattern
    // regex.js (or just define them in your component)
    const validName = new RegExp("^[a-zA-Z]+([ \\-'][a-zA-Z]+)*$");
    const validEmail = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");
    // Requires 8+ chars, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const validPassword = new RegExp("^(?=.?[A-Z])(?=.?[a-z])(?=.?[0-9])(?=.?[#?!@$%^&*-]).{8,}$");

    const handleSubmit =(event)=>{
        event.preventDefault();
        let {name,email,password} = formData;
        if(!validName.test(name)){
            setMessage("Invalid UserName");
        }
        else if(!validEmail.test(email)){
            setMessage("Email is invalid");
        }
        else if(!validPassword.test(password)){
            setMessage("Invalid Password");
        }
        else{
            setMessage("Sign Up Successfull");
            setSubmitData(formData);
        }
        setFormDate({name:"",email:"",password:""});
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">UserName:</label>
                <input type="text" name="name" placeholder="User Name" value={formData.name} onChange={handleChange} id="name"/><br/>
                <label htmlFor="email">Email:</label>
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} id="email"/><br/>
                <label htmlFor="pass">Password:</label>
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} id="pass"/><br/>
                <button type="submit">Sign Up</button>
                {message && <p style={{color:"red"}}>{message}</p>}
            </form>
            {/* Show Form Data */}
            {submitData && (
                <div>
                    <h3>UserName: {submitData.name}</h3>
                    <h3>email: {submitData.email}</h3>
                    <h3>password: {submitData.password}</h3>
                </div>
            )}
        </>
    );
}

// Life Cycle in React
// Step 1 Mount --> creating the component first time
// Step 2 Update --> When the Component's props
// Step 3 Unmount --> When Component is removed from DOM

// Life Cycle Methods
// Used to Fetch data from an Api when the component loads