import React, { useState } from 'react'
import { api } from "../../services/api"
import {useNavigate} from "react-router-dom"
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from "../../context/AuthContext";

const Signup = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false);

  const {setAuthUser} = useAuth()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setIsLoading(true)
      const res = await api.post("/auth/signup", formData)

      setAuthUser(res.data.data)

      navigate("/dashboard")
    } catch (error) {
      console.log(error.response?.data);
      
    }finally{
      setIsLoading(false)
    }
  }
  return (
    
    <form onSubmit={handleSubmit}>
      
      <Input label="FullName" type="text" id='fname' name="fullName" value={formData.fullName} placeholder="Enter your Full Name"
      onChange={handleChange} required
      /> <br />

      
      <Input label="Email" type="email" id='email' 
      name='email' placeholder="Enter your email"
      value={formData.email}  onChange={handleChange} required
      /> <br />

     
      <Input label="Password" type="password" id='password' name='password' placeholder="Enter your Password"
      value={formData.password} onChange={handleChange} required
      /> <br />

      <Button  type="submit" loading={isLoading}> Create Account </Button>

    </form>
  )
}

export default Signup