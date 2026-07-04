import React, { useState } from 'react'
import { api } from "../../services/api"
import {useNavigate} from "react-router-dom"

import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate()
  const {setAuthUser} = useAuth()

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setformData] = useState(
    {

      email: "",
      password: ""
    }
    
  )
  const handleChange = (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setIsLoading(true)
        try {
          const res = await api.post("/auth/login", formData)
    
          setAuthUser(res.data.data)
    
          navigate("/dashboard")
        } catch (error) {
          console.log(error.response?.data);
          
        }
        finally{
          setIsLoading(false)
        }

    }
  return (
    <form onSubmit={handleSubmit}>

      <label htmlFor="email">Email</label>
      <input type="email" id='email' 
      name='email'
      value={formData.email}  onChange={handleChange} required
      /> <br />

       <label htmlFor="password">Password</label>
      <input type="password" id='password' name='password'
      value={formData.password} onChange={handleChange} required
      /> <br />

       <button type='submit' disabled={isLoading}  > {isLoading ? "Logging in..." : "Login"} </button>

    </form>
  )
}

export default Login