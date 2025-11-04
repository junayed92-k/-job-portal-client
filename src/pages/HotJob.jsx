import React, { useEffect, useState } from 'react';
import JobCard from './JobCard';
import { div } from 'motion/react-client';

const HotJob = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/jobs')
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(err => console.error('Error loading jobs:', err));
  }, []);

  return (
    <div className='mt-12 mb-6'>
        <h2 className='text-4xl mb-6 font-extralight'>Hot Jobs of the Day</h2>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
      {jobs.map(job => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
    </div>
  );
};

export default HotJob;
