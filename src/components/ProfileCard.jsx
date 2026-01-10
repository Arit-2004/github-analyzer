import React from 'react'

function ProfileCard({user}) {

    if(!user) return null;
  return (
    <div>
        <img
        className='h-72 w-72'
        src={user.avatar_url}
        alt={user.login}
        />

        <h2>{user.name || "NO NAME"}</h2>
        <p>Email : {user.email || "No Email Available !"}</p>
        <p>Location : {user.location || "No Location Available !"}</p>
        <p>{user.bio || "No bio Available !"}</p>
        <p>Followers : {user.followers} && Following : {user.following}</p>
    </div>
  )
}

export default ProfileCard
