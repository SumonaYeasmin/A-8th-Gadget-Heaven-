import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import router from './routes/Routes'
import { ContextProvider } from './Context/Context'
import { HelmetProvider } from 'react-helmet-async'

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <StrictMode>
      <ContextProvider>
        <RouterProvider router={router} />
      </ContextProvider>
    </StrictMode>
  </HelmetProvider>
)
