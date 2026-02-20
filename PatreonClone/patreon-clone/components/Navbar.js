"use client"
import React from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import Link from 'next/link'
import Dropdown from './dropdown'
const Navbar = () => {
  const { data: session } = useSession()
  return (
    <nav className="text-[#0f172a] flex justify-between px-8 text-2xl h-15 items-center 
bg-[#b9b7b78c] backdrop-blur-md shadow-xl py-9 sticky top-0 z-999">
      <Link href={"/"}>
        <div className="logo flex  font-bold items-center relative pl-5">
            <img src="logo.svg" alt="" className='w-11 absolute left-[-20] top-[-8]' />
            <span>Fundify</span>
        </div>
        </Link>
        <ul className='flex justify-between items-center gap-2'>
            {/* <li className=" transition-all duration-200 
 hover:-translate-y-0.5 hover:drop-shadow-[0_2px_10px_rgba(249,115,22,0.6)] cursor-pointer">Home</li>
            <li  className=" transition-all duration-200 
 hover:-translate-y-0.5 hover:drop-shadow-[0_2px_10px_rgba(249,115,22,0.6)] cursor-pointer">About</li>
            <li className=" transition-all duration-200 
 hover:-translate-y-0.5 hover:drop-shadow-[0_2px_10px_rgba(249,115,22,0.6)] cursor-pointer">Projects</li> */}
           {session&&<li><Dropdown/></li>}
            
            
            {session&&<li className='flex' ><button  onClick={()=>{signOut()}} className='button-89  cursor-pointer font-semibold w-full '>Logout</button><div className="h-[58.37px]" ></div></li>}
           
          
            {!session&&<li ><Link href={"/login"}><button className='button-89  cursor-pointer hover:text-[#f97316] font-semibold' >LogIn</button></Link></li>}
        </ul>

    </nav>
  )
}

export default Navbar