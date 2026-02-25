import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Outlet } from 'react-router-dom';
import HomePage from ;
import PriceChecker from './PriceChecker';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />}
          />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route> </Routes> </Router>
  );
};
const Layout = () => {
  return (<div> <nav> <ul> <li>
    <Link to="/">Home</Link> </li> <li>
      <Link to="/price-checker">Price Checker</Link>
    </li>
  </ul>
  </nav> <Outlet />
  </div>

  );
};
export default App