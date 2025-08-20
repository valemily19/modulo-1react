import { useState } from 'react'
import { FaBars } from "react-icons/fa"; 

export default function Card() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
  <header>
   <nav className='w-3/4 bg-emerald-700 mx-auto m-4 p-3 rounded-lg'>
    <div className='px-4 flex justify-between items-center h-12'>
      <div className='text-xl text-white font-semibold'>Mi App</div>
      
      <div className='hidden md:flex space-x-6 text-sm font-medium'>
        <a href='#' className='text-white hover:text-emerald-200'>Inicio</a>
        <a href='#' className='text-white hover:text-emerald-200'>Servicios</a>
        <a href='#' className='text-white hover:text-emerald-200'>Contacto</a>
      </div>
      
      <FaBars className='md:hidden text-white text-2xl cursor-pointer hover:text-emerald-200'
        onClick={() => setMenuOpen(!menuOpen)} />
    </div>
    {menuOpen && (
      <div className='flex flex-col items-center mt-3 space-y-3 md:hidden font-medium'>
        <a href='#' className='text-white hover:text-emerald-200'>Inicio</a>
        <a href='#' className='text-white hover:text-emerald-200'>Servicios</a>
        <a href='#' className='text-white hover:text-emerald-200'>Contacto</a>
      </div>
    )}
   </nav> <br/>
   <h1 className='text-center text-3xl font-bold text-gray-800'>Bienvenido a Mi App</h1> <br/>
   <p className='text-emerald-600 text-center font-medium'>Aquí inicia tu contenido principal</p>
  </header>
  )
}