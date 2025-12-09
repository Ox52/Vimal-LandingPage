import Image from 'next/image';
import React from 'react'

export default function Hero() {
  return (
    <section className="w-full pt-10 ">
      <div className="flex justify-center">
        <div className="mt-10 text-center">
          <h1 className=" text-4xl md:text-6xl font-bold text-orange-950 tracking-tight">
            Bolo Zuba <span className="text-orange-50">Canceri</span>
          </h1>
          <h3 className="text-orange-950 text-base md:text-xl tracking-tight mt-2">
            Zindagi se bore? Tambaaku try karo!
          </h3>

          <button className="mt-4 text-sm text-orange-950 bg-orange-50 px-3 py-1 rounded-2xl hover:bg-orange-100">
            Die Now
          </button>
        </div>
      </div>
      <div className="flex justify-center mt-8 h-full sticky top-0 right-0">
        <Image
          src="/image2.png"
          alt="Ajay sir"
          width={600}
          height={500}
          className="w-[90%] md:w-[40%] object-contain"
        />
      </div>
    </section>
  );
}
