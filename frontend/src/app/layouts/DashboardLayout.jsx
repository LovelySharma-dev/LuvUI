import React from 'react'
import { Outlet } from 'react-router-dom'

const DashboardLayout = () => {
  return (
    <>
    <h1>Sidebar</h1>

    <Outlet/>

    <h1>Header</h1>
    </>
  )
}

export default DashboardLayout