import React, { useContext } from 'react'

import UserContext from '../context/UserContext'

function Intro() {

    let {user}=useContext(UserContext)
    if(!user) return <h1 className='text-xl text-center font-semibold '>You are not logged in</h1>
  return (



    <>
    <div className='flex gap-3 items-center justify-center'>
      <img className='h-16 w-16 rounded-full' src={user.img} alt="" />

        <div>{user.name}</div>
        <div>{user.email}</div>


    </div>



    
</>


  )
}

export default Intro
