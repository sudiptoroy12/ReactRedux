import React, { useEffect, useState } from 'react'
import HomeItems from '../components/HomeItems'

const Home = () => {

  const[data ,setData] = useState([])
  const[loading, setLoading] = useState(false)

  const fetchDataList=async()=>{
  setLoading(true)
    const res = await fetch('https://fakestoreapi.com/products')
    const item = await res.json()

    if (item){
        setData(item)
        setLoading(false)
    }

  }
  console.log(data)

  useEffect(()=>{
    fetchDataList()
  },[])
  return (
 <div>
  {loading ? (<div><p>Loading please wait ......</p></div>):
   <div className='flex items-center max-w-6xl mx-auto' >
    <div className='  grid grid-cols-auto  w-full gap-12 px-4 py-8 cursor-pointer '>
      {data.map((item)=>{
        return(
          <HomeItems key={item.id} item={item}/>
        )
      })}
       
       
       </div>
   </div>}
 </div>
  )
}

export default Home
