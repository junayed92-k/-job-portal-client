import React, { Suspense, use } from 'react';
import ApplicationStats from './ApplicationStats';
import ApplicationsList from './ApplicationsList';

import { AuthContext } from '../../contexts/AuthContext';
import useApplicationApi from '../../api/useApplicationApi';



const MyApplications = () => {

const {user} = use(AuthContext);
const { myApplicationsPromise } = useApplicationApi();



    return (
        <div>
            <ApplicationStats></ApplicationStats>
            <Suspense fallback={'loading your applications'}>
                <ApplicationsList
                myApplicationsPromise={myApplicationsPromise(user?.email)}
                ></ApplicationsList>
            </Suspense>
        </div>
    );
};

export default MyApplications;