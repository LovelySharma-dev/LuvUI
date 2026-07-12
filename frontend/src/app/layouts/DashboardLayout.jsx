import React, {useState} from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  return (
    
    <div className="flex min-h-screen bg-[var(--background)]">
      <Sidebar isOpen={isSidebarOpen}/>

      <div className="flex flex-1 flex-col">
        <Header isSidebarOpen={isSidebarOpen}
          toggleSidebar={() =>
            setIsSidebarOpen((prev) => !prev)
          } />
        <main className='flex-1 p-8'>
          <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout