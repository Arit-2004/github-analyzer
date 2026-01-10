import React, { useState } from 'react'

function Searchuser({onSearch}) {

    const [username , setUsername] = useState("")

   const handleClick = () => {
     if(!username) return console.log("No username provided");
     onSearch(username);
    }
  return (
    <div>
        <input
        type = "text"
        placeholder='Enter Github Profile'
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
        />
       <button onClick={handleClick}>Search Github User</button>
    </div>
  )
}

export default Searchuser
