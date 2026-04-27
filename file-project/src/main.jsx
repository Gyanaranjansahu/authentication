import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Data from './assets/context/context.jsx'
import { BrowserRouter } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
       <Data>
      <App />
    </Data>
    </BrowserRouter>
)
