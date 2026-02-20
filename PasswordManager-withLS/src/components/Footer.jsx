import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 flex items-center justify-center flex-col text-white  w-full'>
        <div>
            <div className="logo font-bold text-2xl items-center">
        <span className="text-green-700">&lt;</span>
        Password
        <span className="text-green-700">Manager/&gt;</span>
      </div> 
        </div>
    <div className='flex items-center justify-center'>Created with <img src="icons/heart.png" alt="" className='w-7 mx-2'/> by lllAmanSinghlll</div>
    </div>
  )
}

export default Footer