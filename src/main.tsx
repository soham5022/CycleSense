import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { WorkspaceBoundary } from './Profile'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WorkspaceBoundary><App /></WorkspaceBoundary>
  </StrictMode>,
)
