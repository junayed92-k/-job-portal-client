import React from 'react';
import Banner from './Banner';
import HotJob from './HotJob';
import AnimationExample from './AnimationExample';
import InfoTooltip from './InfoTooltip';


const Home = () => {


    return (
        <div>
           <Banner></Banner>
           <AnimationExample></AnimationExample>
           <InfoTooltip></InfoTooltip>
           <HotJob></HotJob>
          
           <div className='divider'></div>
        </div>
    );
};

export default Home;