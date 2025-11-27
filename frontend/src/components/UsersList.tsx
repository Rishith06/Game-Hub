import React from 'react'

const UsersList = () => {
    const users = [
        {id:1 , name:"rishi"},
        {id:2 , name:"raja"},
        {id:3 , name:"ram"},
    ]

  return (
    <ul>
      {users.map((user) => <li key={user.id}>{user.name}</li>)}
    </ul>
  )
}

export default UsersList