import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import GameStore from './pages/GameStore';
import Items from './pages/Items';
import BuyRobux from './pages/BuyRobux';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="catalogo" element={<Catalog />} />
          <Route path="catalogo/:gameId" element={<GameStore />} />
          <Route path="items" element={<Items />} />
          <Route path="comprar-robux" element={<BuyRobux />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
