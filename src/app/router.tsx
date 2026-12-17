import { createHashRouter, Navigate } from 'react-router-dom'
import { NotebookPage } from '@/pages/notebook'
import { NotebooksPage } from '@/pages/notebooks'
import { AppLayout } from './component/AppLayout'

export const router = createHashRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <NotebooksPage /> },
      { path: 'notebooks/:notebookId', element: <NotebookPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
