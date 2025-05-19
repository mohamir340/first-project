import React from 'react';
import Header from './Header';
import TeamCard from './TeamCard';
import Footer from '../Footer';
import { FaStore, FaDollarSign, FaGift, FaMoneyBillWave } from 'react-icons/fa';

const About = () => {
  const stats = [
    {
      icon: <FaStore className="text-3xl" />,
      value: '10.5k',
      label: 'Sellers active on our site',
    },
    {
      icon: <FaDollarSign className="text-3xl" />,
      value: '33k',
      label: 'Monthly Product Sale',
      highlight: true,
    },
    {
      icon: <FaGift className="text-3xl" />,
      value: '45.5k',
      label: 'Customers active on our site',
    },
    {
      icon: <FaMoneyBillWave className="text-3xl" />,
      value: '25k',
      label: 'Annual gross sale on our site',
    },
  ];

  const teamMembers = [
    {
      name: "Tom Cruise",
      position: "Founder & Chairman",
      email: "tom@innovation.com"
    },
    {
      name: "Emma Watson",
      position: "Managing Director",
      email: "emma@innovation.com"
    },
    {
      name: "Will Smith",
      position: "Product Designer",
      email: "will@innovation.com"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* About Story Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 max-w-7xl mx-auto">
        <div className="w-full md:w-1/2 mb-8 md:mb-0">
          <h2 className="text-4xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Launched in 2015, Exclusive is South Asia's premier online shopping marketplace with an active presence in Bangladesh.
            Supported by a wide range of tailored marketing, data, and service solutions.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Exclusive has more than 1 million products to offer, growing at a very fast pace.
          </p>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <img 
            src="/src/assets/aboutImage.png" 
            alt="Shopping story"
            className="w-full max-w-[500px] h-auto object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="flex justify-center items-center gap-6 my-12 px-4 flex-wrap max-w-7xl mx-auto">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center w-52 h-36 rounded-md shadow-md transition-all ${
              item.highlight ? 'bg-red-500 text-white' : 'bg-white hover:shadow-lg'
            }`}
          >
            <div className={`mb-2 p-3 rounded-full ${item.highlight ? 'bg-white/20' : 'bg-black/10'}`}>
              {item.icon}
            </div>
            <h3 className="text-xl font-bold">{item.value}</h3>
            <p className={`text-sm text-center px-2 ${item.highlight ? 'text-white' : 'text-gray-600'}`}>
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="bg-gray-100 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-xl p-6 text-center shadow-lg">
            <div className="text-3xl font-bold">in</div>
            <div className="text-lg opacity-90">Innovation Network</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                  <p className="text-gray-600 mt-1">{member.position}</p>
                </div>
                <div className="bg-gray-50 px-6 py-4">
                  <p className="text-sm text-gray-500">{member.email}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-b-xl shadow-lg p-4 mt-6 text-center text-gray-500 text-sm">
            www.innovation-network.com | +1 (555) 123-4567
          </div>
        </div>
      </div>
      <TeamCard/>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
