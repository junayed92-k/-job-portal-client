import React from 'react';
import { CiLocationOn } from 'react-icons/ci';
import { Link } from 'react-router';

const JobCard = ({ job }) => {
  const { title, jobType, category, _id, description, location, company, company_logo, requirements, salaryRange} = job;

  return (
    <div className="card bg-base-100 w-96 shadow-2xl shadow-indigo-200 text-left">
      <div className='flex gap-3'>
        <figure>
        <img
          className='size-16'
          src={company_logo || "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"}
          alt="logo"
        />
      </figure>
      <div>
        <h3 className='text-4xl'>{company}</h3>
        <h4 className='flex items-center gap-2'> <CiLocationOn /> {location}</h4>
      </div>
      </div>
      
      <div className="card-body">
        <h2 className="card-title">
          {title}
          <div className="badge badge-secondary">NEW</div>
        </h2>
        <p>Saplary: {salaryRange.min} - {salaryRange.max} {salaryRange.currency}</p>
        <p>{description}</p>
        <div className="card-actions ">
          {
            requirements.map((skill, index) =>   <div
               key={index}
               className="badge badge-outline"
               >{skill}</div>)
          }
        </div>
        <div className='card-actions justify-end'>
          <Link to={`/jobs/${job._id}`}>  <button className='btn btn-primary'>Show Details</button> </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
