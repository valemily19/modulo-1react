import { useState } from 'react'
import { FaBars } from "react-icons/fa"; 

export default function Card() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
  <header style={{ fontFamily: "'Comic Sans MS', cursive, sans-serif" }}>
   <nav className='w-3/4 bg-purple-700 mx-auto m-4 p-3 rounded-lg'>
    <div className='px-4 flex justify-between items-center h-12'>
      <div className='text-xl text-pink-100 font-semibold'>Mi App</div>
      
      <div className='hidden md:flex space-x-6 text-sm font-medium'>
        <a href='#' className='text-pink-100 hover:text-pink-300'>Inicio</a>
        <a href='#' className='text-pink-100 hover:text-pink-300'>Servicios</a>
        <a href='#' className='text-pink-100 hover:text-pink-300'>Contacto</a>
      </div>
      
      <FaBars className='md:hidden text-pink-100 text-2xl cursor-pointer hover:text-pink-300'
        onClick={() => setMenuOpen(!menuOpen)} />
    </div>
    {menuOpen && (
      <div className='flex flex-col items-center mt-3 space-y-3 md:hidden font-medium'>
        <a href='#' className='text-pink-100 hover:text-pink-300'>Inicio</a>
        <a href='#' className='text-pink-100 hover:text-pink-300'>Servicios</a>
        <a href='#' className='text-pink-100 hover:text-pink-300'>Contacto</a>
      </div>
    )}
   </nav> <br/>
   <h1 className='text-center text-3xl font-bold text-purple-800'>Bienvenido a Mi App</h1> <br/>
   <p className='text-pink-600 text-center font-medium'>Aquí inicia tu contenido principal</p>
  </header>
  )
}