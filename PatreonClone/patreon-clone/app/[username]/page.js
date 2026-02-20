import PaymentPage from '@/components/PaymentPage'
import { notFound } from 'next/navigation'
import connectDb from '@/db/connectDb'
import User from '@/models/User'

const Page = async ({ params }) => {
  const { username } = await params   // ✅ unwrap params

  await connectDb()

  const user = await User.findOne({ username })

  if (!user) notFound()

  return <PaymentPage username={decodeURIComponent(username)} />
}

export default Page
export async function generateMetadata({params}){
  const { username } = await params
  return{
    title:`${username}-Fundify`
  }
}