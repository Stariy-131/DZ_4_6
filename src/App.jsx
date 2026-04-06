import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Register } from "./components/pages/Register"
import { Login } from "./components/pages/Login"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/page" element={<h1>User Page</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
