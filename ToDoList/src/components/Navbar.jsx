import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-blue-900
     text-white py-2'>
        <div className="logo mx-9">
            <span className="font-bold">
                iTask
            </span>
        </div>
        <ul className='flex gap-8 mx-9'>
            <li>Home</li>
            <li>Your Task</li>
        </ul>
    
    </nav>
  )
}

export default Navbar