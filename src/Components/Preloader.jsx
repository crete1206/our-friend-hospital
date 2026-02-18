import React from 'react'
import loader from '../assets/preloader.gif'

const Preloader = () => {
  return (
    <div className='fixed inset-0 flex flex-col items-center justify-center bg-white z-50'>
      <img src={loader} alt="Loading..." className='w-24 h-24 object-contain'/>
      <p className='mt-4 text-blue-600 font-medium'>Our Friend Hospital</p>
    </div>
  )
}

export default Preloader
