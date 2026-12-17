
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Rootlayout from './components/layout/Rootlayout'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Contact from './components/pages/Contact'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Rootlayout />}>
          <Route index element={<Home />} />
          <Route path='/about' element={<About/>}/>
           <Route path='contact' element={<Contact />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
