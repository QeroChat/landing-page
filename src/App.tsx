import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import Conditions from './pages/Conditions';
import Recruitment from './pages/Recruitment';
import Changelog from './pages/Changelog';

function App() {
    return (
        <BrowserRouter>
            <ScrollManager />
            <Navbar />
            <main style={{ flex: 1 }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/conditions" element={<Conditions />} />
                    <Route path="/recruitment" element={<Recruitment />} />
                    <Route path="/changelog" element={<Changelog />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    );
}

export default App;