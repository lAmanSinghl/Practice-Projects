"use client";
import React, { useRef } from "react";
import {
    motion,
    useMotionTemplate,
    useMotionValue,
    useSpring,
} from "framer-motion";

const ROTATION_RANGE = 32.5;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

const Example = ({ image, title, description1, description2 }) => {
    return (
        <div className=" flex  p-3 justify-center">
            <TiltCard image={image} title={title} description1={description1} description2={description2} />
        </div>
    );
};

const TiltCard = ({ image, title, description1, description2 }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x);
    const ySpring = useSpring(y);

    const transform = useMotionTemplate`
    rotateX(${xSpring}deg) rotateY(${ySpring}deg)
  `;

    const handleMouseMove = (e) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
        const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

        const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
        const rY = mouseX / width - HALF_ROTATION_RANGE;

        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                transform,
            }}
            className="
        relative 
      
        w-64
        
        h-80
        aspect-3/4 
        rounded-xl 
        bg-linear-to-br from-black to-black
      "
        >
            <div
                style={{
                    transform: "translateZ(75px)",
                    transformStyle: "preserve-3d",
                }}
                className="absolute inset-4 rounded-xl bg-white shadow-xl overflow-hidden flex flex-col items-center"
            >
                {/* Image */}
                <img
                    src={image}
                    alt={title}
                    className="h-40 w-40 object-cover rounded-full overflow-hidden pt-2 "
                    style={{ transform: "translateZ(50px)" }}
                />

                {/* Text */}
                <div
                    className="px-4 flex-1 h-full w-full"
                    style={{ transform: "translateZ(40px)" }}
                >
                    <h2 className="text-md md:text-base font-bold leading-tight line-clamp-1 text-center pb-2">
                        {title}
                    </h2>
                   
                    <p className="text-sm md:text-sm mt-1 leading-tight line-clamp-2 font-semibold w-full">
                        {description1}
                    </p>

                    <p className="text-xs md:text-sm leading-tight line-clamp-2">
                        {description2}
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default Example;
