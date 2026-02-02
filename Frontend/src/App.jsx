import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [joke, setJoke] =useState([])
  useEffect(() => {
    axios.get('/api/joke')
    .then((Response) =>{
      setJoke(Response.data)
    })
    .catch((error) =>{
      console.log(error)
    })

  })

  return (
    <>
      <h1>O amai valobaseni</h1>
      <p>Jokes : {joke.length}</p>
      {
        joke.map((joke)=>(
          <div key={joke.id}>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>

        ))
      }
    </>
  )
}

export default App
