import React from 'react'
import { getAccessToken, getStoredToken } from '../../api/requestHandler'
import {Outlet, Navigate} from 'react-router-dom';
import { Paths } from '../../utilities/path';
const AuthGuard = () => {
  return (
    getAccessToken('USER_TOKEN') ? <Outlet/> : <Navigate to={`auth/${Paths.LOGIN_ROUTE}`}/>
  )
}

export default AuthGuard