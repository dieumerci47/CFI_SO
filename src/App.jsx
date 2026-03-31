import AppRoutes from './routes/routes';
import UidContext from "./components/AppContext";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getUser } from "./action/userActions";
import { supabase } from "./supabase/supabase";
function App() {
  const [uid, setUid] = useState(null);
  const dispatch = useDispatch();
  useEffect(()=>{
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setUid(session.user.id);
        dispatch(getUser(session.user.id));
      } else {
        setUid(null);
      }
    });

    // Cleanup subscription on unmount
    return () => subscription.unsubscribe();
  }, [dispatch]);
  return (
    <>
    <UidContext.Provider value={uid}>

        <AppRoutes />
    </UidContext.Provider>
    </>
  )
}

export default App
