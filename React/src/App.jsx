import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import {Route, Routes} from 'react-router-dom'
import Contact from './Pages/Contact'
import Education from './Pages/Education'


const App = () => {
  return (
    <div className='h-screen text-black'
    style={{backgroundImage: "url('https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=712&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}>
       <Navbar />


       <Routes>
         <Route path= '/' element={<Home />} />
         <Route path = '/about' element={<About />} />
         <Route path = '/contact' element={<Contact />} />
          <Route path = '/education' element={<Education />} />
       </Routes>

      
      
    </div>
  )
}

export default App


