import React from 'react'
import { BrowserRouter as Router, Switch } from 'react-router-dom'
import { AppScreen } from '../pages/AppScreen'
import AuthRouter from './AuthRouter';
import { useEffect, useState } from 'react'
import { auth } from '../firebase/confing-firebase'; // ya lo tienes exportado
import { onAuthStateChanged } from 'firebase/auth';
import { login } from '../actions/auth';
import { useDispatch } from 'react-redux';
import { PrivateRouter } from './PrivateRouter';
import { PublicRouter } from './PublicRouter';
import { loadData } from '../helpers/loadData';
import { leerRegistros } from '../actions/nominal';


const AppRouter = () => {

  const dispatch = useDispatch();

  const [log, setLog] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        dispatch(login(user.uid, user.displayName));
        setLog((prev) => prev !== true ? true : prev);
        const nominaData =  await loadData(user.uid)
        dispatch(leerRegistros(nominaData))
      } else {
        setLog((prev) => prev !== false ? false : prev);
      }
    });

    return () => unsubscribe(); // Limpia el listener al desmontar
  }, [dispatch]);

  return (
    <Router>
      <Switch>
        {/* <Route exact path='/login' component={AuthRouter}/>
        <Route exact path='/register' component={AuthRouter} /> */}
        <PublicRouter path="/auth" log={log} component={AuthRouter} />
        <PrivateRouter exact path='/' log={log} component={AppScreen} />
      </Switch>
    </Router>
  )
}

export default AppRouter