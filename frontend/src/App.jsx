import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import AreaDetail from './pages/AreaDetail'
import MappingMode from './pages/MappingMode'
import SearchPage from './pages/SearchPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/areas/:id" element={<AreaDetail />} />
        <Route path="/areas/:id/map" element={<MappingMode />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </Layout>
  )
}
