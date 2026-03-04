import React, { useState } from "react"
import "./git.css"

function Github(){

  const [username,setUsername] = useState("")
  const [user,setUser] = useState(null)

  async function fetchUser(){

    try{

      const res = await fetch(`https://api.github.com/users/${username}`)
      const data = await res.json()

      setUser(data)

    }catch(error){
      console.log("User not found")
    }

  }

  return(

    <div className="container">

      <h1>Github Profile Finder</h1>

      <div className="search">

        <input
          type="text"
          placeholder="Enter Github Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <button onClick={fetchUser}>Search</button>

      </div>

      {user && (

        <div className="card">

          <img src={user.avatar_url} alt="avatar"/>

          <h2>{user.login}</h2>

          <p>Followers: {user.followers}</p>

          <p>Following: {user.following}</p>

          <p>Public Repos: {user.public_repos}</p>

        </div>

      )}

    </div>

  )
}

export default Github