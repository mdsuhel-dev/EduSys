import { Toaster } from "sonner";
import { Routes, Route } from "react-router";

import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import Signup from "./pages/Signup.tsx";


export default function App() {
  return (
    <div>
      {/* richColors gives automatic green for success and red for errors */}
      <Toaster position="top-right" richColors />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

      </Routes>
      
    </div>
  )
}
