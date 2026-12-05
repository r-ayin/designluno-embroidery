import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import { Privacy } from '../pages/Legal'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <Privacy /> }
createRoot(document.getElementById('root')!).render(<App />)
