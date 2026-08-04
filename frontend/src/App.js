import './App.css';
import Alltasks from './pages/Alltasks';
import Home from './pages/Home';
import {Routes,Route, useNavigate} from "react-router-dom";
import ImportantTasks from './pages/ImportantTasks';
import Completedtasks from './pages/Completedtasks';
import Incompletetasks from './pages/Incompletetasks'
import Signup from './pages/Signup';
import Login from './pages/Login';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { authActions } from './store/auth';
function App() {
  const navigate=useNavigate();
  const isLoggedIn=useSelector((state)=>state.auth.isLoggedIn);
  const dispatch=useDispatch();
  useEffect(()=>{
    if(localStorage.getItem("id") && localStorage.getItem("token")){
      dispatch(authActions.login());
    }else if (isLoggedIn===false){
      navigate("/signup");
    }

  },[]);
  return (
    <div className="bg-gray-900 text-white h-screen p-2 relative">
        <Routes>
          <Route exact path="/" element={<Home/>}>
            <Route index element={<Alltasks/>}/>
            <Route path="/importantTasks" element={<ImportantTasks/>}/>
            <Route path="/completeTasks" element={<Completedtasks/>}/>
            <Route path="/incompleteTasks" element={<Incompletetasks/>}/>
          
          </Route>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>

          

          
        </Routes>
      
     
    </div>
  );
}

export default App;
