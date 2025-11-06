import React from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { cartAction } from '../store/cartSlice'

const HomeItems = ({item}) => {
     const dispatch = useDispatch()
     const cart = useSelector((data)=>data.cart)

     const handleAddToCart=()=>{
        dispatch(cartAction.addToCart(item))
     }
     const handleRemoveFormCart=()=>{
        console.log("removed")
        dispatch(cartAction.removeFormcart(item.id))
     }
  return (
      <div className=" border border-black dark:border-white rounded-md   ">
      <div className="rounded-lg h-72 md:h-80 header ">
        {" "}
        <img className=" w-full h-full " src={item.image} alt="item image" />
      </div>
      <div className=" p-2 bg-black dark:bg-white  text-white dark:text-black ">
        <div className="font-light">
          {item.rating.rate} ⭐ | {item.rating.count}
        </div>
        <div className="font-semibold text-lg truncate">{item.category}</div>
        <div className="font-light truncate ">{item.title}</div>
        <div className="flex gap-2 pt-2">
          <span className=" font-bold  ">Rs {item.price}</span>
        
        </div>
        <div>
                <button
            className="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center mt-2 mb-2 w-full"
            onClick= {cart.some((data)=>data.id === item.id) ? handleRemoveFormCart: handleAddToCart}
          >
            {cart.some((data)=>data.id === item.id) ? "Remove Form Cart": "Add To Cart"}
          </button>
        </div>
    
      </div>
    </div>
  )
}

export default HomeItems
