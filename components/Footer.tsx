import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-6 max-w-5xl text-center">
        <p className="text-sm text-gray-500">
          Powered by Google Gemini 2.5 Flash
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Disclaimer: This tool is for informational purposes only. Always consult a professional for critical agricultural decisions.
        </p>
      </div>
    </footer>
  );
};

export default Footer;