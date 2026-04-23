import { useState,useContext,createContext } from "react"
import {useNavigate} from "react-router-dom"

export const AppContext= createContext() 

export const AppContextProvider=(props)=>{

    const [user,setUser]=useState(null)
    const navigate=useNavigate();
    const values={user,setUser,navigate}

    return (<AppContext.Provider value={values}>
        {props.children}
    </AppContext.Provider>)
}

// export const 