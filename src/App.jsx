import { useEffect, useState } from 'react'
import BtnLoginGoogle from './components/BtnLoginGoogle'
import UserCardInfo from './components/UserCardInfo'
import './App.css'

function App() {

  return (
    <>
      <div className='w-full'>
        <div className='flex justify-between items-center bg-cyan-400 p-2'>
          <p>Titulo de Pagina</p>
          <BtnLoginGoogle />
        </div>
        <div className='p-6'>
          <UserCardInfo />
        </div>
      </div>
    </>
  )
}

export default App
