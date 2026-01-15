import React from 'react';

const About = () => {
  return (
    <div className="pt-24 px-6 min-h-screen bg-gray-100">
      <h2 className="text-4xl font-bold text-purple-700 mb-4">
        About Expense Tracker
      </h2>

      <p className="text-lg text-gray-700 max-w-2xl">
        Expense Tracker is a simple React application that helps you
        track your daily income and expenses.
        All data is stored locally in your browser for speed and privacy.
      </p>

      <ul className="mt-6 list-disc ml-6 text-gray-600">
        <li>Add, edit, and delete expenses</li>
        <li>LocalStorage based persistence</li>
        <li>Clean UI with React + Tailwind</li>
      </ul>
    </div>
  );
};

export default About;
