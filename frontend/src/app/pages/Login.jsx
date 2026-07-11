import React, { useState } from 'react'
import { api } from "../../services/api"
import {useNavigate} from "react-router-dom"
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate()
  const {setAuthUser} = useAuth()

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState(
    {

      email: "",
      password: ""
    }
    
  )
  const handleChange = (e) => {
    setFormData({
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

      
      <Input label="Email" type="email" id='email' 
      name='email' placeholder="Enter your email"
      value={formData.email}  onChange={handleChange} required
      /> <br />

      
      <Input label="Password" type="password" id='password' name='password'
      value={formData.password} onChange={handleChange} required placeholder="Enter your password"
      /> <br />

       <Button type='submit' disabled={isLoading}  > {isLoading ? "Logging in..." : "Login"} </Button>

    </form>
  )
}

export default Login