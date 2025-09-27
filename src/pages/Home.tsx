import { useEffect, useState } from "react";
import axios from "axios";

interface Todo {
  id: number;
  title: string;
  completed: boolean; 
}

const TEST_URL = "https://jsonplaceholder.typicode.com/todos";
const Home = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
      axios.get(`${TEST_URL}?_limit=5`)
        .then(response => setTodos(response.data))
        .catch(error => console.error('Error fetching todos:', error));
  }, []);

  return <div className="text-center">
    <h1 className="text-5xl font-bold">Home Page</h1>
    <p className="text-xl mt-2">Testing Axios & Typescript</p>
    <p className="text-xl mt-10">Todos from jsonplacehodler:</p>

    {todos.length ? todos.map((todo: Todo) => (
      <div key={todo.id} className="border p-4 m-2 flex justify-between gap-10">
        <p>{todo.title}</p>
        <p className={todo.completed ? 'text-blue-600' : 'text-red-400'}>{todo.completed ? 'Completed' : 'TODO'}</p>
      </div>
    )) : <p className="mt-4">Loading...</p>}
  </div>
}

export default Home