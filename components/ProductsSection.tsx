import { products } from '@/lib/products'
import React from 'react'
import ProductCard from './ProductCard'

export default function ProductsSection() {
  return (
  <section id='products' className='bg-orange-50 pb-4 flex justify-center rounded-lg'>

    <div className='flex flex-col w-full mx-10'>

        <div className='flex gap-4 justify-between flex-col lg:flex-row'>

            {products.map((product)=>(

                <ProductCard key={product.id}  {...product}/>
            ))}
        </div>
    </div>
  </section>
  )
}
