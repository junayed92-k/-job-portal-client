import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Building2 } from 'lucide-react';
import { Link } from 'react-router';

const JobDetails = () => {
  const {
    title,
    company,
    jobType,
    category,
    _id,
    description,
    location,
    company_logo,
    requirements,
    salaryRange,
  } = useLoaderData();

  return (
    <div className="max-w-5xl mx-auto my-12 p-6 bg-white rounded-2xl shadow-lg">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <img
          src={company_logo}
          alt={company}
          className="w-32 h-32 object-contain rounded-xl border"
        />
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-2">{title}</h2>
          <p className="text-lg text-gray-600 flex items-center gap-2">
            <Building2 size={18} /> {company}
          </p>
          <p className="text-gray-500 mt-1">
            <span className="font-medium">Category:</span> {category} •{' '}
            <span className="font-medium">Type:</span> {jobType}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t my-6"></div>

      {/* Job Info Section */}
      <div className="space-y-4 text-gray-700">
        <p className="flex items-center gap-2 text-lg">
          <MapPin className="text-blue-500" size={20} />
          <span>{location}</span>
        </p>

        <p className="flex items-center gap-2 text-lg">
          <DollarSign className="text-green-500" size={20} />
        <p>Salary: {salaryRange.min} - {salaryRange.max} {salaryRange.currency}</p>
        </p>

        <p className="mt-4 leading-relaxed text-left">
          <span className="font-semibold text-gray-800">Job Description:</span>{' '}
          {description}
        </p>

        <div className="mt-6">
          <h3 className="text-2xl font-semibold mb-3">Requirements</h3>
          <ul className="list-disc list-inside space-y-1 pl-32">
            {requirements &&
              requirements.map((req, index) => (
                <li key={index} className="text-gray-600">
                  {req}
                </li>
              ))}
          </ul>
        </div>
      </div>
            
      {/* Apply Button */}
      <div className="mt-10 text-center">
        <Link to={`/jobApply/${_id}`}>
         <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-all duration-200">
          Apply Now
        </button>
        </Link>
       
      </div>
    </div>
  );
};

export default JobDetails;
