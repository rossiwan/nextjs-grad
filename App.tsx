// App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import PortfolioForm from "./components/Portfolio";
import PortfolioTable from "./components/table";
import PortfolioDetail from "./components/detail";

function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-800 text-white flex gap-4">
        <Link to="/">ฟอร์มนักศึกษา</Link>
        <Link to="/teacher">หน้าคณาจารย์</Link>
      </nav>
      <div className="p-4">
        <Routes>
          <Route path="/" element={<PortfolioForm />} />
          <Route path="/teacher" element={<PortfolioTable />} />
          <Route path="/detail/:id" element={<PortfolioDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
