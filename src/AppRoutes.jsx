import { Routes, Route } from 'react-router'
import SelfRegistrationIndex from './modules/self-registration'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SelfRegistrationIndex />} />
    </Routes>
  )
}
