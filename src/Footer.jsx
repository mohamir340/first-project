
import React from 'react'

function Footer() {
  return (
    <div>
          {/* Footer */}
          <footer className="bg-black text-white p-8">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Subscribe */}
          <div>
            <h1 className="text-2xl font-bold mb-4">Exclusive</h1>
            <h2 className="text-lg font-semibold mb-2">Subscribe</h2>
            <p className="mb-4">Get 10% off your first order</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="px-4 py-2 bg-gray-800 text-white rounded-l focus:outline-none flex-grow"
              />
              <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-r">
                Subscribe
              </button>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <address className="not-italic text-sm">
              <p className="mb-2">11 Bijoy Sarani, Dhaka, DH 1515, Bangladesh.</p>
              <p className="mb-2">exclusive@gmail.com</p>
              <p>+88015-88888-9999</p>
            </address>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Account</h3>
            <ul className="space-y-2 text-sm">
              {["My Account", "Login / Register", "Cart", "Wishlist", "Shop"].map((item, i) => (
                <li key={i}><a href="#" className="hover:text-gray-300">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Quick Links + App Buttons */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
              <ul className="space-y-2 text-sm">
                {["Privacy Policy", "Terms Of Use", "FAQ", "Contact"].map((item, i) => (
                  <li key={i}><a href="#" className="hover:text-gray-300">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Download App</h3>
              <p className="text-sm mb-4">Save $3 with App New User Only</p>
              <div className="flex space-x-2">
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded">Save</button>
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded">Save</button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} Exclusive. All rights reserved.</p>
        </div>
      </footer>
      
    </div>
  )
}

export default Footer
