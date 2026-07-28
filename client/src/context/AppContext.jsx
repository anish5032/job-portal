import { useState,useContext,createContext, useEffect } from "react"
import {useNavigate} from "react-router-dom"
import { jobsData } from "../assets/assets"

export const AppContext= createContext() 

export const AppContextProvider=(props)=>{

    const [user,setUser]=useState(null)
    const navigate=useNavigate();
    const [searchFilter,setSearchFilter]=useState({
        title:'',
        location:''
    })
    const [isSearched,setIsSearched]=useState(false)
    const [jobs,setJobs]=useState([])

    const fetchJobs=async ()=>{
        setJobs(jobsData)
    }

    useEffect(()=>{
        fetchJobs()
    },[])

    const values={
        user,setUser,navigate,
        searchFilter,setSearchFilter,
        isSearched,setIsSearched,
        jobs,setJobs
    }


    return (<AppContext.Provider value={values}>
        {props.children}
    </AppContext.Provider>)
}

// export const 