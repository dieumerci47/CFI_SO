import Home from '@/pages/accueil';
import Notification from '@/pages/notification';
import Profil from '@/pages/profil';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SignIn from '@/auth/signIn';
import Login from '@/auth/login';
import Navbar from '@/pages/navBar';
import { useLocation } from 'react-router-dom';
// import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { supabase } from '@/supabase/supabase';
import { useContext } from 'react';
import UidContext from '@/components/AppContext';



const ProtectedRoutes=({children})=>{
  const uid=useContext(UidContext)
  // console.log(uid);
  
  const location=useLocation();
  const getUser=async()=>{
    const user=await supabase.auth.getSession()
/*     console.log(user);
    console.log(user.data.session.access_token); */
   return user.data.session.access_token
  }
  getUser()
 if(!uid)
  return(<Navigate
         to={`/login?redirectTo=${encodeURIComponent(location.pathname)}`}
 replace/>)
  return children;
}

const AuthRoutes = ({ children }) => {
  const uid = useContext(UidContext);
  if (uid) {
    return <Navigate to="/app" replace />;
  }
  return children;
};
const AppContent=()=>{
  const location=useLocation()
  const hideNavbar = location.pathname === '/login' || location.pathname === '/signin';
    return ( <>  {!hideNavbar && <Navbar/>}
      <Routes>
        <Route path='/app' element={<ProtectedRoutes>
          {/* <Home/>; */}
          <Outlet/>
        </ProtectedRoutes>}>
        <Route index element={<Home />} />
        {/* <Route exact path="" element={<Home />} /> */}
        <Route path="notification" element={<Notification />} />
        <Route path="profil" element={<Profil />} />

        </Route>
        <Route path="/signin" element={<AuthRoutes><SignIn /></AuthRoutes>} />
        <Route path="/login" element={<AuthRoutes><Login /></AuthRoutes>} />
        <Route path="/" element={<Navigate to={useContext(UidContext) ? "/app" : "/login"} replace />} />
      </Routes>
 
    </> );
}
const AppRoutes = () => {
  // const userData=useSelector((state)=>state.userReducer)
/*   const getUser=async()=>{
    const user=await supabase.auth.getSession()
    console.log(user);
    console.log(user.data.session.access_token);
   return user.data.session.access_token
  }
  getUser()
 */

    return ( <>
    <Router>
      <AppContent />
    </Router>
    </> );
}
 
export default AppRoutes;