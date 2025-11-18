import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdCloseCircleOutline } from "react-icons/io";
import {motion} from "framer-motion"
const Card = ({ data , reference }) => {
  // Tailwind doesn't allow dynamic color classes directly
  const colorMap = {
    green: "bg-green-400",
    blue: "bg-blue-400",
    red: "bg-red-400",
    yellow: "bg-yellow-400",
  };

  return (
    <motion.div drag dragConstraints ={reference} className=" relative  w-60 h-[300px] p-6 rounded-[40px] bg-zinc-900/90 text-white shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
      {/* File icon */}
      <FaRegFileAlt className="text-2xl text-zinc-400" />

      {/* Description */}
      <p className="text-sm mt-4 font-medium leading-tight">
        {data.disc}
      </p>

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 w-full">
        {/* File size and icon */}
        <div className="flex items-center justify-between text-sm text-zinc-400 px-6 py-4">
          <h5>{data.filesize}</h5>
          <span className="w-6 h-6 bg-zinc-700 rounded-full flex items-center justify-center hover:bg-zinc-600 transition">
            {data.close ? (
              <IoMdCloseCircleOutline size="1em" color="#fff" />
            ) : (
              <MdOutlineFileDownload size="0.8em" color="#fff" />
            )}
          </span>
        </div>

        {/* Tag / Button Section */}
        {data.tag.isOpen && (
          <div
            className={`py-3 w-full text-center text-sm font-semibold ${
              colorMap[data.tag.tagColor] || "bg-green-400"
            }`}
          >
            {data.tag.tagTitle}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Card;