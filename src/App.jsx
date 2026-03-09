import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import AssetDetail from './pages/AssetDetail';
import Learn from './pages/Learn';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Explore from './pages/Explore.jsx';

export default function App() {
  return (
    <Router>
      <Routes>

        {/* These pages get the Navbar + Footer from Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="learn" element={<Learn />} />
          <Route path="asset/:id" element={<AssetDetail />} />
        </Route>

        {/* These pages are standalone — no Navbar, no Footer */}
        <Route path="signin" element={<SignIn />} />
        <Route path="signup" element={<SignUp />} />

      </Routes>
    </Router>
  );
}