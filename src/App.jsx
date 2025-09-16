import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../src/assets/Pages/Home/Home.jsx';
import Detail from '../src/assets/Pages/Detail/Detail.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
