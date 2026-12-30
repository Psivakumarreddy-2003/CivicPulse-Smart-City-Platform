import {createContext,useContext,useEffect,useState} from 'react';
const C=createContext(null);
export function ThemeProvider({children}){const [theme,setTheme]=useState(()=>localStorage.getItem('civic_theme')||'light');useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('civic_theme',theme)},[theme]);return <C.Provider value={{theme,toggleTheme:()=>setTheme(t=>t==='light'?'dark':'light')}}>{children}</C.Provider>}
export const useTheme=()=>useContext(C);