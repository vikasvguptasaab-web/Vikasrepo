import React from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './Home';
import Menu from "./Menu";
import Contactus from "./Contactus";

class Star extends React.Component{
    render()
{
    return  (
        <div>
            <BrowserRouter>
                    
                            
                                <Link className="nav-link" to="/">Home</Link>
                        

                                <Link className="nav-link" to="/Menu">Menu</Link>
                                <Link className="nav-link" to="/Contactus">Contactus</Link>
                            
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/Menu" element={<Menu/>}/>
                    <Route path="/Contactus" element={<Contactus/>}/>
                </Routes>
            
            </BrowserRouter>
         </div>
    )



}
}
export default Star;