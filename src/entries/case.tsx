import { createRoot } from 'react-dom/client'
import '../styles/index.css'
import CaseDetail from '../pages/CaseDetail'
import { useBoot } from '../components/Ornaments'
const slug = document.getElementById('root')!.dataset.slug!
function App() { useBoot(); return <CaseDetail slug={slug} /> }
createRoot(document.getElementById('root')!).render(<App />)
