import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './graph/graph.css'
import Graphlandingpage from './graph/graphlandingpage'
import { BrowserRouter, Route ,Routes} from 'react-router-dom'
import Graphchart from './graph/graphchart'
import Piechart from './graph/piechart'
import Barchart from './graph/barchart'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <Routes>
         <Route path='/'   element= {<Graphlandingpage/>}/>
         <Route path='/graphchart'   element= {<Graphchart/>}/>
         <Route path='/piechart'   element= {<Piechart/>}/>
          <Route path='/barchart'   element= {<Barchart/>}/>
      </Routes>
     </BrowserRouter>
      
  </StrictMode>,
)
