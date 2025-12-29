"use client";
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Header = () => {
  const pathname = usePathname();

  return (
    <header>
      <div className='flex justify-between' >
        <Link href={"/"} >
          <Image src={"/assets/logo.svg"} alt='Coinbase Logo' width={132} height={40} />
        </Link>

        <nav className='flex gap-4'> 
          <Link 
            href="/" 
            className={`px-6 py-5 flex items-center transition-all hover:text-white font-medium h-full cursor-pointer max-sm:hidden
            ${pathname === "/" ? "text-red-500" : "text-purple-100" }`}>
              Home
          </Link>
          
          <p className='px-6 py-5 flex items-center transition-all hover:text-white font-medium h-full text-purple-100 cursor-pointer max-sm:hidden' >Search modal</p>
          
          <Link href={"/coins"} className={`px-6 py-5 flex items-center transition-all hover:text-white font-medium h-full text-purple-100 cursor-pointer max-sm:hidden
              ${pathname === "/coins" ? "text-red-800" : "" }`} >
            All Coins
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header