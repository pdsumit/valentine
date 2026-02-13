// import React from "react";

// const YesPage = () => {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-red-100 text-center px-6">
//       <h1 className="text-5xl font-bold text-red-600 mb-6">
//         She Said YES ❤️💍
//       </h1>

//       <p className="text-xl mb-4">
//         "In all the world, there is no heart for me like yours."
//       </p>

//       <p className="text-xl mb-4">
//         "Every love story is beautiful, but ours is my favorite."
//       </p>

//       <p className="text-xl">
//         "With you, forever is just the beginning."
//       </p>
//     </div>
//   );
// };

// export default YesPage;

import React from "react";
// import Confetti from "react-confetti";
// import { useWindowSize } from "@react-hook/window-size";

// const YesPage = () => {
//   const [width, height] = useWindowSize();

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-400 via-red-300 to-pink-500 text-white text-center px-6 relative overflow-hidden">
      
//       <Confetti width={width} height={height} />

//       <h1 className="text-5xl font-bold mb-6 animate-bounce">
//         Thanks Dear for Choosing YES ❤️💍
//       </h1>

//       <p className="text-2xl mb-4">
//         "In all the world, there is no heart for me like yours."
//       </p>

//       <p className="text-2xl mb-4">
//         "Every love story is beautiful, but ours is my favorite."
//       </p>

//       <p className="text-2xl">
//         "With you, forever is just the beginning."
//       </p>
//     </div>
//   );
// };

// export default YesPage;

import { useNavigate } from "react-router";

const YesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-400 via-red-300 to-pink-500 text-white text-center px-6">

      <h1 className="text-5xl font-bold mb-6 animate-bounce">
        Thanks For Choosing Yes ❤️💍
      </h1>

      <p className="text-xl mb-4">
        "In your smile, I see something more beautiful than the stars."
      </p>

      <p className="text-xl mb-8">
        "Forever starts with you."
      </p>

      <h2 className="text-3xl font-semibold mb-6">
        Now Choose Our First Date 💕
      </h2>

      <div className="flex gap-8">
        <button
          onClick={() => navigate("/shopping")}
          className="px-8 py-3 bg-white text-pink-600 rounded-xl text-lg hover:scale-110 transition"
        >
          💖 Select
        </button>

        <button
          onClick={() => navigate("/bikeride")}
          className="px-8 py-3 bg-black text-white rounded-xl text-lg hover:scale-110 transition"
        >
          💝 Select
        </button>
      </div>
    </div>
  );
};

export default YesPage;
