import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Fruits from '../Fruits'
import Users from '../../Users'
import Fruits from '../Fruits'

function App() {
  const [count, setCount] = useState(0)
const fruits = ["Apple", "Banana", "Cherry", "Date"];
const users = [
    { id: "user-001-employee", name: "Alice", email: "alice@example.com" },
    { id: "user-002-employee", name: "Bob", email: "bob@example.com" },
    { id: "user-003-employee", name: "John", email: "john@example.com" },
  ];

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      {/* <Fruits apple='apple'/>
      <Fruits apple='apple'/>
      <Fruits apple='apple'/> */}

      <div className='fruit-container'>
        {fruits.map((fruit,index)=>{
           return < Fruits  key={`${fruit}-${index}`} fruit={fruit}/>
        })}
      </div>
      <div className='obj-info-array'>
        {users.map((user)=>{
          return < Users key={user.id} name={user.name} email={user.email}/>
        })}
      </div>
    </>
  )
}

export default App
