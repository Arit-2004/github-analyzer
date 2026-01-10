import React from 'react'

function RepoStats({repos}) {

    if(!repos || repos.length === 0) return null;

    const totalStars = repos.reduce((sum , repo)=> sum + repo.stargazers_count , 0)

  return (
    <div>
      <h3>Total Repositories : {repos.length}</h3>
      <h3>Total Stars : {totalStars}</h3>
    </div>
  )
}

export default RepoStats
