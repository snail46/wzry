import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import EquipmentList from './pages/EquipmentList';
import EquipmentDetail from './pages/EquipmentDetail';
import HeroList from './pages/HeroList';
import HeroDetail from './pages/HeroDetail';
import TierList from './pages/TierList';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="equipment" element={<EquipmentList />} />
        <Route path="equipment/:id" element={<EquipmentDetail />} />
        <Route path="heroes" element={<HeroList />} />
        <Route path="heroes/:id" element={<HeroDetail />} />
        <Route path="tier-list" element={<TierList />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
