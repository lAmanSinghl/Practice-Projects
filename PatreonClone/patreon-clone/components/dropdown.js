"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { FiChevronDown } from "react-icons/fi";
import { motion } from "framer-motion";
import { useState } from "react";

const Dropdown = () => {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <div className="flex items-center justify-center relative">
      {/* Hover wrapper */}
      <motion.div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button
          className="flex items-center gap-2 px-3 py-2 transition-colors button-89 group"
        >
          <span className="font-semibold flex items-center gap-2 ">
            <img
              src={session.user.image}
              alt=""
              className="w-7 rounded-full border-3"
            />
            Welcome {session.user.name}
          </span>

          <motion.span
            variants={iconVariants}
            animate={open ? "open" : "closed"}
          >
            <FiChevronDown />
          </motion.span>
        </button>

        <motion.ul
          initial="closed"
          animate={open ? "open" : "closed"}
          variants={wrapperVariants}
          style={{ originY: "top" }}
          className="absolute top-full mt-5 left-1/2 -translate-x-1/2
            flex flex-col gap-2 p-2  bg-[#b9b7b78c] shadow-xl
            w-48 z-50 group"
        >
          <Option text="Dashboard" href="/dashboard" />
          <Option text="Your Page" href={`/${session.user.name}`} />
          <Option text="Earning" href="/earning" />
          
        </motion.ul>
      </motion.div>
    </div>
  );
};

const Option = ({ text ,href}) => {
  return (
    <motion.li variants={itemVariants} className="w-full">
      <Link
        href={href}
        className="
          flex items-center gap-2 w-full p-2 text-sm font-bold
          whitespace-nowrap 
          text-[#5a1f4d]
          hover:bg-[#f6e6f2]
          hover:text-[#c253aa]
          transition-colors cursor-pointer
        "
      >
        {text}
      </Link>
    </motion.li>
  );
};

/* Animations */

const wrapperVariants = {
  open: {
    scaleY: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
  closed: {
    scaleY: 0,
    transition: {
      when: "afterChildren",
      staggerChildren: 0.1,
    },
  },
};

const iconVariants = {
  open: { rotate: 180 },
  closed: { rotate: 0 },
};

const itemVariants = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: -15 },
};

const actionIconVariants = {
  open: { scale: 1, y: 0 },
  closed: { scale: 0, y: -7 },
};

export default Dropdown;
