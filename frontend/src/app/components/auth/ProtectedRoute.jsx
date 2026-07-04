import React from 'react'
import { useAuth } from '../../../context/AuthContext'
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({children}) => {
    const {authUser, isCheckingAuth }= useAuth()

    if(isCheckingAuth){
        return <h1>Loading...</h1>
    }

    if(!authUser){
        return <Navigate to="/login" replace />
    }
  return children
}

export default ProtectedRoute