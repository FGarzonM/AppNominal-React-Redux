import React from 'react'
import { Redirect,Route } from 'react-router-dom'


export const PublicRouter = ({log,component: Component,...resto}) => {
    return (
        <div>
            <Route {...resto} component={
                (props) => log ?  <Redirect to='/' /> : <Component {...props} /> 
            } />
        </div>
    )
}
