
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

import "./App.css";

function ComingSoon({ title }) {
  return (
      <div className="coming-soon">
        <h2>{title}</h2>
        <p>This section will be available soon.</p>
      </div>
  );
}

function App() {
  return (
      <BrowserRouter>
        <div className="app">
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />

              <Route
                  path="/service-types"
                  element={<ComingSoon title="Service Types" />}
              />

              <Route
                  path="/stands"
                  element={<ComingSoon title="Stands" />}
              />

              <Route
                  path="/customers"
                  element={<ComingSoon title="Customers" />}
              />

              <Route
                  path="/riders"
                  element={<ComingSoon title="Riders" />}
              />

              <Route
                  path="/ride-requests"
                  element={<ComingSoon title="Ride Requests" />}
              />

              <Route
                  path="/feedbacks"
                  element={<ComingSoon title="Feedback" />}
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  );
}

export default App;
