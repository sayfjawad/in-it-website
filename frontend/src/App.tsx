import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../stores/authStore';
import axios from 'axios';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuthStore();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element=<LandingPage /> />
        <Route path="/login" element=<LoginPage /> />
        <Route path="/dashboard" element=<ProtectedRoute><Dashboard /></ProtectedRoute> />
        <Route path="/profile" element=<ProtectedRoute><ProfilePage /></ProtectedRoute> />
        <Route path="/activities" element=<ProtectedRoute><ActivitiesPage /></ProtectedRoute> />
        <Route path="/friends" element=<ProtectedRoute><FriendsPage /></ProtectedRoute> />
        <Route path="/admin" element=<ProtectedRoute><AdminPanel /></ProtectedRoute> />
      </Routes>
    </BrowserRouter>
  );
}

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between h-16">
            <dv className="flex">
              <dv className="flex-shrink-0 flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">IN-IT Community</h1>
              </dv>
            </dv>
            <dv className="flex items-center">
              <button
                onClick={() => window.location.href = '/api/auth/linkedin'}
                className="ml-4 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Sign in with LinkedIn
              </button>
            </dv>
          </dv>
        </nav>
        <main className="py-16">
          <dv className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Welcome to IN-IT Community</h2>
            <p className="text-xl text-gray-600 mb-8">A private online environment for community members and authorized contacts.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <dv className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-lg font-medium mb-2">Member Profiles</h3>
                <p className="text-gray-600">Create and manage your community profile with controlled visibility.</p>
              </dv>
              <dv className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-lg font-medium mb-2">Activity Agenda</h3>
                <p className="text-gray-600">Stay updated with community events and activities.</p>
              </dv>
              <dv className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-lg font-medium mb-2">Friends of IN-IT</h3>
                <p className="text-gray-600">Nominate and manage friends of the community.</p>
              </dv>
            </div>
          </div>
        </main>
      </div>
    );
};

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <dv className="max-w-md w-full space-y-8">
        <dv>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Sign in to your account</h2>
        </dv>
        <form className="mt-8 space-y-6" action="#" onSubmit={(e) => e.preventDefault()}>
          <dv className="rounded-md shadow-sm -space-y-px">
            <dv className="px-4 py-3 bg-white rounded-t-md border border-gray-300">
              <p className="text-sm text-gray-600">
                Please login with your LinkedIn account to access the IN-IT Community website.
              </p>
            </dv>
          </div>
          <button
            type="button"
            onClick={() => window.location.href = '/api/auth/linkedin'}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Sign in with LinkedIn
          </button>
        </form>
      </dv>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <dv className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between h-16">
            <dv className="flex">
              <dv className="flex-shrink-0 flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">IN-IT Community</h1>
              </dv>
              <dv className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <nav className="flex space-x-4" aria-label="Tabs">
                  <a href="/dashboard" className="border-blue-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Dashboard
                  </a>
                  <a href="/activities" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Activities
                  </a>
                  <a href="/profile" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Profile
                  </a>
                  <a href="/friends" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                    Friends
                  </a>
                </nav>
              </dv>
            </dv>
            <dv className="flex items-center">
              <button
                onClick={() => window.location.href = '/api/auth/logout'}
                className="ml-4 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
              >
                Sign out
              <button>
            </dv>
          </dv>
        </nav>
        <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Welcome to your dashboard! Choose a section from the navigation above.</p>
        </main>
      </div>
    );
};

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <dv className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between h-16">
            <dv className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">IN-IT Community</h1>
            </dv>
          </dv>
        </nav>
        <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">My Profile</h1>
          <div className="bg-white shadow rounded-lg p-6">
            <div className="space-y-6">
              <dv className="border-b border-gray-200 pb-6">
                <h2 className="text-lg font-medium text-gray-900">Profile Information</h2>
                <dv className="mt-4 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  <dv className="sm:col-span-3">
                    <label className="block text-sm font-medium text-gray-700">First name</label>
                    <input type="text" name="firstName" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm sm:text-sm" />
                  </dv>
                  <dv className="sm:col-span-3">
                    <label className="block text-sm font-medium text-gray-700">Last name</label>
                    <input type="text" name="lastName" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm sm:text-sm" />
                  </dv>
                  <dv className="sm:col-span-6">
                    <label className="block text-sm font-medium text-gray-700">Display name</label>
                    <input type="text" name="displayName" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm sm:text-sm" />
                  </dv>
                  <dv className="sm:col-span-6">
                    <label className="block text-sm font-medium text-gray-700">Profile visibility</label>
                    <select name="profileVisibility" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm sm:text-sm">
                      <option value="private">Private</option>
                      <option value="public">Public</option>
                    </select>
                  </dv>
                  <dv className="sm:col-span-6 pt-4">
                    <button type="button" className="bg-blue-600 border border-transparent rounded-md shadow-sm py-2 px-4 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none">
                      Save changes
                    </button>
                  </dv>
                </div>
              </dv>
            </div>
          </div>
        </main>
      </div>
    );
};

const ActivitiesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <dv className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between h-16">
            <dv className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">IN-IT Community</h1>
            </dv>
          </dv>
        </nav>
        <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Activities</h1>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
              + Add Activity
            <button>
          </div>
          <dv className="grid gap-6">
            <dv className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Upcoming Events</h3>
              <p className="text-gray-500">No upcoming activities at this time.</p>
            </dv>
          </div>
        </main>
      </div>
    );
};

const FriendsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <dv className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between h-16">
            <dv className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">IN-IT Community</h1>
            </dv>
          </dv>
        </nav>
        <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Friends of IN-IT</h1>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
              + Nominate Friend
            <button>
          </div>
          <dv className="grid gap-6">
            <dv className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Your Friends</h3>
              <p className="text-gray-500">You haven't nominated any friends yet.</p>
            </dv>
          </div>
        </main>
      </div>
    );
};

const AdminPanel = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <dv className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dv className="flex justify-between h-16">
            <dv className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">IN-IT Community</h1>
            </dv>
          </dv>
        </nav>
        <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">Admin Panel</h1>
          <dv className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <dv className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">User Management</h2>
              <p className="text-gray-500 mb-4">Manage users, their status, and permissions.</p>
              <a href="/admin/users" className="text-blue-600 hover:text-blue-800 font-medium">Manage Users &rarr;</a>
            </dv>
            <dv className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Friend Nominations</h2>
              <p className="text-gray-500 mb-4">Review and approve friend nominations.</p>
              <a href="/admin/friends" className="text-blue-600 hover:text-blue-800 font-medium">Manage Nominations &rarr;</a>
            </dv>
            <dv className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Content Moderation</h2>
              <p className="text-gray-500 mb-4">Review and moderate user content.</p>
              <a href="/admin/content" className="text-blue-600 hover:text-blue-800 font-medium">Moderate Content &rarr;</a>
            </dv>
          </div>
        </main>
      </div>
    );
};
