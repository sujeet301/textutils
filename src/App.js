import "./App.css";
import About from "./components/About";
import Alert from "./components/Alert";
import Navebar from "./components/Navebar";
import TextForm from "./components/TextForm";
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
const [mode, setMode] = useState('light'); // Whether dark mode is enabled or not 
const [alert, setAlert] = useState(null);

const showAlert = (message, type) =>{
  setAlert({
    msg: message,
    type: type
  })
  setTimeout(() => {
    setAlert(null);
  }, 1500);
} 


const togglemode = () =>{
  if(mode === 'light'){
    setMode('dark');
    document.body.style.backgroundColor = '#363738ff';
    showAlert("Dark mode has been enabled", "success");
    document.title = "Textutils - Dark Mode";
  }
  else{
    setMode('light');
    document.body.style.backgroundColor = 'white';
    showAlert("Light mode has been enabled", "success");
    document.title = "Textutils";
  }
} 
  return (
    <>
      <Router>
      <Navebar title="Textutils" mode={mode} togglemode={togglemode} />
      <Alert alert={alert} />
        <Routes>
          <Route exact path="/" element={
            <TextForm showAlert={showAlert} heading="Enter your text to analyze" mode={mode} />
            } />
          <Route exact path="/about" element={<About mode={mode} />} />
        </Routes>
      </Router>

      

      
    </>
  );
}

export default App;
