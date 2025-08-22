
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Route, Routes} from 'react-router-dom'
import Login from './pages/login'
import Dash from './pages/dashboard'
import About from './pages/about'
import View from './pages/viewuser'
import Home from "./pages/Home"
import Adduser from './pages/adduser'
import { useState } from 'react'
import Hook1 from './pages/hook1'
import Hook2 from './pages/hook2'
import Edituser from './pages/edituser'
import Hook3 from './pages/hook3'
import Hook4 from './pages/hook4'
import ProtectedRoutes from './context/protectedRoutes[1]'
import Userdash from './pages/user/userdashboard'

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
    <Routes>
      <Route path="/" element={ <Login /> } />   
      <Route path="/dash" element={ 
        <ProtectedRoutes userRole="admin">
          <Dash/>
          </ProtectedRoutes> } >   
      <Route path="home" element={ <Home /> } />   
      <Route path="about" element={ <About /> } />   
      <Route path="adduser" element={ <Adduser /> } />   
      <Route path="viewuser" element={ <View /> } />   
      <Route path="edituser/:uid" element={ <Edituser/> } />   
      </Route>

       <Route path="/userdash" element={ 
        <ProtectedRoutes userRole="user">
          <Userdash />
          </ProtectedRoutes> } >   
        
      </Route>
       {/* <Route path ="/demo/:nm" element = {<RouteDemo />} /> */}
       <Route path ="/hook1" element = {<Hook1 />} />
       <Route path ="/hook2" element = {<Hook2 />} />
       <Route path ="/hook3" element = {<Hook3 />} />
       <Route path ="/hook4" element = {<Hook4 />} />
     </Routes>
    </>
  )
}

export default App
