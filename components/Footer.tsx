
import React from 'react';

export const Footer: React.FC = () => (
  <footer className="bg-base-200 mt-12 py-6 border-t border-base-300">
    <div className="container mx-auto px-4 text-center text-content-secondary">
      <p>&copy; {new Date().getFullYear()} AI Software Plan Generator. All rights reserved.</p>
      <p className="mt-1">Powered by Google Gemini</p>
    </div>
  </footer>
);
