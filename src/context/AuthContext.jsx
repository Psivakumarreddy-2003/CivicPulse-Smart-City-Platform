import { createContext, useContext, useMemo, useState } from 'react';
import { list } from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({children}) {
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('civic_user')||sessionStorage.getItem('civic_user'))}catch{return null}});
 const login=async(email,password,remember=true)=>{const users=await list('users');const found=users.find(u=>u.email.toLowerCase()===email.toLowerCase()&&u.password===password);if(!found)throw new Error('Invalid email or password.');const safe={id:found.id,name:found.name,email:found.email,role:found.role};setUser(safe);if(remember)localStorage.setItem('civic_user',JSON.stringify(safe));else sessionStorage.setItem('civic_user',JSON.stringify(safe));return safe};
 const register=async(name,email,password)=>{const users=await list('users');if(users.some(u=>u.email.toLowerCase()===email.toLowerCase()))throw new Error('Email already registered.');const created=await (await import('../services/api')).create('users',{name,email,password,role:'citizen'});const safe={id:created.id,name:created.name,email:created.email,role:created.role};setUser(safe);localStorage.setItem('civic_user',JSON.stringify(safe));return safe};
 const logout=()=>{setUser(null);localStorage.removeItem('civic_user');sessionStorage.removeItem('civic_user')};
 const value=useMemo(()=>({user,login,register,logout}),[user]);return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext);