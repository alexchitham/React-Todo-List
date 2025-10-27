
import { Link, Outlet } from '@tanstack/react-router'
import { TodoProvider } from './components/context/TodosContext'

// App is the root layout component defining the structure that contains all the pages
function App() {
  return (
    <TodoProvider>
      <div>
        <header>
          <nav>
            <Link className='page-link' to="/">Home page Link</Link>
            <Link className='page-link' to="/todo">Todo page Link</Link>
          </nav>
        </header>
        <h1> My Todo List App</h1>
        <Outlet /> { }
      </div>

    </TodoProvider>
  )
}

export default App
