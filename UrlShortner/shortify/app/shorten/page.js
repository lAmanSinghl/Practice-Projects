"use client"

import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
const page = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState('')
    const [generated, setgenerated] = useState("")
    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) =>{ console.log(result)
          
              seturl("")
              setshorturl("")
              setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
            })
            .catch((error) => console.error(error));

    }
    return (
        <div className='flex flex-col items-center'>

        <div className='w-lg bg-zinc-900 rounded-4xl my-16 p-5 flex flex-col gap-4 '>
            <h1 className='w-full text-center font-bold text-2xl'>Generate your short URl</h1>
            <div className='flex flex-col justify-center items-center gap-2'>
                <input type="text" placeholder='Enter your URL' className=' focus:outline-none p-4 rounded-t-4xl text-center w-full font-semibold bg-zinc-700 ' value={url} onChange={e => { seturl(e.target.value) }} />
                <input className=' focus:outline-none pt-4 p-4 rounded-b-4xl mb-2 text-center w-full font-semibold bg-zinc-700 ' type="text" placeholder='Enter your preferred short URL text' value={shorturl} onChange={e => { setshorturl(e.target.value) }} />
                <button className='ttransition-all ease-in p-3 rounded-4xl hover:bg-green-600 text-lg hover:cursor-pointer text-white font-semibold bg-green-500 ' onClick={generate}>Generate</button>
            </div>
        </div>
        
        <div>
            {generated && <>
            <div className='w-[472.997px] mx-auto bg-zinc-900 rounded-4xl my-16 p-5 flex flex-col gap-4 '>
         <span className='w-full text-center font-bold text-2xl'>Your Shortend URL</span>
         <div className='w-full text-center underline p-4 font-semibold'>
           <Link target="_blank" href={generated}>{generated}</Link>
         </div>
        </div></>}
        </div>
        </div>
    )
}

export default page