import React, { Suspense } from 'react';
import useAuth from '../../hooks/useAuth';
import MyPostedJobsList from './MyPostedJobsList';
import useJobApi from '../../api/useJobApi';

const MyPostedJobs = () => {

    const {user} = useAuth();
    const {jobsCreatedByPromise} = useJobApi();

    return (
        <div>
            <h2>My Posted Jobs: </h2>
            <Suspense>
                <MyPostedJobsList jobsCreatedByPromise={jobsCreatedByPromise(user.email, user.accessToken)}></MyPostedJobsList>
            </Suspense>
        </div>
    );
};

export default MyPostedJobs;