import { createStore, combineReducers, compose, applyMiddleware } from 'redux';
import {thunk} from 'redux-thunk';
import { authReducer } from '../reducer/authReducer';
import { nominaReducer } from '../reducer/nominaReducer';


const reducers = combineReducers({
    auth: authReducer,
    nomina: nominaReducer
})
const composeEnhancers = (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

export const store = createStore(reducers,composeEnhancers(applyMiddleware(thunk)));