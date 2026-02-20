import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center text-[#0f172a] h-[50vh] items-center">
        <div><img src="logo.svg" alt="" className=""/></div>
        <div className="font-bold text-5xl">Fundify</div>
        <p className="w-150 text-center font-semibold">
          A platform where fans support their favorite creators directly through contributions, helping creativity thrive worldwide
        </p>
        <div>
          <Link href={"/login"}>
          <button
            className="appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black"
            >
            Start Here!
          </button>
            </Link>
            <Link href={"/about"}>
          <button
            className="appearance-none bg-black hover:bg-white text-white border border-black rounded shadow-[4px_4px_0_0_#fff,4px_4px_0_1px_#000] px-10 py-3 text-sm  leading-5 inline-block cursor-pointer select-none whitespace-nowrap transition active:shadow-[2px_2px_0_0_#fff,2px_2px_0_1px_#000] active:translate-x-0.5 active:translate-y-0.5 focus:outline-none hover:no-underline md:px-5 font-bold m-2 hover:text-black"
            >
            Read More!
          </button>
            </Link>

        </div>
      </div>
      <div className="w-full h-0.5  bg-linear-to-r from-transparent via-purple-900 to-transparent"></div>
      <div className="text-[#0f172a]container mx-auto py-24">
        <h1 className="text-lg font-bold text-center   mb-14">Your Fans can Fund you</h1>
        <div className="flex gap-5 text-[#0f172a] justify-around">
          <div className="item flex flex-col justify-center items-center ">
            <img width={88} src="man.gif" alt="" className="p2"/>
            <p className="font-black">Fund Yourself</p>
            <p>Your fans are available for you</p>
          </div>
          <div className="item flex flex-col justify-center items-center">
            <img width={88} src="coin.gif" alt="" className="p-2"/>
            <p className="font-black">Fund Yourself</p>
            <p>Your fans are available for you</p>
          </div>
          <div className="item flex flex-col justify-center items-center ">
            <img width={88} src="group.gif" alt="" className="p2"/>
            <p className="font-black">Fans want to help</p>
            <p>Your fans are available for you</p>
          </div>
        </div>
      </div>
      <div className="w-full h-0.5  bg-linear-to-r from-transparent via-purple-900 to-transparent"></div>
      <div className="text-[#0f172a]container mx-auto py-32">
        <h1 className="text-lg font-bold text-center  2 mb-14">Your Fans can Fund you</h1>
        <div className="flex gap-5 text-[#0f172a] justify-around">
          <div className="item flex flex-col justify-center items-center ">
            <img width={88} src="man.gif" alt="" className="p2"/>
            <p className="font-black">Fund Yourself</p>
            <p>Your fans are available for you</p>
          </div>
          <div className="item flex flex-col justify-center items-center">
            <img width={88} src="coin.gif" alt="" className="p-2"/>
            <p className="font-black">Fund Yourself</p>
            <p>Your fans are available for you</p>
          </div>
          <div className="item flex flex-col justify-center items-center ">
            <img width={88} src="group.gif" alt="" className="p2"/>
            <p className="font-black">Fans want to help</p>
            <p>Your fans are available for you</p>
          </div>
        </div>
      </div>
    </>
  );
}
