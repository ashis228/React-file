import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function Home() {
    return <h2 style={{ marginTop: '30px', background: 'blue' }}>Welcom to the Home page</h2>
}
function About() {
    return <h2 style={{ marginTop: '30px', background: 'red' }}>Welcom to the About page</h2>
}
function Contact() {
    return <h2 style={{ marginTop: '30px', background: 'green' }}>Welcom to the Contact page</h2>
}
const RRD = () => {
    return (
        <BrowserRouter>  // its used to wrap the entire application and provides routing context to all components//
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Click a word to go to that page:</h2>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', fontSize: '24px' }}>
                    <Link to="/">Home</Link>  // its used to create links to different routes defined in the application//
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                <Routes>   // its used to define the routes for different components//
                  <Route path="/" element={<Home />} />  //its used to define a route for the Home component, when the path is "/" the Home component will be rendered//
                    <Route path="/about" element={<About />} /> // its used to define a route for the About component, when the path is "/about" the About component will be rendered//
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default RRD
