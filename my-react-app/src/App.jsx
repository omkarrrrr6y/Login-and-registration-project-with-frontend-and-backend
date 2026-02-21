import { BrowserRouter,  Route, Router, Routes } from "react-router-dom"
import Register from "./Register"
import Login from "./Login"
import Users from "./Users"
import Home from "./Home"



function App() {

  return (
  
    <BrowserRouter>

  <Routes>
        <Route path="/" element={<Home/>} ></Route>

    <Route path="register" element={<Register/>} ></Route>
   <Route path="login" element={<Login/>} ></Route>
<Route path="users" element={<Users/>}></Route>
  </Routes>

   </BrowserRouter>
    
  )
}

export default App
