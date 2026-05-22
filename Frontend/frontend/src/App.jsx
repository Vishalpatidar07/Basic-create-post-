import React from 'react'
import{BrowserRouter as Router,Routes,Route}from "react-router-dom"
import CreatePost from './pages/CreatePost'
import ShowPost from './pages/ShowPost'

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<h1>hello</h1>}/>
          <Route path='/post' element={<CreatePost/>}/>
          <Route path='/feed' element={<ShowPost/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
