import React from 'react'
import { assets } from '../assets/assets'

const JobCard = ({job}) => {
  return (
    <div>
        <div>
            <img src={assets.company_icon} alt="" />
        </div>
        <h4>{job.title}</h4>
        <div>
            <span>{job.location}</span>
            <span>{job.label}</span>
        </div>
        <p dangerouslySetInnerHTML={}>{job.description}</p>
    </div>
  )
}

export default JobCard
