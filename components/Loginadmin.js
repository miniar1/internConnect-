'use client';
import React from "react"
const Loginadmin = () => {
    const handleSubmit = async (e) => {
  e.preventDefault();
  const form = new FormData();
  form.append("adminemail", formData.admine);
  form.append("password", formData.description);}
return(
<form onSubmit={handleSubmit}>
  
                
                  <label htmlFor="user email">admin email</label>
                  <input type="text" id="adminemail" name="adminemail" value={formData.nomVoyage} onChange={handleChange} className="form-control" placeholder="your email please .." />

                  <label htmlFor="idDestination">Password</label>
                  <textarea className="form-control" id="description" name="description" value={formData.description} onChange={handleChange}></textarea>
    
</form>
);
};
export default Loginadmin