// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Home = () => {
//   const navigate = useNavigate();
//   const [position, setPosition] = useState({ top: "50%", left: "50%" });

//   const handleYes = () => {
//     navigate("/yes"); // Fresh page
//   };

//   const moveNoButton = () => {
//     const randomTop = Math.floor(Math.random() * 80);
//     const randomLeft = Math.floor(Math.random() * 80);

//     setPosition({
//       top: randomTop + "%",
//       left: randomLeft + "%",
//     });
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-pink-100 relative overflow-hidden">
//       <h1 className="text-4xl font-bold mb-6">
//         ❤️ Will You Be My Valentine? ❤️
//       </h1>

//       <div className="flex gap-6">
//         <button
//           onClick={handleYes}
//           className="px-6 py-3 bg-red-500 text-white rounded-lg text-lg hover:bg-red-600 transition"
//         >
//           YES ❤️
//         </button>
//       </div>

//       <button
//         onClick={moveNoButton}
//         style={{
//           position: "absolute",
//           top: position.top,
//           left: position.left,
//         }}
//         className="px-6 py-3 bg-gray-400 text-black rounded-lg transition"
//       >
//         NO 💔
//       </button>
//     </div>
//   );
// };

// export default Home;

import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Home = () => {
  const navigate = useNavigate();
  const [noPosition, setNoPosition] = useState({ top: "60%", left: "55%" });

  const moveNoButton = () => {
    const randomTop = Math.random() * 80;
    const randomLeft = Math.random() * 80;

    setNoPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  return (
    <div className="relative h-screen flex flex-col items-center justify-center bg-pink-100 overflow-hidden">
      
      {/* 💖 Floating Hearts (WRITE HERE) */}
      <div className="absolute text-6xl animate-bounce top-10 left-10">💖</div>
      <div className="absolute text-5xl animate-pulse bottom-20 right-20">💕</div>

      <h1 className="text-4xl font-bold mb-6 text-center">
        ❤️ Hello Beautiful Lady ❤️
      </h1>

      <h2 className="text-2xl mb-8">
        Will You Be My Valentine?
      </h2>

      <button
        onClick={() => navigate("/yes")}
        className="bg-red-500 text-white px-6 py-2 rounded-lg mr-4"
      >
        YES 💘
      </button>

      <button
        onClick={moveNoButton}
        style={{ position: "absolute", ...noPosition }}
        className="bg-gray-500 text-white px-6 py-2 rounded-lg"
      >
        NO 😜
      </button>
    </div>
  );
};

export default Home;
