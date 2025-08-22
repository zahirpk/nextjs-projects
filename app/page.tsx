"use client";

import Image from "next/image";

export default function Button() {
  return (
    <div className="flex flex-col gap-6 h-screen justify-center items-center">
      <h1 className="text-4xl font-serif border-2 py-4 px-6 border-gray-500 mb-10">
        UI Buttons with Next.js
      </h1>
      {/* rectangular buttons */}
      <div className="flex gap-4 ">
        <button
          className="bg-lime-500 text-gray-700 py-2 px-6 text-lg font-serif 
  rounded-lg shadow-md transition-transform duration-300 
  hover:bg-lime-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          My Button
        </button>

        <button
          className="bg-amber-500 text-gray-700 py-2 px-6 text-lg font-serif 
  rounded-lg shadow-md transition-transform duration-300 border-2 border-gray-400
  hover:bg-amber-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          My Button
        </button>
        <button
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500  text-gray-800 py-2 px-6 text-lg font-serif 
  rounded-lg shadow-lg transition-transform duration-300 
  hover:bg-amber-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          My Button
        </button>
      </div>

      {/* square buttons */}
      <div className="flex gap-4">
        <button
          className="bg-red-300 text-gray-700 w-20 h-20 text-lg font-serif 
  rounded-md shadow-md transition-transform duration-300 
  hover:bg-red-400 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>

        <button
          className="bg-amber-500 text-gray-700 text-gray-700 w-20 h-20text-lg font-serif 
  rounded-lg shadow-md transition-transform duration-300 border-2 border-gray-400
  hover:bg-amber-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>
        <button
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500   text-gray-700 w-20 h-20 text-lg font-serif 
  rounded-lg shadow-lg transition-transform duration-300 
  hover:bg-amber-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>

        <button
          className="w-20 h-20 flex items-center justify-center 
  bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500
 text-gray-700 text-lg font-bold 
  rounded-lg shadow-[4px_4px_0px_theme(colors.indigo.300)] 
  transition-all duration-200 
  hover:shadow-[2px_2px_0px_rgba(0,0,0,0.4)] hover:translate-x-[2px] hover:translate-y-[2px]"
        >
          Button
        </button>
      </div>

      {/* Circular buttons  */}
      <div className="flex gap-4">
        <button
          className="bg-lime-500 text-gray-700 w-20 h-20 text-lg font-serif 
  rounded-full shadow-md transition-transform duration-300 
  hover:bg-lime-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>

        <button
          className="bg-amber-500 text-gray-700 text-gray-700 w-20 h-20text-lg font-serif 
  rounded-full shadow-md transition-transform duration-300 border-2 border-gray-400
  hover:bg-amber-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>
        <button
          className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500   text-gray-700 w-20 h-20 text-lg font-serif 
  rounded-full shadow-lg transition-transform duration-300 
  hover:bg-amber-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>

        <button
          className="w-20 h-20 flex items-center justify-center 
  bg-gradient-to-r from-pink-500 via-yellow-400 to-lime-400

 text-gray-700 text-lg font-bold 
  rounded-full shadow-[2px_2px_0px_theme(colors.indigo.300)] 
  transition-all duration-200 
  hover:shadow-[2px_2px_0px_rgba(0,0,0,0.4)] hover:translate-x-[2px] hover:translate-y-[2px]"
        >
          Button
        </button>
      </div>
      <div className="flex gap-4">
        {/* last one  */}
        <button
          className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500
 text-gray-700 w-60 h-15 text-3xl font-serif 
  rounded-full shadow-md transition-transform duration-300 
  hover:bg-lime-600 hover:scale-105 hover:shadow-lg hover:text-black"
        >
          Button
        </button>
      </div>
    </div>
  );
}
