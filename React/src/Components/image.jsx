import React from 'react'
import profileImg from './image-gemini.jpeg'

const Profile = () => {
  return (
    <div className=' m-50 flex justify-center items-center translate-x-50 mt-25 '>
      <img src={profileImg} alt="profile" 
      className='md:w-65 md:h-65 mx-auto  rounded-full object-cover object-[50%_30%] border-2 ' />
    </div>
  )
}

export default Profile 
