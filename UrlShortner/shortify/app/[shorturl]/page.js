import { redirect, notFound } from "next/navigation"
import clientPromise from "@/lib/mongodb"

export default async function Page({ params }) {
  const { shorturl } = (await params)
  console.log(shorturl)
  const client = await clientPromise
  const db = client.db("Shortify")
  const collection = db.collection("url")

  const doc = await collection.findOne({ shorturl:shorturl })
  console.log(doc)
  if (!doc) {
    redirect(`${process.env.NEXT_PUBLIC_HOST}`) // triggers Next.js 404 page
  }

  // redirect to original URL stored in DB
  redirect(doc.url)

  return null
}