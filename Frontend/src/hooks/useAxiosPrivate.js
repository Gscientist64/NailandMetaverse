
import { useEffect } from 'react'
import axiosInstance from '../api/axiosInstance'
import useRefreshToken from './useRefreshToken'
import { clearDb, getAccessToken, getStoredToken } from '../api/requestHandler'
import { useNavigate } from 'react-router-dom'
import { Paths } from '../utilities/path'

const useAxiosPrivate = () => {
    const { refresh } = useRefreshToken();
    const navigate = useNavigate();
//This hook should be called on all requests
    useEffect(()=>{

        const requestInterceptor = axiosInstance.interceptors.request.use(
            (config)=>{
                //This checks if the user is not authorized and add authorization to their request.
                if(!config.headers['Authorization']){
                    const token = getAccessToken    ();
                    config.headers.set('Authorization', `Bearer ${token}`)
                }
                return config; 
            }, (error)=> Promise.reject(error)
        )

        const responseInterceptor = axiosInstance.interceptors.response.use(
            response => response,
            async (error)=>{
                const previousRequest = error?.config; //This get the error response from the initial request sent
                if(error?.response?.status === 403 && !previousRequest.sent){
                    previousRequest.sent = true; //This resend the request just once.
                    const newToken = await refresh();
                    previousRequest.headers['Authorization'] = `Bearer ${newToken}`;
                    return axiosInstance(previousRequest);
                }else{
                    if(error?.response?.status === 401){
                        //set a message of token expired
                        clearDb();
                        navigate(`auth/${Paths.LOGIN_ROUTE}`);
                    }
                }
                return Promise.reject(error);
            }
        )

        return()=>{
            axiosInstance.interceptors.response.eject(responseInterceptor);
            axiosInstance.interceptors.request.eject(requestInterceptor)
        }
    },[refresh])
  return axiosInstance;
}

export default useAxiosPrivate