import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import CasesList from '../pages/CasesList'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <CasesList /> }
createRoot(document.getElementById('root')!).render(<App />)
