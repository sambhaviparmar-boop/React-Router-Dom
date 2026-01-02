import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
   
   
  return (
    <div className='max-w-6xl mx-auto  px-4 absolute bottom-40 items-center justify-between  m-20'>
     <h1 className='text-6xl  m-7  font-semibold'>Hii , I am Sambhavi Parmar, <br /><span> I am a Frontend Developer </span></h1>
     <p className='m-9 font-medium  '>
        I’m a passionate Frontend / React Developer with experience in building modern,<br /> responsive web applications. <br /> I work with React.js, JavaScript, HTML, CSS, and Tailwind CSS  <br />to create clean and efficient user interfaces.
I focus on writing readable code, <br /> designing smooth user experiences, <br /> and continuously improving my skills through hands-on projects. <br /> I enjoy learning by building and always look forward to new challenges <br /> that help me grow as a developer.
</p>

<a href="/Sambhavi_Resume.pdf"
target='_blank'
rel='noopener noreferrer'
>
    <button className='bg-amber-600 m-4 translate-x-20 px-3 py-3 rounded-2xl cursor-pointer active:scale-95'>Download Resume</button>
</a>
    </div>
  )
}

export default Footer
