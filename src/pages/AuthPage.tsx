import { useNavigate } from 'react-router-dom'
import { ProfileForm } from '../Profile'
import { profile } from '../workspace'
import { Navigate } from 'react-router-dom'
export function AuthPage() {
  const navigate = useNavigate()
  if (profile()) return <Navigate to="/dashboard" replace />
  return <ProfileForm done={() => navigate('/dashboard', { replace: true })}/>
}
