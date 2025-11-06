import React from 'react'
import { useSelector } from 'react-redux'
import Cartdetails from '../components/Cartdetails';
import CartItems from '../components/CartItems';

const MyCart = () => {

  const cart = useSelector(data=>data.cart)
  console.log(cart);
  
  return (
   <div className="min-h-screen bag-page max-w-[80%] flex flex-col md:flex-row mx-auto gap-10 ">
      <div className="">
        {cart.map((data)=>{return(
          <CartItems key={data.id} cartItem={data} />)
        })}
        
      </div>
      <div className="flex min-w-72 flex-col justify-center md:m-auto ">
        <Cartdetails />
      </div>
    </div>
  )
}

export default MyCart
