import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
   <>
   <main className="">
    <section className="grid grid-cols-2 h-[50vh] gap-4">
      <div className="bg-zinc-900  ml-5 rounded-4xl flex flex-col gap-4 items-center justify-center hover:bg-zinc-800">
        <p className="font-bold text-3xl">
          The Best URL Shortner In The Market
        </p>
        <p className="text-gray-400 px-34 text-center">
          Shortify turns long, messy URLs into clean, shareable links.
Create short links instantly with speed and simplicity.
Perfect for sharing, tracking, and keeping things neat.
        </p>
        <div className="flex gap-2 justify-center items-center">
         <Link href="/shorten"><button>
                <div className='transition-all ease-in p-3 rounded-4xl hover:bg-green-600 text-lg hover:cursor-pointer text-white font-semibold bg-green-500 w-24'>Try Now</div></button></Link>
            <Link href="/github"><div className='transition-all ease-in border border-zinc-700 hover:bg-zinc-800 p-3 rounded-full font-medium w-24 text-center text-lg '>Github</div></Link>
        </div>
      </div>
      <div className="flex justify-center relative bg-white  mr-5 rounded-4xl ">
        <Image alt="an Image of a vector" src="/vector.jpg" fill={true} className="p-5 rounded-4xl bg-blend-darken"/>
      </div>
    </section>
   </main>
   </>
  );
}
