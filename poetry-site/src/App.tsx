import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Poem from "./pages/Poem";
import Layout from "./components/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/poem/:slug" element={<Poem />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}