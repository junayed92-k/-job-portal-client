import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddJob = () => {
  const { user } = useContext(AuthContext);

  const handleAddJob = e => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // porsess salary range data
    const {min, max, currency, ...newJob} = data;
    newJob.salaryRange = {min, max, currency}

    // porsess requirements
    const requirementsString = newJob.requirements;
    const requirementsDirty  = requirementsString.split(',');
    const requirementsCleen =  requirementsDirty.map(req => req.trim());
    newJob.requirements = requirementsCleen;

    // process responsibilities
    newJob.responsibilities = newJob.responsibilities.split(',').map(res => res.trim());

    newJob.status = "active";

    console.log(newJob)

    // save job to the database
    axios.post('http://localhost:3000/jobs', newJob)
    .then(res => {
        if(res.data.insertedId){
            Swal.fire({
                 position: "center",
                 icon: "success",
                 title: "This new job has been saved",
                 showConfirmButton: false,
                 timer: 1500
                    });
        }
        console.log(res);
    })
    .catch(error => {
        console.log(error);
    })

    
  };

  return (
    <div>
      <h2 className="text-4xl text-center py-6 font-bold">Please add a job</h2>

      <div className="flex justify-center items-center min-h-screen bg-base-100">
        <form onSubmit={handleAddJob} className="w-full max-w-md space-y-4">
          {/* Basic Info */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Basic Info</legend>

            <label className="label">Job Title</label>
            <input type="text" name="title" className="input w-full" placeholder="Job Title" required />

            <label className="label">Company</label>
            <input type="text" name="company" className="input w-full" placeholder="Company Name" required />

            <label className="label">Location</label>
            <input type="text" name="location" className="input w-full" placeholder="Company Location" required />

            <label className="label">Company logo</label>
            <input type="text" name="company_logo" className="input w-full" placeholder="Company Logo URL" required />
          </fieldset>

          {/* Job type */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Job Type</legend>
            <div className="filter flex flex-wrap gap-2">
              <label className="btn">
                <input type="radio" name="jobType" value="On-Site" /> On-Site
              </label>
              <label className="btn">
                <input type="radio" name="jobType" value="Remote" /> Remote
              </label>
              <label className="btn">
                <input type="radio" name="jobType" value="Hybrid" /> Hybrid
              </label>
            </div>
          </fieldset>

          {/* Job category */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Job Category</legend>
            <select name="category" defaultValue="" className="select w-full" required>
              <option value="" disabled>
                Pick a Category
              </option>
              <option>Engineering</option>
              <option>Marketing</option>
              <option>Finance</option>
            </select>
          </fieldset>

          {/* Application Deadline */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Application Deadline</legend>
            <input type="date" name="deadline" className="input w-full" required />
          </fieldset>

          {/* Salary Range */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Salary Range</legend>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div>
                <label className="label">Minimum Salary</label>
                <input type="text" name="min" className="input w-full" placeholder="Minimum Salary" required />
              </div>

              <div>
                <label className="label">Maximum Salary</label>
                <input type="text" name="max" className="input w-full" placeholder="Maximum Salary" required />
              </div>

              <div>
                <label className="label">Currency</label>
                <select name="currency" defaultValue="" className="select w-full" required>
                  <option value="" disabled>
                    Select a Currency
                  </option>
                  <option>BDT</option>
                  <option>USD</option>
                  <option>EUR</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Job Description */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Job Description</legend>
            <textarea className="textarea w-full" placeholder="Job Description" name="description" required></textarea>
          </fieldset>

          {/* Job Requirements */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Job Requirements</legend>
            <textarea className="textarea w-full" placeholder="Requirements (separate by comma)" name="requirements" required></textarea>
          </fieldset>

          {/* Job Responsibilities */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">Job Responsibilities</legend>
            <textarea className="textarea w-full" placeholder="Responsibilities (separate by comma)" name="responsibilities" required></textarea>
          </fieldset>

          {/* HR Info */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <legend className="fieldset-legend">HR Related Info</legend>

            <label className="label">HR Name</label>
            <input type="text" name="hr_name" className="input w-full" placeholder="HR Name" required />

            <label className="label">HR Email</label>
            <input
              type="email"
              name="hr_email"
              defaultValue={user?.email}
              className="input w-full"
              placeholder="HR Email"
              required
            />
          </fieldset>

          <input type="submit" className="btn my-6 w-full" value="Add Job" />
        </form>
      </div>
    </div>
  );
};

export default AddJob;
