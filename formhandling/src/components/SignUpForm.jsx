import React ,{useState} from "react";

export default function SignupForm()
{
    let [obj,setState] = useState({name:"",email:"",password:"",confirmPassword:""});
    //handle Error
    let [errors,setErrors] = useState({});
    // see the data in UI
    let [submitData,setSubmitData] = useState(null);
    // Logic for handleChange
    const handleChange = (event)=>{
        let {name,value} = event.target;
       setState((obj)=>({...obj,[name]:value}))
    }
    const handleSubmit = (event)=>{
        event.preventDefault();
        let {name,email,password,confirmPassword} = obj;
        let newError = {};
        //condition for checking Error
        if(!name) newError.name = "Name is required";
        if(!email) newError.email = "Email is required";
        else if(!email.includes("@")) newError.email = "Email is incorrect";
        if(!password) newError.password = "Password is Required";
        if(!confirmPassword) newError.confirmPassword = "Password is Required";
        else if(password !== confirmPassword) newError.confirmPassword = "Password is incorrect";

        if(Object.keys(newError).length>0){
            setErrors(newError);
            return;
        }
        setErrors({});
        setSubmitData(obj);
        setState({name:"",email:"",password:"",confirmPassword:""});
    }
    return(
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">UserName:</label>
                <input type="text" name="name" placeholder="User Name" value={obj.name} onChange={handleChange} id="name"/><br/>
                {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
                <label htmlFor="email">Email:</label>
                <input type="email" name="email" placeholder="Email" value={obj.email} onChange={handleChange} id="email"/><br/>
                {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
                <label htmlFor="pass">Password:</label>
                <input type="password" name="password" placeholder="Password" value={obj.password} onChange={handleChange} id="pass"/><br/>
                {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
                <label htmlFor="conpass">Confirm Password:</label>
                <input type="password" name="confirmPassword" placeholder="Confirm Password" value={obj.confirmPassword} onChange={handleChange} id="conpass"/><br/>
                {errors.confirmPassword && <p style={{color:"red"}}>{errors.confirmPassword}</p>}
                <button type="submit">Sign Up</button>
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
    )
}