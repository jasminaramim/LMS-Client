import React, { useState, useContext } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
 // Adjust path to AuthProvider
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { AuthContexts } from '../Providers/AuthProvider';

const SignUp = () => {
  const { createUser, signInWithGoogle, userProfileUpdate, setLoading } = useContext(AuthContexts);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission for email/password sign-up
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create user with Firebase
      const result = await createUser(formData.email, formData.password);
      const firebaseUser = result.user;

      // Update Firebase user profile
      await userProfileUpdate(formData.name, null); // Add photoURL if needed

      // Prepare user data for MongoDB
      const userData = {
        name: formData.name,
        email: formData.email,
        createdAt: new Date().toISOString(),
        role: 'user', // Add role or other fields as needed
      };

      // Save user to MongoDB
      await axios.post('http://localhost:5000/users', userData, {
        withCredentials: true,
      });

      toast.success('🎉 Account created successfully!');
      navigate('/'); // Redirect to dashboard or desired route
    } catch (err) {
      setError(err.message);
      toast.error(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Handle Google sign-up
  const handleGoogleSignUp = async () => {
    setError('');
    setLoading(true);

    try {
      const result = await signInWithGoogle();
      const firebaseUser = result.user;

      // Prepare user data for MongoDB
      const userData = {
        name: firebaseUser.displayName,
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        createdAt: new Date().toISOString(),
        role: 'user',
      };

      // Save user to MongoDB
      await axios.post('http://localhost:5000/users', userData, {
        withCredentials: true,
      });

      toast.success('🎉 Signed up with Google successfully!');
      navigate('/');
    } catch (err) {
      setError(err.message);
      toast.error(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Left Column - Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800">Create Your Account</h1>
            <p className="text-gray-600 mt-2">Start your learning journey today</p>
          </div>

          {/* Social Login Buttons */}
          <div className="flex flex-col space-y-3 mb-6">
            <button
              onClick={handleGoogleSignUp}
              className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              <FcGoogle className="w-5 h-5 mr-2" />
              Sign up with Google
            </button>
            <button
              disabled // GitHub login not implemented
              className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition opacity-50 cursor-not-allowed"
            >
              <FaGithub className="w-5 h-5 mr-2" />
              Sign up with GitHub
            </button>
          </div>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-sm text-gray-500">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Form for email/password sign-up */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
            </div>

            <div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Create a password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition duration-200"
              disabled={setLoading}
            >
              Create Your Free Account
            </button>
          </form>

          <div className="mt-4 text-center text-xs text-gray-500">
            By signing up, you agree to our{' '}
            <a href="#" className="text-blue-600 hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </div>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">Already have an account?</span>{' '}
            <a href="/login" className="font-medium text-blue-600 hover:underline">
              Sign In
            </a>
          </div>
        </div>
      </div>

      {/* Right Column - Marketing Section */}
      <div className="w-full md:w-1/2 bg-blue-600 text-white p-8 md:p-12 flex items-center justify-center">
        <div className="max-w-md text-center md:text-left">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-3">Join Our Learning Community</h2>
            <p className="text-blue-100">
              Connect, Learn, and Grow with Thousands of Learners Worldwide
            </p>
          </div>

          {/* Tech Logos */}
          <div className="flex justify-center md:justify-start space-x-4">
            <div className="bg-white p-2 rounded-full">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                alt="React"
                className="h-6 w-6"
              />
            </div>
            <div className="bg-white p-2 rounded-full">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg"
                alt="Flutter"
                className="h-6 w-6"
              />
            </div>
            <div className="bg-white p-2 rounded-full">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                alt="Python"
                className="h-6 w-6"
              />
            </div>
            <div className="bg-white p-2 rounded-full">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                alt="Node.js"
                className="h-6 w-6"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;