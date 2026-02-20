import Dashboard from '@/components/Dashboard'
import React from 'react'
import { useSession } from 'next-auth/react'

const page = () => {
    
  return (
    <Dashboard/>
  )
}

export default page
export const metadata={
    title:"Your-Dashboard"
}