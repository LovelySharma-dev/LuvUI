import React, { useState } from 'react'
import { api } from "../../services/api"
import {useNavigate} from "react-router-dom"

import { useAuth } from "../../context/AuthContext";

const Signup = () => {
  const navigate = useNavigate()

  const {setAuthUser} = useAuth()
  const [formData, setformData] = useState({
    fullName: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post("/auth/signup", formData)

      setAuthUser(res.data.data)

      navigate("/dashboard")
    } catch (error) {
      console.log(error.response?.data);
      
    }
  }
  return (
    
    <form onSubmit={handleSubmit}>
      <label htmlFor="fname">Full Name</label>
      <input type="text" id='fname' name="fullName" value={formData.fullName}
      onChange={handleChange} required
      /> <br />

      <label htmlFor="email">Email</label>
      <input type="email" id='email' 
      name='email'
      value={formData.email}  onChange={handleChange} required
      /> <br />

      <label htmlFor="password">Password</label>
      <input type="password" id='password' name='password'
      value={formData.password} onChange={handleChange} required
      /> <br />

      <button type='submit'> Create Account </button>

    </form>
  )
}

export default Signup