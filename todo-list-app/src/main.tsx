import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { router } from "./router"
import { RouterProvider } from '@tanstack/react-router'
import './index.css'

// The app renders according to the router tree
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
