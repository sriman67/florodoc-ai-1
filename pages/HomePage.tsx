import React, { useState } from 'react';
import ImageUploader from '../components/ImageUploader';
import ResultCard from '../components/ResultCard';
import { analyzePlantImage } from '../services/gemini';
import { AnalysisState } from '../types';
import { AlertCircle } from 'lucide-react';

const HomePage: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    status: 'idle',
    data: null,
    error: null,
    imagePreview: null,
  });

  const handleImageSelect = async (base64: string, file: File) => {
    setState(prev => ({ ...prev, status: 'analyzing', imagePreview: base64, error: null, data: null }));

    try {
      const result = await analyzePlantImage(base64, file.type);
      setState(prev => ({
        ...prev,
        status: 'success',
        data: result
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        status: 'error',
        error: error instanceof Error ? error.message : "An unexpected error occurred"
      }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Identify Plant Diseases <span className="text-leaf-600">Instantly</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Upload a photo of your plant's leaf. Our AI will diagnose the issue and recommend treatment options within seconds.
        </p>
      </div>

      <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-100 mb-8">
        <ImageUploader 
          onImageSelected={handleImageSelect} 
          isAnalyzing={state.status === 'analyzing'} 
        />
      </div>

      {state.status === 'error' && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-900">Analysis Failed</h3>
            <p className="text-red-700 text-sm mt-1">{state.error}</p>
          </div>
        </div>
      )}

      {state.status === 'success' && state.data && (
        <div id="results-section">
          <ResultCard data={state.data} />
        </div>
      )}

      {/* Features Grid - Only show when idle to keep layout clean */}
      {state.status === 'idle' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">High Accuracy</h3>
            <p className="text-gray-600">Powered by advanced computer vision to detect subtle signs of disease.</p>
          </div>
          
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Solutions</h3>
            <p className="text-gray-600">Get practical organic and chemical treatment recommendations.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-leaf-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-leaf-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Instant Results</h3>
            <p className="text-gray-600">No waiting. Get a diagnosis in seconds to save your plants quickly.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;