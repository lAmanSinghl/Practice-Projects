"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"
import { data } from "framer-motion/client"

export const initiate = async (amount, to_username, paymentfrom,donorUsername,donerName) => {
    await connectDb()
    const user=await User.findOne({username:to_username})
    const rid=user.razorpayId
    const secret=user.razorpaySecret
   
    var instance = new Razorpay({ key_id: rid, key_secret: secret })

    let options = {
        amount: Number.parseInt(amount),
        currency: "INR"
    }
    let x = await instance.orders.create(options)


    await Payment.create({
  oid: x.id,
  amount: Number(amount),
  to_user: to_username,

  // snapshot display name
  name: donerName,

  // REAL logged-in donor
  username: donorUsername,

  message: paymentfrom.message,
})
    return x
}

export const fetchuser = async (username) => {
  await connectDb()

  const user = await User.findOne({ username:username }).lean()
  
  if (!user) return null

  return {
    ...user,
    _id: user._id.toString(),
  }
}

export const fetchpayments = async (username) => {
  await connectDb()

  const payments = await Payment
    .find({ to_user: username ,done:true})
    .sort({ amount: -1 })
    .limit(2)
    .lean()

  const enriched = await Promise.all(
    payments.map(async (p) => {
      const donor = await User.findOne(
        { username: p.username }, // adjust field if needed
        { profile: 1 },
        
      ).lean()

      return {
        ...p,
        _id: p._id.toString(),
        image: donor?.profile || "/default-avatar.png",
      }
    })
  )

  return enriched
}

export const updateProfile = async (data, oldusername) => {
  await connectDb()

  const ndata = Object.fromEntries(data)

  // check username uniqueness
  if (oldusername !== ndata.username) {
    const exists = await User.findOne({
      username: ndata.username,
    })

    if (exists) {
      return { error: "Username already exists" }
    }
  }

  // update user profile
  await User.updateOne(
    { username: oldusername },
    ndata
  )

  // 🔥 cascade username change to payments
  if (oldusername !== ndata.username) {
    await Payment.updateMany(
      { username: oldusername },
      { username: ndata.username }
    )

    await Payment.updateMany(
      { to_user: oldusername },
      { to_user: ndata.username }
    )
  }

  return { success: true }
}