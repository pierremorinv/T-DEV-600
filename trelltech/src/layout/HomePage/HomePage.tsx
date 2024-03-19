import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Menu from "../Menu/Menu";
import Board from "../../components/Board/Board";

export default function HomePage() {
  return (
    <Router>
      <div>
        <Menu />
        <Routes>
          <Route path="/board/:shortLink" element={<Board />} />
        </Routes>
      </div>
    </Router>
  );
}
