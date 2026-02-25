import React, { useEffect } from 'react';

const HomePage = () => {
    useEffect(() => { document.title = "Home"; }, []);
    return (
        <div>
            <h2>Home Page</h2>
            <p> This page explains: </p>
            <ul>
                <li>
                    <strong>Conditional Rendering:</strong> Showing/hiding content based on conditions. </li>
                <li> <strong>UseEffect:</strong> Performing side effects in functional components. </li>
                <li> <strong>Routing components:</strong> BrowserRouter, Routes, Route, Link. </li>
            </ul>
        </div>
    );
};
export default HomePage;