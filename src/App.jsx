import React, { useState } from 'react'
import './App.css'
const App = () => {
const [todo,setTodo]=useState('')
const [todos, setTodos] = useState([])
  

const add=()=>{
 setTodos([
      ...todos,
      { id: Date.now(), text: todo }
    ])
setTodo('')
}

const del =(id)=>{
  let newtodos=todos.filter(item=>{
    return item.id!==id
  });
  setTodos(newtodos)
}
const edit=(id) => { 
  let t=todos.filter(i=>i.id===id)
  setTodo(t[0].text)
   let newtodos=todos.filter(item=>{
    return item.id!==id
  });
  setTodos(newtodos)
 }



  return (
  <div className="app">
    <h2 className="title">📝 Todo App</h2>

    <div className="input-box">
      <input
        type="text"
        value={todo}
        placeholder="Enter a todo..."
        onChange={(e) => setTodo(e.target.value)}
      />
      <button onClick={add}>Add</button>
    </div>

    <div className="todo-list">
      {todos.map(item => (
        <div className="todo-item" key={item.id}>
          <span>{item.text}</span>
          <div className="actions">
            <button className="edit" onClick={() => edit(item.id)}>Edit</button>
            <button className="delete" onClick={() => del(item.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  </div>
)

}

export default App