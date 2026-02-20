"use client"
import React from 'react'
import Script from 'next/script'
import Example from '@/components/Swipecards'
import Input from '@/components/Input'
import { initiate } from '@/actions/useractions'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { fetchuser, fetchpayments } from "@/actions/useractions"
import { useEffect } from 'react'

const PaymentPage = ({ username }) => {
    const [paymentform, setpaymentform] = useState({})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setpayments] = useState({})
    const { data: session } = useSession()

    useEffect(() => {
        getData()
    }, [])

    // const { data: session, status } = useSession();
    const handlechange = (e) => {
        setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }
    const getData = async () => {
        let u = await fetchuser(username)
        console.log(username)
        setcurrentUser(u)
        let dbpayments = await fetchpayments(username)
        setpayments(dbpayments)
        console.log(u.name)
        console.log(dbpayments)

    }
    const pay = async (amount) => {
        let u = await fetchuser(username)
        console.log(username)
        setcurrentUser(u)
        let a = await initiate(amount, username, paymentform, session.user.name, u.name)
        console.log("initiate response:", a);
        let orderId = a.id
        var options = {
            "key": currentUser.razorpayId, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits.
            "currency": "INR",
            "name": "Fundify", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }
        var rzp1 = new Razorpay(options);
        rzp1.open();


    }
    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            <div className="cover w-full  relative ease-out  transition-all hover:shadow-[0_5px_10px_black]
 ">
                <img src={currentUser.cover} alt="" className='w-full h-97' />
                <div className="absolute -bottom-15 right-[calc(50%-70px)] rounded-lg border border-amber-50 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-110 hover:shadow-[0_20px_40px_black] hover:drop-shadow-[0_0_6px_black]">
                    <img src={currentUser.profile} alt="" className="w-35 h-35 rounded-lg transition-transform duration-300 hover:rotate-1" />
                </div>
            </div>

            <div className="info flex flex-col justify-center items-center mt-18  text-[#0f172a]">
                <div className=" font-semibold text-4xl text-black">
                    {username}
                </div>
                <div className=' font-semibold'>
                    Help {username} Get Funds
                </div>
                <div className='font-semibold mb-18'>
                    {payments.length} Donations . ₹{Array.isArray(payments)
                        ? payments.reduce((a, b) => a + b.amount / 100, 0)
                        : 0} raised
                </div>
                <div className="w-full h-0.5  bg-linear-to-r from-transparent via-purple-900 to-transparent"></div>
                <div className="fans-info p-18 w-full flex justify-center ">
                    <div className='Knowme flex flex-col relative rounded-xl bg-white shadow-xl m-2 my-18 w-full justify-center items-center border border-zinc-800 group realtive'>
                        <div className='text-center  font-semibold text-3xl text-black py-2'><h2 className="relative inline-block text-3xl font-bold transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-hover:text-purple-600 group-hover:drop-shadow-[0_0_10px_rgba(147,51,234,0.6)] after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-0.5 after:bg-linear-to-r after:from-transparent after:via-purple-600 after:to-transparent after:scale-x-0 after:transition-transform after:duration-300 after:origin-center group-hover:after:scale-x-100  top-7">
                            Know Me
                        </h2></div>
                        <div className='flex lg:flex-row flex-col w-full py-5 justify-center items-center '>

                            <div
                                className="
    relative flex w-[78%] h-100 p-3 rounded-xl
    text-center items-center justify-center
    font-semibold text-2xl text-black

    animate-fadeUp
    transition-transform duration-300
    hover:-translate-y-1
  "
                            >

                                "Welcome, weary traveler! I am SO excited to finally be launching this Patreon page I want this space to be a spot where I can share my behind-the-scenes footage,vlogs, polls, makeup transformations, and general silliness.I am so looking forward to having a little community here and have some fun!"

                            </div>

                        </div>
                    </div>
                    <div className="suppoters flex flex-col relative rounded-xl bg-white shadow-xl m-2 my-18 w-full justify-center items-center border border-zinc-800 group realtive">

  {/* Header */}
  <div className='text-center  font-semibold text-3xl text-black py-2 h-full'><h2 className="relative inline-block text-3xl font-bold transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-hover:text-purple-600 group-hover:drop-shadow-[0_0_10px_rgba(147,51,234,0.6)] after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-0.5 after:bg-linear-to-r after:from-transparent after:via-purple-600 after:to-transparent after:scale-x-0 after:transition-transform after:duration-300 after:origin-center group-hover:after:scale-x-100 top-7">
                            Top Contributores
                        </h2></div>

  {/* Contributors */}
  {Array.isArray(payments) && payments.length > 0 ? (
    <div className="flex flex-wrap gap-6 py-8 justify-center">

      {payments.slice(0, 2).map((p, i) => (
        <div key={p._id || i} className="w-[260px]">
          <Example
            image={p.image}
            title={p.name}
            description1={`Donated ₹${p.amount / 100}`}
            description2={p.message}
          />
        </div>
      ))}

    </div>
  ) : (

    <div className="py-10 text-center text-lg font-semibold text-gray-500 animate-pulse">
      ✨ Become the first contributor!
    </div>

  )}

</div>



                </div>
                <div className="w-full h-0.5  bg-linear-to-r from-transparent via-purple-900 to-transparent"></div>
                <div className="payment m-5 group ">
                    <div className=' flex flex-col  relative  rounded-xl bg-linear-to-br from-white to-white shadow-xl m-2 w-[80vw]  max-w-[727.8px] items-center border border-zinc-800'>
                        <div className='text-center  font-semibold text-3xl text-black py-2'><h2 className="relative inline-block text-3xl font-bold transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1 group-hover:text-purple-600 group-hover:drop-shadow-[0_0_10px_rgba(147,51,234,0.6)] after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-full after:h-0.5 after:bg-linear-to-r after:from-transparent after:via-purple-600 after:to-transparent after:scale-x-0 after:transition-transform after:duration-300 after:origin-center group-hover:after:scale-x-100">
                            Supprort Your Creator
                        </h2>

                        </div>
                        <div className="flex flex-col   font-semibold text-xl text-black  p-8  gap-5 w-full items-center ">
                            <div className='flex flex-col gap-5 max-w-[80%]'>
                                <div className='flex justify-center items-center gap-5'>
                                    <div className='w-1/2 '>Enter Your Message</div>
                                    <Input type="text" name="message" placeholder="Type here" id="message"
                                        onChange={handlechange}
                                        value={paymentform.message || ""} />
                                </div>
                                <div className='flex justify-center items-center'>
                                    <div className='w-1/2 k'>Enter Amount To Pay</div>
                                    <Input type="text" name="amount" placeholder="Type here" id="amount"
                                        onChange={handlechange}
                                        value={paymentform.amount || ""} />
                                </div>
                            </div>
                            <div className='w-full flex justify-center items-center'>

                                <button className='appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black w-[50%] items-center disabled:bg-zinc-500' disabled={!paymentform.amount || !paymentform.message} onClick={() => { pay(Number.parseInt(paymentform.amount * 100)) }}>
                                    Pay
                                </button>
                            </div>
                            <div className='flex gap-2 items-center justify-center'>
                                <button className='appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black disabled:bg-zinc-500' disabled={!paymentform.message} onClick={() => {
                                    pay(2000)
                                }}>
                                    Pay ₹20
                                </button><button className='appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black disabled:bg-zinc-500' disabled={!paymentform.message} onClick={() => {
                                    pay(5000)
                                }}>
                                    Pay ₹50
                                </button><button className='appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black disabled:bg-zinc-500' disabled={!paymentform.message} onClick={() => {
                                    pay(8000)
                                }}>
                                    Pay ₹80
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage