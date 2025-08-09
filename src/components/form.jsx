import React, { useState } from "react";

export const Form = () => {
  const [formData,setFormData] = useState({
    email:'',
    password:"",
  }) 
  const [errors,setErrors] = useState({});
  const handleChange = (e) => {
    const [name,value] = e.target;
    setFormData({
      ...formData , [name] : value
    })
  }
  const handleSubmit= (e) => {
    e.prevenDefault()
    const validationErrors = {}
    if(!formData.email.trim()) {
      validationErrors.email = "Email is Required"
    }
    else if(!/\S+@\S+\.\S+/.test(formData.email)) {
      validationErrors.email = "Email is not valid";
    }
    if(!formData.password.trim()) {
      validationErrors.password = "Password is Required"
    }
    else if(formData.password.length < 8) {
      validationErrors.email = "Password must be atleast 8 characters";
    }
    setErrors(validationErrors)
    if(Object.keys(validationErrors).length === 0) {
      alert("Form Submitted")
    }
  }
  return (
     
    <div onSubmit={handleSubmit} className="flex justify-center flex-col bg-slate-300 p-10 m-10 gap-3 dark:bg-slate-700">
      <input
        className="bg-transparent border-b-2 outline-none border-slate-50 placeholder:text-white"
        type="email"
        placeholder="Email"
        onChange={handleChange}
      />
      {errors.email && <span>{errors.email}</span>};
      <input className="bg-transparent border-b-2 outline-none border-slate-50 placeholder:text-white" type="password" placeholder="Password" onChange={handleChange} />
      {errors.password && <span>{errors.password}</span>};
      <button className="bg-slate-700 dark:bg-slate-400 dark:text-slate-800 text-white rounded-md p-2" type="submit" >Submit</button>
    </div>
  
  )
};
