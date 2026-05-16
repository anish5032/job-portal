import { useState,useContext,createContext } from "react"
import {useNavigate} from "react-router-dom"

export const AppContext= createContext() 

export const AppContextProvider=(props)=>{

    const [user,setUser]=useState(null)
    const navigate=useNavigate();
    const [searchFilter,setSearchFilter]=useState({
        title:'',
        location:''
    })
    const [isSearched,setIsSearched]=useState(false)

    const values={
        user,setUser,navigate,
        searchFilter,setSearchFilter,
        isSearched,setIsSearched,
    }

    return (<AppContext.Provider value={values}>
        {props.children}
    </AppContext.Provider>)
}

// export const 