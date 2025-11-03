import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const location = useLocation()
  const [isSignupOpen, setIsSignupOpen] = useState(false)

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              TaskFlow
            </Link>
            <div className="flex gap-6 items-center">
              <Link
                to="/"
                className={`transition-colors ${
                  location.pathname === '/'
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Home
              </Link>
              <Link
                to="/features"
                className={`transition-colors ${
                  location.pathname === '/features'
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Features
              </Link>
              <Link
                to="/pricing"
                className={`transition-colors ${
                  location.pathname === '/pricing'
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Pricing
              </Link>
              <Link
                to="/testimonials"
                className={`transition-colors ${
                  location.pathname === '/testimonials'
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Testimonials
              </Link>
              <button
                onClick={() => setIsSignupOpen(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Signup Modal */}
      {isSignupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold mb-4">Sign Up for TaskFlow</h3>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Create Account
              </button>
            </form>
            <button
              onClick={() => setIsSignupOpen(false)}
              className="mt-4 text-gray-500 hover:text-gray-700 w-full"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar

