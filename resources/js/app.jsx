import './bootstrap';
import "../css/app.css";
import React from "react"
import ReactDOM from 'react-dom/client'; 
import {BrowserRouter , Routes , Route} from 'react-router-dom';       
import Home from './components/tasks/Tasks';
import Create from './components/tasks/Create';
import Edit from './components/tasks/Edit';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './components/About';
ReactDOM.createRoot(document.getElementById('app')).render( 
 
 <div className="flex flex-wrap">
  <div className="w-full">
    <BrowserRouter >
    <Header />
    <Routes>

        <Route path='/' exact element={<Home />} />
        <Route path='/create' exact element={<Create />} />
        <Route path='/edit/:taskId' exact element={<Edit />} />
        <Route path='/about' exact element={<About />} />
    </Routes>
   { /* <Footer /> */} 
    </BrowserRouter>
  </div>
</div>

    
   
);

                                                        
                                                                                                