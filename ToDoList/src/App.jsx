import { useState,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { MdEdit } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";
function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const firstRun = useRef(true);
  const [ShowFinished, setShowFinished] = useState(true)
  const toggleFinished=(e) => {
    setShowFinished(!ShowFinished)
  }
  
 
  const saveToLS=(params) => {
     if (firstRun.current) {
    firstRun.current = false;
    return; // skip saving on first render
  }
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  useEffect(() => {
    let todoString=localStorage.getItem("todos")
    if(todoString){
      let todos=JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    saveToLS()
  }, [todos])
  
  

  const handleEdit = (e,id) => {
    let t=todos.filter(i=>i.id===id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
    
  }
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
    
  }

  const handleAdd = () => {

    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id = e.target.name

    let index = todos.findIndex(item => {
      return item.id === id
    })

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    
  }



  return (
    <>
      <Navbar />

      <div className="mx-3 lg:container lg:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] lg:w-1/2">
        <h1 className="font-bold text-center text-xl">iTask - Manage your todos at one place</h1>

        <div className="addTodo flex flex-col gap-4">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input type="text" name={todo.id} id="" className='w-full rounded-full px-5 py-2' onChange={handleChange} value={todo} />
          <button onClick={handleAdd}   disabled={todo.length<3} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md '>Add</button>
        </div>

        <input type="checkbox" onChange={toggleFinished} name="" id="" checked={ShowFinished}/> Show Finished
        <h2 className="text-xl font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>
          }
          {todos.map((item) => {
            return (ShowFinished || !item.isCompleted) && <div key={item.id} className="todo flex lg:min-w-1/2 justify-between my-3">
              <div className='flex items-center gap-5'>
                <input type="checkbox" name={item.id} id="" checked={item.isCompleted} onChange={handleCheckbox} />

                <div className={!item.isCompleted ? "" : "line-through"}>
                  {item.todo}
                </div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e)=>handleEdit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-lg mx-6 '><MdEdit /></button>

                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-1 r'><MdDeleteForever /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
