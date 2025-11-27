import React from 'react'
import { useNavigate } from 'react-router-dom'

function Registration() {
  const navigate = useNavigate()

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
        
        <h2 className="text-2xl font-semibold mb-6 text-center">Registration</h2>

        <label className="block text-gray-700 font-medium mb-2">
          Username
        </label>
        <input
          type="text"
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                                <label className="block text-gray-700 font-medium mb-2" htmlFor="">Set Password</label>  
                                <input type="password" className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <label className="block text-gray-700 font-medium mb-2" htmlFor="">Confirm Password</label> 
                                <input type="password"  className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                                

        <button
          type="button"
          onClick={() => navigate('/Log')}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Register
        </button>

      </form>
    </div>
  )
}

export default Registration
