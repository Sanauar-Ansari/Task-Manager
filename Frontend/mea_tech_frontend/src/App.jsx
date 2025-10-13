import ProtectedRoute from '../ProtectedRoute'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Registration from './pages/Registration'
import { BrowserRouter,Routes,Route ,Navigate} from 'react-router-dom'


//test
function App() {
  const token = localStorage.getItem("token");

  return (
    <>
    <BrowserRouter>
    <Routes>
        {
          !token && (
            <>
              <Route path="/login" element={<Login />} />
               <Route path="/signup" element={<Registration />} />
              <Route path="/" element={<Login />} />
              <Route path="*" element={<Navigate to="/login"/>} /> 
            </>
          )
        }

           <Route element={<ProtectedRoute/>}>
           <Route path='/login' element={<Navigate to="/" />}/>
           <Route path='/signup' element={<Navigate to="/" />}/>
           <Route path='/' element={<Home/>}/>
          {/* Once the token is available then try to go on random page then it will take you to home page only */}
          <Route path="*" element={<Navigate to="/"/>} /> 
        </Route>
    
    </Routes>
    </BrowserRouter>
      
     
    </>
  )
}

export default App
