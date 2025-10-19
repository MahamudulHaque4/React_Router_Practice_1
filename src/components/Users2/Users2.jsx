import React from 'react'
import { useLoaderData } from 'react-router';
import { use } from 'react';

const Users2 = ({userPromise}) => {
    const users = use(userPromise);

    console.log("Users2 suspense data load", users);
  return (
    <div>
      <h2>
        This is User 2
      </h2>
    </div>
  )
}

export default Users2
