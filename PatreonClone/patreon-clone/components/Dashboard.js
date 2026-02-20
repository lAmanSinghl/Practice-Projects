"use client"
import React, { useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Input from '@/components/Input'
import { fetchuser, updateProfile } from '@/actions/useractions'
import { ToastContainer, Bounce, toast } from 'react-toastify'
const Dashboard = () => {
    const { data: session, status, update } = useSession();
    const router = useRouter()
    const [form, setform] = useState({})

    useEffect(() => {
        if (status === "authenticated") {
            getData()
        }
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);
    const getData = async () => {
        let u = await fetchuser(session.user.name)
        setform(u)
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    const handleSubmit = async (e) => {

        let a = await updateProfile(e, session.user.name)
        toast.success('Profile Updated', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        update()

    }

    if (status === "loading") return null;
    if (status === "authenticated") return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
            <ToastContainer />
            <div className=" h-[86.9vh] justify-center flex items-center">
                <div className=' group flex flex-col  relative  rounded-xl bg-linear-to-br from-white to-white shadow-xl m-2 w-[80vw]  max-w-[927.8px] items-center justify-center'>
                    <div className='text-center  font-semibold text-3xl text-black py-2'><h2
                        className="
          relative inline-block text-2xl font-bold
          transition-all duration-300 ease-out
    
          group-hover:scale-110 
          group-hover:-translate-y-1
          group-hover:text-purple-600
          group-hover:drop-shadow-[0_0_10px_rgba(147,51,234,0.6)]
    
          after:content-['']
          after:absolute after:left-0 after:-bottom-2
          after:w-full after:h-0.5
          after:bg-linear-to-r after:from-transparent after:via-purple-600 after:to-transparent
          after:scale-x-0
          after:transition-transform after:duration-300
          after:origin-center
    
          group-hover:after:scale-x-100
        "
                    >
                        Enter Your Details
                    </h2>

                    </div>
                    <div className="flex flex-col   font-semibold text-xl text-black pt-4 p-8  gap-2 w-full items-center ">
                        <form className='flex flex-col gap-2 w-full items-center' action={handleSubmit}>
                            <div className='flex flex-col gap-2 w-[50%]'>

                                <div className='flex justify-center items-center gap-5'>
                                    <div className='w-1/2 '>Name</div>
                                    <Input
                                        type="text"
                                        name="name"
                                        id="name"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.name || ""}
                                    />
                                </div>
                                <div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Email</div>
                                    <Input
                                        type="email"
                                        name="email"
                                        id="email"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.email || ""}
                                    />
                                </div><div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Username</div>
                                    <Input
                                        type="text"
                                        name="username"
                                        id="username"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.username || ""}
                                    />
                                </div><div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Profile Picture</div>
                                    <Input
                                        type="text"
                                        name="profile"
                                        id="profile"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.profile || ""}
                                    />
                                </div><div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Cover Picture</div>
                                    <Input
                                        type="text"
                                        name="cover"
                                        id="cover"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.cover || ""}
                                    />
                                </div><div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Razorpay-ID</div>
                                    <Input
                                        type="text"
                                        name="razorpayId"
                                        id="razorpayId"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.razorpayId || ""}
                                    />
                                </div><div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Razorpay-Secret</div>
                                    <Input
                                        type="text"
                                        name="razorpaySecret"
                                        id="razorpaySecret"
                                        placeholder="Type here"
                                        onChange={handleChange}
                                        value={form.razorpaySecret || ""}
                                    />
                                </div>

                            </div>

                            <div className='w-full flex justify-center items-center'>

                                <button className='appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black w-[50%] items-center' type='submit'>
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div></>
    )
}

export default Dashboard