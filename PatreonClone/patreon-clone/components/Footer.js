import React from 'react'

const Footer = () => {
  const current= new Date().getFullYear()
  return (
   <footer className=' text-[#0f172a] flex justify-center px-8 text-xl h-10 items-center bg-[#b9b7b78c] shadow-[0_-4px_30px_rgba(0,0,0,0.3)]'>
    <span className="logo flex  font-bold items-center relative pr-3">
                Copyright &copy; {current}
            </span>
     <div className="logo flex  font-bold items-center relative pl-5">
            <img src="logo.svg" alt="" className='w-9 absolute left-[-13] top-[-6]' />
            <span>Fundify-All rights reserved!</span>
        </div>
   </footer>
  )
}

export default Footer