import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import NavBar from './components/navbar';


function App() {
  return (
    <Router>
      <NavBar />
      {/* <Route path='path' component={component}/> */}
      
    </Router>
    
  );
}
export default App; 