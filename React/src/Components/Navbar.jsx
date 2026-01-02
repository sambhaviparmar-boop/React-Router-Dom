import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex py-4 items-center px-25 bg-amber-600 justify-between'>
      <h2 className='text-xl font-bold '>My portfolio </h2>
      <div className='flex gap-8'>

    <Link className='text-lg font-bold ' to='/'>Home</Link>
    <Link className='text-lg font-bold ' to='/About'>About</Link>
    <Link className='text-lg font-bold ' to='Education'>Education</Link>
    <Link className='text-lg font-bold ' to='Contact'>Contact</Link>
      </div>
    </div>
  )
}

export default Navbar
