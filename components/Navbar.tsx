'use client'
import { Menu,  X } from 'lucide-react';
import Link from 'next/link'
import React, { useState } from 'react'

export default function Navbar() {
    const [open,setOpen] = useState(false)
  return (
    <nav
      id="home"
      className="sticky top-0 right-0 z-50 max-w-7xl mx-auto py-4 px-4 flex justify-between items-center ng-white"
    >
      <Link
        href="/"
        className="md:text-3xl text-2xl font-extrabold text-orange-600 tracking-tight"
      >
        <h1>Vimal</h1>
      </Link>

      <div className="hidden md:flex items-center gap-4">
        <Link
          href="#home"
          className="text-orange-950 tracking-tight hover:text-orange-800 transition-all duration-300"
        >
          Homee
        </Link>
        <Link
          href="#product"
          className="text-orange-950 tracking-tight hover:text-orange-800 transition-all duration-300"
        >
          Product
        </Link>

        <button className="bg-orange-500 text-white font-medium px-4 py-2 rounded-2xl hover:bg-orange-600 transition-all duration-300">
          Buy Now
        </button>
      </div>

      <button
        onClick={() => setOpen(!open)}
        className="md:hidden flex items-center"
      >
        {open ? <X size="25" /> : <Menu size="25" />}
      </button>

      {open && (
        <div className="md:hidden w-full flex flex-col justify-center items-centerhap-4 absolute top-16 left-0 right-0 bg-white p-4 rounded-lg shadow-md z-10 transitin-all duration-200 ease-in-out">
          <Link
            href="#home"
            onClick={() => setOpen(false)}
            className="text-orange-950 font-medium tracking-tight hover:text-orange-900 transition-all duration-300"
          >
            Home
          </Link>
          \
          <Link
            href="#product"
            onClick={() => setOpen(false)}
            className="text-orange-950 font-medium tracking-tight hover:text-orange-900 transition-all duration-300"
          >
            Product
          </Link>

          <button className='bg-orange-500 text-white font-medium px-4 py-2 rouned-2xl hover:bg-orange-600 transition-all duration-300'>Buy Now</button>
        </div>
      )}
    </nav>
  );
}



