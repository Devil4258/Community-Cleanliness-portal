import React from 'react';
import background_immage from '../../../assets/background.png';

import garbage from '../../../assets/garbage.jpg';
import illegalConstruction from '../../../assets/Illegal Construction.avif';
import brokenProperty from '../../../assets/Broken Public Property.avif';
import roadDamage from '../../../assets/Road Damage.jpg';

const Home = () => {
  return (
    <div
      className="hero min-h-screen flex flex-col justify-between"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.2)),
          url(${background_immage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
      {/* Top Left Content */}
      <div className="text-start text-white p-10">
        <h1 className="text-5xl font-bold">Box Office News!</h1>
        <p className="py-6 max-w-xl">
          Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi.
        </p>
        <button className="btn btn-primary">Get Started</button>
      </div>

      {/* Bottom Cards */}
     <div className="flex justify-center gap-6 pb-10 flex-wrap">

  {/* Garbage Card */}
  <div className="w-48 h-64 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 scale-90 hover:scale-105 hover:shadow-2xl relative">
    <img src={garbage} alt="Garbage" className="w-full h-full object-cover" />
    <div className="absolute bottom-0 w-full bg-green-800 bg-opacity-50 text-white text-center py-2 font-semibold">
      Garbage
    </div>
  </div>

  {/* Illegal Construction Card */}
  <div className="w-48 h-64 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 scale-90 hover:scale-105 hover:shadow-2xl relative">
    <img src={illegalConstruction} alt="Illegal Construction" className="w-full h-full object-cover" />
    <div className="absolute bottom-0 w-full bg-green-800 bg-opacity-50 text-white text-center py-2 font-semibold">
      Illegal Construction
    </div>
  </div>

  {/* Broken Property Card */}
  <div className="w-48 h-64 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 scale-90 hover:scale-105 hover:shadow-2xl relative">
    <img src={brokenProperty} alt="Broken Property" className="w-full h-full object-cover" />
    <div className="absolute bottom-0 w-full bg-green-800 bg-opacity-50 text-white text-center py-2 font-semibold">
      Broken Property
    </div>
  </div>

  {/* Road Damage Card */}
  <div className="w-48 h-64 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 scale-90 hover:scale-105 hover:shadow-2xl relative">
    <img src={roadDamage} alt="Road Damage" className="w-full h-full object-cover" />
    <div className="absolute bottom-0 w-full bg-green-800 bg-opacity-50 text-white text-center py-2 font-semibold">
      Road Damage
    </div>
  </div>

</div>
    </div>
  );
};

export default Home;