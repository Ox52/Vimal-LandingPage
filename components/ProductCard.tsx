import { Product } from '@/lib/products'
import Image from 'next/image'
import React from 'react'

export default function ProductCard({title,description,image}:Product) {
  return (
    <div className="flex bg-orange-100 rounded-lg px-4 h-56">
      {/* //desktop image */}
      <div className="w-14 sm:w-full sm:h-full invisible sm:visible ">
        <Image
          src={image}
          alt={title}
          width={222}
          height={265}
          className="h-full object-contain sticky top-0 right-0"
        />
      </div>

      {/* //mobile image */}

      <div className="sm:invisible visible mt-10 w-52 h-full sm:w-0">
        <Image
          src={image}
          alt={title}
          width={222}
          height={265}
          className="h-full object-contain"
        />
      </div>

      <div className='flex flex-col justify-center pl-4'>
        <h1 className='text-[17px] text-orange-950 font-bold tracking-tight mt-4 pl-11'>
            {title}
        </h1>
        <p className='w-56 text-sm font-normal text-orange-800 pl-8 tracking-tighter'>
            {description}
        </p>
        <div className='pl-10 mt-2 flex gap-3 text-sm'>

            <button className='bg-orange-500 text-orange-50 rounded-3xl px-3 py-1'> Buy Now</button>

            <button className='text-orange-950 bg-orange-50 rounded-3xl px-3 py-1'>Buy Later</button>
        </div>
      </div>
    </div>
  );
}
