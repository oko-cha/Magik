import { useState } from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Nav from './components/nav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav/>
      <Router>
        <Routes>
          <Route path='/' element={<nav />}  />
        </Routes>
      </Router>
    </>
  )
}

export default App
