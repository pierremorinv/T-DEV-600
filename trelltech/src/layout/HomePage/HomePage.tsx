import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Board from "../../components/Board/Board";
import Header from "../Header/Header";

export default function HomePage() {
  return (
    <Router>
      <div>
        <Header />
        <Routes>
          <Route path="/board/:shortLink" element={<Board />} />
        </Routes>
      </div>
    </Router>
  );
}
