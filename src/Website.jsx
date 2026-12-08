import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './website/Container.css';
import Home from './website/Whome.jsx';
import Aboutus from './website/Aboutus.jsx';
import Gallery from './website/Gallery.jsx';
import Contactus from './website/Contactus2.jsx';
import Menu1 from './website/Menu1.jsx';
import Menu2 from './website/Menu2.jsx';
import Menu3 from './website/Menu3.jsx';
import Menu4 from './website/Menu4.jsx';
import Menu5 from './website/Menu5.jsx';
class Website extends React.Component{
    render()
{
    return  (
        <div>
            
            <div className="Container1">
            <img id="image" src="/o.jpeg" alt="Logo"/>
        </div>
        <BrowserRouter>
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div> 
                    <Link className="navbar-brand" to="">Onepiece</Link>
                     <div className="collapse navbar-collapse" id="navbarAltMarkup">
                        <div className="navbar-nav">
                            <Link className="nav-link" to="/">Home</Link>
                            <Link className="nav-link" to="/website/Gallery">Gallery</Link>
                            <Link className="nav-link" to="/website/Contactus2">Contactus</Link>
                            <Link className="nav-link" to="/website/Aboutus">Aboutus</Link>
                        </div>
                     </div>
                 </div>
            </nav>
          </div>
          <div className="menu">
            
                   <ul>
                     <li><Link className="nav-link" to="./website/Menu1">LUFFY</Link></li>
                     <li><Link className="nav-link" to="./website/Menu2">ZORO</Link></li>
                    <li><Link className="nav-link" to="./website/Menu3">USSAP</Link></li>
                     <li><Link className="nav-link" to="./website/Menu4">SANJHI</Link></li>
                      <li><Link className="nav-link" to="./website/Menu5">NAMI</Link></li>
                    </ul>

                </div>
            <div className="container2">      
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/website/Gallery" element={<Gallery/>}/>
                    <Route path="/website/Contactus2" element={<Contactus/>}/>
                    <Route path="/website/Aboutus" element={<Aboutus/>}/>
                    <Route path="/website/Menu1" element={<Menu1/>}/>
                    <Route path="/website/Menu2" element={<Menu2/>}/>
                    <Route path="/website/Menu3" element={<Menu3/>}/>
                    <Route path="/website/Menu4" element={<Menu4/>}/>
                    <Route path="/website/Menu5" element={<Menu5/>}/>
                </Routes>

                </div>
            </BrowserRouter>
        </div>
    )
}
}
export default Website;