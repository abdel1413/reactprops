import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
//import Fruits from '../Fruits'
import Users from '../../Users'
import Fruits from '../Fruits'

function App() {
  let initialState = 0;
  const [count, setCount] = useState(initialState)
const fruits = ["Apple", "Banana", "Cherry", "Date"];
const users = [
    { id: "user-001-employee", name: "Alice", email: "alice@example.com" },
    { id: "user-002-employee", name: "Bob", email: "bob@example.com" },
    { id: "user-003-employee", name: "John", email: "john@example.com" },
  ];

  //single property update
  //const [user1, setUser1] = useState({name: "Joh Smith", age: 22, city:"NJ"})

  // const handleAge =(e)=>{
  //   setUser1(prev =>{
  //     const updated = {... prev, age: e.target.value}
  //     return updated;
  //   })
  // }

  // to update the whole object
  const [user, setUser] = useState({name:"John Doe", age:34, city: "New York"})
  
  const handleChange = (e)=>{
    const {name, value} = e.target
    setUser(prev =>({...prev, [name]: value}))
  }


  //Add items
  const [items, setItems] =useState([{ id: 0,name: "item 1"}, { id: 1, name: 'item 2',}])
    //create a new Object and use spreed 
    //to append the new obj to the array
   const addItem = ()=>{
    const newItems =  {id: items.length+1, name: `item ${items.length +1}`} 
    setItems((prev) =>  [...prev, newItems])
    
   }

   // remove item by id
   const removeItem =(id)=>{
    setItems(prev => prev.filter(item => item.id !== id))
   }


   // toggle visibility
   const [isVisible, setIsVisible] = useState(false)
   function handleVisibility(){
    setIsVisible(!isVisible)
   }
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
        <h1>Count: {count}</h1>
        <button onClick={() => setCount((count) => count + 1)}>
           Increment
        </button>
        <button onClick={()=>setCount(count>0?count -1: 0)}>Decrement</button>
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

      <div>
      <h1>User Profile</h1>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>

      <h2>Update User Age </h2>
      <input type="number" name="age" value={user.age} onChange={handleChange} />

      <h2>Update User Name </h2>
      <input type="text" name="name" value={user.name} onChange={handleChange} />

      <h2>Update User City </h2>
      <input type="text" name="city" value={user.city} onChange={handleChange} />
    </div>
    <div className='add-items'>
      <h1>add Item</h1>
    
      <ul>
       {items.map(item =>(
        <li key={item.id}>{item.name}
         <button onClick={()=> removeItem(item.id)}> Remove</button>
        </li>
       ))}
      </ul>
        <div>
        <button onClick={addItem}>Add</button>
      </div>
    </div>
    <div id='toggle-container'>
      <button id="toggle-button" onClick={handleVisibility}>{isVisible? "Hide": "Show"} message</button>
     {isVisible && <p id='message'> I love Coding!</p>}
    </div>
    </>
  )
}

export default App
