import React from "react";
import "./home.css"
const Home = () => {
  return (
    <div className="home">

      <section className="hero">

        <h1>Gaurav kharade</h1>

        <p>
          Learn React, Routing and build real world projects step by step.
        </p>

        <button className="btn">Start Learning</button>

      </section>


      <section className="features">

        <div className="card">
          <h3>⚡ Fast Learning</h3>
          <p>Understand concepts with simple examples.</p>
        </div>

        <div className="card">
          <h3>💻 Real Projects</h3>
          <p>Build real developer projects.</p>
        </div>

        <div className="card">
          <h3>🚀 Career Growth</h3>
          <p>Prepare for internships and jobs.</p>
        </div>

      </section>
      </div>
  )
}




export default Home;
