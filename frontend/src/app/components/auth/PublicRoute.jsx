import React from 'react'
import { useAuth } from '../../../context/AuthContext'
import { Navigate } from "react-router-dom";
import Loader from '../ui/Loader';
const PublicRoute = ({children}) => {
    const {authUser, isCheckingAuth }= useAuth()

    if(isCheckingAuth){
        return <Loader
      fullScreen
      title="Checking authentication..."
    />
    }

    if(authUser){
        return <Navigate to="/dashboard" replace />
    }
  return children
}

export default PublicRoute