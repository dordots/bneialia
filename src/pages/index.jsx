import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import Home from "./Home";

import Join from "./Join";

import Quiz from "./Quiz";

import TeacherApplication from "./TeacherApplication";

import Videos from "./Videos";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Dashboard: Dashboard,
    
    Home: Home,
    
    Join: Join,
    
    Quiz: Quiz,
    
    TeacherApplication: TeacherApplication,
    
    Videos: Videos,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Dashboard />} />
                
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Join" element={<Join />} />
                
                <Route path="/Quiz" element={<Quiz />} />
                
                <Route path="/TeacherApplication" element={<TeacherApplication />} />
                
                <Route path="/Videos" element={<Videos />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}