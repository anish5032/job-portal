import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'

const ApplyJob = () => {
  const {id}=useParams();
  const [jobData,setJobData]=useState(null);
  const {jobs}=useContext(AppContext)

  const fetchJob = async () => {
    
  }

  return (
    <div>
        ApplyJob
    </div>
  )
}

export default ApplyJob
