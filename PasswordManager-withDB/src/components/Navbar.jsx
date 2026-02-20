import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white '>
      <div className="md:container md:px-40 py-8 mx-auto flex justify-between   h-5  items-center">

      <div className="logo font-bold text-xl sm:text-2xl items-center">
        
        <span className="text-green-700">&lt;</span>
        Password
        <span className="text-green-700">Manager/&gt;</span>
      </div>
      {/* <ul className='flex justify-around items-center gap-4'>
        <li><a className="hover:font-bold  "href="#">Home</a></li>
        <li><a className="hover:font-bold"href="#">About</a></li>
        <li><a className="hover:font-bold"href="#">Contact</a></li>
      </ul> */}
      <button className='text-white bg-green-00 my-5 mx-2 rounded-full flex justify-between items-center '>
        <img src="/icons/github.svg" className='invert w-10 p-1' alt="github logo" />
        <span className='font-bold px-2'>GitHub</span>
      </button>
      </div>
    </nav>
  )
}

export default Navbar