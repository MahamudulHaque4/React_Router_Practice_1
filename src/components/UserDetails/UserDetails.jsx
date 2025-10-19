import React from 'react'
import { useLoaderData } from 'react-router'

const UserDetails = () => {
    const user = useLoaderData()
    console.log("User details loaded data", user);
  return (
    <div>
      
    </div>
  )
}

export default UserDetails

