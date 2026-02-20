import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <>
    <nav className='bg-zinc-900 rounded-4xl flex m-5 justify-between px-6 items-center  h-18 '>
        <Link href={"/"}>
        <div className='font-bold text-xl '>
            Shortify
        </div>
        </Link>
        <ul className='flex gap-4 justify-center items-center'>
            <Link href="/"><li className='transition-all px-4 ease-in p-3 rounded-4xl hover:bg-zinc-700 text-lg hover:cursor-pointer'>Home</li></Link >
            
            <Link href="/about"><li className='transition-all px-4 ease-in p-3 rounded-4xl hover:bg-zinc-700 text-lg hover:cursor-pointer'>About</li></Link>
            <Link href="/contact"><li className='transition-all px-4 ease-in p-3 rounded-4xl hover:bg-zinc-700 text-lg hover:cursor-pointer'>Contact</li></Link>
            <Link href="/shorten"><button>
                <li className='transition-all px-4 ease-in p-3 rounded-4xl hover:bg-zinc-700 text-lg hover:cursor-pointer text-green-400 font-semibold'>Try Now</li></button></Link>
            <Link href="/github"><li className='transition-all px-4 ease-in p-3 rounded-4xl hover:bg-zinc-700 text-lg hover:cursor-pointer'>Github</li></Link>
        </ul>

    </nav>
    </>
  )
}

export default Navbar