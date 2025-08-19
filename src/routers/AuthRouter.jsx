import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom'
import LoginScreen from '../pages/LoginScreen'
import RegisterScreen from '../pages/RegisterScreen'


const AuthRouter = () => {
    return (
        <Router>
            <Switch>
                <Route exact path="/auth/login" component={LoginScreen} />
                <Route exact path="/auth/register" component={RegisterScreen} />

                <Redirect to='/auth/login'/>
            </Switch>
        </Router>
    )
}

export default AuthRouter