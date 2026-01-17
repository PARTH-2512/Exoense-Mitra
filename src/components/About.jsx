import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Expense Mitra</h1>
          <p className="text-xl text-gray-600">Your trusted personal finance assistant</p>
        </div>

        <div className="space-y-8">
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What is Expense Mitra?</h2>
            <p className="text-gray-700 leading-relaxed">
              Expense Mitra is a simple yet powerful React application designed to help you take control of your personal finances. Track your daily income and expenses with ease, visualize your spending patterns, and make informed financial decisions.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Features</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700"><strong>Add & Manage Expenses:</strong> Easily add, edit, and delete transactions with detailed information</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700"><strong>Visual Insights:</strong> View your spending patterns through interactive pie and bar charts</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700"><strong>Real-time Balance:</strong> Track your income, expenses, and balance at a glance</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700"><strong>Category Tracking:</strong> Organize expenses by category for better insights</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700"><strong>Privacy First:</strong> All data is stored locally in your browser – safe and secure</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-xl shadow-lg p-8 border-l-4 border-blue-600">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Expense Mitra?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Financial wellness starts with awareness. Expense Mitra is built to be simple, trustworthy, and helpful – giving you the tools you need to understand your spending habits without complexity or clutter.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Your data stays with you. No accounts, no servers, no third-party tracking. Just pure, private expense tracking.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Technology</h2>
            <p className="text-gray-700 mb-4">Built with modern web technologies:</p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-block bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium">React</span>
              <span className="inline-block bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium">Tailwind CSS</span>
              <span className="inline-block bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium">Recharts</span>
              <span className="inline-block bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium">localStorage API</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
