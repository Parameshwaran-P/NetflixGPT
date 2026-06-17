import React from 'react'
import Header from './Header'

const Login = () => {
    return (
        <div className='relative'>
            <Header />
            <div className='absolute'>
                <img className='' src="https://assets.nflxext.com/ffe/siteui/vlv3/8027eb3f-343a-499d-9892-e683c12e3cb1/web/IN-en-20260608-TRIFECTA-perspective_d70af879-e407-4aee-8615-4c82210065d5_medium.jpg" alt="" />
            </div>

            <form className='absolute z-30 top-40 right-0 left-0 m-auto w-3/12 bg-black bg-opacity-80 text-white p-12'>
                <img className='absolute right-2 top-2' src='https://img.icons8.com/windows/32/fa6e55/multiply.png' alt='close' />
                <h1 className='font-bold text-3xl m-2'>Sign In</h1>
                <input className='w-full p-2 m-2 bg-gray-600 rounded-md' type="text" placeholder='Email Address' />
                <input className='w-full p-2 m-2 bg-gray-600 rounded-md' type="password" placeholder='Password' />
                <button className='w-full p-2 m-2 bg-red-600 rounded-md'>Sign In</button>
            </form>

        </div>
    )
}

export default Login