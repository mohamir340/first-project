import React from 'react';
import Header from './Header';
import Footer from '../Footer';

const Contact = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="max-w-2xl mx-auto p-5 font-sans text-gray-800 flex-1">
        {/* Call To Us Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Call To Us</h1>
          <p className="mb-4">We are available 24/7, 7 days a week.</p>
          <p className="font-medium">Phone: +880181112222</p>
        </div>

        <hr className="my-6 border-gray-300" />

        {/* Write To Us Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Write To Us</h1>
          <p className="mb-4">Fill out our form and we will contact you within 24 hours.</p>
          <p className="font-medium">Email: customer@exclusive.com</p>
          <p className="font-medium">Email: support@exclusive.com</p>
        </div>

        <hr className="my-6 border-gray-300" />

        {/* Contact Form */}
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block font-bold mb-1 after:content-['_*'] after:text-red-500">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-bold mb-1 after:content-['_*'] after:text-red-500">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block font-bold mb-1 after:content-['_*'] after:text-red-500">
              Your Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-gray-800 text-white font-bold rounded hover:bg-gray-700 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Contact;
