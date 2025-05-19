import React from 'react';
import Header from './Header';
import Footer from '../Footer';

const SignUp = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      <div className="flex flex-1">
        {/* Left Side Image */}
        <div className="w-1/2 bg-blue-50 flex items-center justify-center p-8">
          <img
            src="/src/assets/image2.png"
            alt="Shopping"
            className="w-[600px] h-[600px] object-contain"
          />
        </div>

        {/* Right Side Form */}
        <div className="w-1/2 flex items-center justify-center px-10 bg-white">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold mb-2">Create an account</h2>
            <p className="text-sm text-gray-600 mb-6">Enter your details below</p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email or Phone Number"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-md"
              >
                Create Account
              </button>
            </form>

            {/* Google Signup */}
            <button className="w-full mt-4 border border-gray-300 py-2 rounded-md flex items-center justify-center gap-2 hover:bg-gray-100 transition">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                alt="Google"
                className="w-5 h-5"
              />
              <span>Sign up with Google</span>
            </button>

            {/* Footer */}
            <p className="text-center text-sm mt-4 text-gray-600">
              Already have account?{' '}
              <a href="#" className="text-blue-500 hover:underline">
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
    
  );
};

export default SignUp;
