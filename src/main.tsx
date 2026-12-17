import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { StorageSyncProvider } from './app/providers/StorageSyncProvider'
import { router } from './app/router'
import './app/styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StorageSyncProvider>
      <RouterProvider router={router} />
    </StorageSyncProvider>
  </StrictMode>,
)
