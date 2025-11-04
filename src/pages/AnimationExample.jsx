import React from "react";
import { Fade, Zoom, Slide } from "react-awesome-reveal";

const AnimationExample = () => {
  return (
    <div className="text-center p-10">
      <Fade>
        <h2 className="text-3xl font-bold mb-4">Fade Animation</h2>
      </Fade>

      <Zoom>
        <p className="text-xl mb-6">This text zooms in when visible!</p>
      </Zoom>

      <Slide direction="center">
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Slide In from Left
        </button>
      </Slide>


       <Fade delay={300} cascade damping={0.2}>
  <h2>Item 1</h2>
  <h2>Item 2</h2>
  <h2>Item 3</h2>
</Fade>


    </div>
  );
};

export default AnimationExample;
