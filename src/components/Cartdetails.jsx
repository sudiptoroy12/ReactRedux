import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

const Cartdetails = () => {
  const cart = useSelector((data)=>data.cart)
  const [totalAmount, setTotalAmount] = useState(0)
  let totalItems = cart.length

  useEffect(()=>{
    setTotalAmount(cart.reduce((acc,currr)=> acc+currr.price, 0))

  },[cart])


  return (
    <>
       <div className="mb-10 bg-black dark:bg-white p-4 text-white dark:text-black rounded-sm">
    <div className=" text-lg font-semibold ">PRICE DETAILS ({totalItems} Items) </div>
   
    <hr className='bg-black h-0.5'/>
    <div className=" pt-2">
      <span className="">Total Amount</span>
      <span className="float-right">₹{totalAmount}</span>
    </div>
  </div>
  <button className=" border border-black px-3 py-1 rounded-lg bg-black text-white dark:bg-green-600 dark:text-black font-bold w-full cursor-pointer">
    PLACE ORDER
  </button>
   </>
  )
}

export default Cartdetails
