import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Button from '../components/ui/Button';
import { useNavigate } from 'react-router';
import { api } from '../../services/api';
import Card from '../components/ui/Card';
import PageContainer from '../components/layout/PageContainer';

const Dashboard = () => {
  const {authUser, isCheckingAuth, setAuthUser} = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigate = useNavigate()

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await api.post("/auth/logout")
      setAuthUser(null)
      navigate("/login")
    } catch (error) {
      console.log(error.response?.data);
      
    }finally{
      setIsLoggingOut(false)
    }
  }

  if(isCheckingAuth) return <h1>Loading..</h1>
  
  return (
  <PageContainer className="py-8 space-y-8">
  <div>
    <h1 className="text-3xl font-bold">
      Welcome, {authUser?.fullName}
    </h1>

    <p className="text-[var(--muted-foreground)]">
      Ready to build something beautiful?
    </p>
  </div>

  <Card
    title="Credits"
    subtitle="Remaining AI credits"
  >
    <h2 className="text-4xl font-bold">
      {authUser?.credits}
    </h2>
  </Card>

  <Button
  loading={isLoggingOut}
    variant="destructive"
    onClick={handleLogout}
  >
    Logout
  </Button>
</PageContainer>
    
  
  )
}

export default Dashboard