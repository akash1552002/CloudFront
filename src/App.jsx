// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Read from "./component/Read";
import Create from "./component/Create";

// eslint-disable-next-line react-refresh/only-export-components

function App() {

  return (
      <Router>
        <Routes>
          <Route path="/" element={<Read />} />
          <Route path="/create" element={<Create />} />
        </Routes>
      </Router>
  );
}

export default App;
