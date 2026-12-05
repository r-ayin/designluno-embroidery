import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import Home from '../pages/Home'
import { useBoot } from '../components/Ornaments'

function App() {
  useBoot()
  return <Home />
}

createRoot(document.getElementById('root')!).render(<App />)
