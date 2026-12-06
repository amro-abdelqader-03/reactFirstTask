import React from 'react'
import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";
import Create from "./components/Create";
import Edit from "./components/Edit";
import Home from "./components/Home";
import './App.css'
import Header from './components/Header';

function App() {

  return (
    <div className='App'>
      <Header />
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route
            path='/create'
            element={<Create />}
          />
          <Route
            path='/edit/:id'
            element={<Edit />}
          />
        </Routes>
      </Router>
    </div>
  )
}

export default App
