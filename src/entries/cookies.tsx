import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import { Cookies } from '../pages/Legal'
import { useBoot } from '../components/Ornaments'
function App() { useBoot(); return <Cookies /> }
createRoot(document.getElementById('root')!).render(<App />)
