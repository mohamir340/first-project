// import React from 'react';
// import { FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';

// const teamMembers = [
//   {
//     name: 'Tom Cruise',
//     title: 'Founder & Chairman',
//     image: '/src/assets/man1.png',
//   },
//   {
//     name: 'Emma Watson',
//     title: 'Managing Director',
//     image: '/src/assets/woman.png',
//   },
//   {
//     name: 'Will Smith',
//     title: 'Product Designer',
//     image: '/src/assets/man2.png',
//   },
// ];

// const TeamCard = () => {
//   return (
//     <div className="w-full flex justify-center items-center px-4 py-8 bg-white">
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl w-full">
//         {teamMembers.map((member, idx) => (
//           <div
//             key={idx}
//             className="border-2 border-blue-400 rounded-md p-4 flex flex-col items-center bg-white shadow-sm"
//           >
//             <img
//               src={member.image}
//               alt={member.name}
//               className="w-full h-[280px] object-contain mb-4"
//             />
//             <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
//             <p className="text-sm text-gray-600 mb-3">{member.title}</p>
//             <div className="flex space-x-4 text-gray-600">
//               <FiTwitter className="hover:text-blue-500 cursor-pointer" />
//               <FiInstagram className="hover:text-pink-500 cursor-pointer" />
//               <FiLinkedin className="hover:text-blue-700 cursor-pointer" />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TeamCard;



import React from 'react';
import { FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';

const teamMembers = [
  {
    name: 'Tom Cruise',
    title: 'Founder & Chairman',
    image: '/src/assets/man1.png',
  },
  {
    name: 'Emma Watson',
    title: 'Managing Director',
    image: '/src/assets/woman.png',
  },
  {
    name: 'Will Smith',
    title: 'Product Designer',
    image: '/src/assets/man2.png',
  },
];

const TeamCard = () => {
  return (
    <div className="w-full flex justify-center items-center px-2 py-8 bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {teamMembers.map((member, idx) => (
          <div
            key={idx}
            className="border-2 border-gray-200 rounded-md p-4 flex flex-col items-center bg-white shadow-sm hover:border-blue-400 transition-colors duration-300"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-[200px] object-contain mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800">{member.name}</h3>
            <p className="text-sm text-gray-600 mb-3">{member.title}</p>
            <div className="flex space-x-4 text-gray-600">
              <FiTwitter className="hover:text-blue-500 cursor-pointer" />
              <FiInstagram className="hover:text-pink-500 cursor-pointer" />
              <FiLinkedin className="hover:text-blue-700 cursor-pointer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamCard;