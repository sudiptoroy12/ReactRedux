import React from 'react'
import { useDispatch } from 'react-redux'
import { cartAction } from '../store/cartSlice'

const CartItems = ({cartItem}) => {

    const dispatch = useDispatch()

    const handleRemove=()=>{
        dispatch(cartAction.removeFormcart(cartItem.id))
    }
  return (
     <div className="pt-7  ">
      <div className="flex   border border-black  p-4 rounded-md justify-center md:justify-between  items-center relative header text-gray-200">
        <div className="flex flex-col md:flex-row gap-4 md:gap-16 items-center ">
          <div className=" w-24 h-32">
            <img
              className="w-full h-full rounded-lg border border-black"
              src={cartItem.image}
            />
          </div>{" "}
          <div className="flex flex-col items-center md:items-start ">
            <div className="font-semibold text-xl">{cartItem.category}</div>
            <div className="text-blue-700 ">{cartItem.title}</div>
            <div className="flex gap-2 pt-2">
              <span className=" font-bold text-red-300 ">Rs {cartItem.price}</span>
            
            </div>
           
           
          </div>
        </div>

        <div
          className="absolute top-1 right-3 cursor-pointer"
          onClick={handleRemove}
        >
          X
        </div>
      </div>
    </div>
  )
}

export default CartItems
