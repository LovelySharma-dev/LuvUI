import React from 'react'
import { useAuth } from '../../context/AuthContext'
import Button from '../components/ui/Button';
import { useNavigate } from 'react-router';
import { api } from '../../services/api';

const Dashboard = () => {
  const {authUser, isCheckingAuth, setAuthUser} = useAuth()

  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout")
      setAuthUser(null)
      navigate("/login")
    } catch (error) {
      console.log(error.response?.data);
      
    }
  }

  if(isCheckingAuth) return <h1>Loading..</h1>
  
  return (
   <div>
    <h1>
      Dashboard
    </h1>

    <p>Welcome, {authUser?.fullName} </p>
    <p>Credits: {authUser?.credits} </p>

    <button onClick={handleLogout}>
      Logout
    </button>
   </div>

    
  
  )
}

export default Dashboard