import { BrowserRouter, Route, Routes } from "react-router-dom"

import AddUser from "../components/User/AddUser"
import UpdateUser from "../components/User/UpdateUser"
import UserList from "../components/User/UserList"
import Login from "../components/Login"
import Register from "../components/Register"

function AppRoute() {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/add-user" element={<AddUser/>}/>
        <Route path="/update-user/:id" element={<UpdateUser/>}/>
        <Route path="/user-list" element={<UserList/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default AppRoute