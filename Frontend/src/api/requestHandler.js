// Only write jsvascript syntax that does local storage manipulation
//you can as well write the authGuard function here as well.

export function storeAuth(auth){
    localStorage.setItem('AUTH_DATA', JSON.stringify(auth));
}

export function getAuth(){
   return localStorage.getItem("AUTH_DATA") 
     ? JSON.parse(localStorage.getItem("AUTH_DATA")) 
     : null;   
}

export function storeToken(token){
    localStorage.setItem('NAILAND_TOKEN', token)
}

export function storeAccessToken(tokenKey, token){
    localStorage.setItem(tokenKey, token)
}

export function getStoredToken (){
    const t = localStorage.getItem('NAILAND_TOKEN') || localStorage.getItem('USER_TOKEN') || localStorage.getItem('token');
    try { return t && t.startsWith('"') && t.endsWith('"') ? JSON.parse(t) : t; } catch { return t; }
}

export function getAccessToken (tokenKey){
    return localStorage.getItem(tokenKey);
}

export function removeToken (){
    return localStorage.removeItem('NAILAND_TOKEN');
}

// export function removeToken (tokenKey){
//     return localStorage.removeItem(tokenKey);
// }

export function clearDb (){
     localStorage.clear()
}

