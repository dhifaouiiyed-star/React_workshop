import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Destinations from './components/Destinations';
import About from './components/About';
import Contact from './components/Contact';
import Details from './components/Details';
import initialDestinations from './data/destinations';

// Scroll back to the top of the page on every navigation
function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
    const [destinations, setDestinations] = useState(initialDestinations);

    const addDestination = (destination) => {
        setDestinations([...destinations, destination]);
    };

    return (
        <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route
                        path="/destinations"
                        element={<Destinations destinations={destinations} onAdd={addDestination} />}
                    />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/destinations/:id" element={<Details destinations={destinations} />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
