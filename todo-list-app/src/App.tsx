
import { Link, Outlet } from '@tanstack/react-router'

// App is the root layout component defining the structure that contains all the pages
function App() {
  return (
    <>
      <div>
        <header>
          <nav>
            <Link to="/">Home page Link</Link>
            |
            <Link to="/todo">Todo page Link</Link>
          </nav>
        </header>
        <h1> My Todo List App</h1>
        <Outlet /> {}
      </div>
      
    </>
  )
}

export default App
