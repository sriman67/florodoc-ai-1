import React from 'react';
import { DiseaseAnalysis } from '../types';
import { AlertCircle, CheckCircle2, FlaskConical, Leaf, ShieldAlert, ThermometerSun } from 'lucide-react';

interface ResultCardProps {
  data: DiseaseAnalysis;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  if (!data.is_plant) {
    return (
      <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Not a Plant Detected</h3>
        <p className="text-gray-600 max-w-lg mx-auto">
          {data.description || "The image uploaded does not appear to be a plant or leaf. Please try uploading a clearer image of a plant."}
        </p>
      </div>
    );
  }

  const isHealthy = data.disease_name.toLowerCase().includes('healthy');
  const confidencePercent = Math.round(data.confidence * 100);

  return (
    <div className="mt-8 space-y-6 animate-fade-in">
      {/* Header Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className={`px-6 py-4 border-b flex items-center justify-between ${isHealthy ? 'bg-green-50 border-green-100' : 'bg-amber-50 border-amber-100'}`}>
          <div className="flex items-center gap-3">
            {isHealthy ? (
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            ) : (
              <AlertCircle className="w-8 h-8 text-amber-600" />
            )}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 leading-tight">{data.disease_name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${isHealthy ? 'bg-green-200 text-green-800' : 'bg-amber-200 text-amber-800'}`}>
                  {confidencePercent}% Confidence
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6">
          <p className="text-gray-700 leading-relaxed text-lg">{data.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Symptoms */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <ThermometerSun className="w-5 h-5 text-orange-500" />
            <h3 className="text-lg font-bold text-gray-900">Symptoms</h3>
          </div>
          <ul className="space-y-2">
            {data.symptoms?.map((symptom, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-600">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                <span>{symptom}</span>
              </li>
            ))}
            {(!data.symptoms || data.symptoms.length === 0) && <li className="text-gray-400 italic">No specific symptoms listed.</li>}
          </ul>
        </div>

        {/* Causes */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            <h3 className="text-lg font-bold text-gray-900">Causes</h3>
          </div>
          <ul className="space-y-2">
            {data.causes?.map((cause, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-600">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                <span>{cause}</span>
              </li>
            ))}
             {(!data.causes || data.causes.length === 0) && <li className="text-gray-400 italic">No specific causes listed.</li>}
          </ul>
        </div>
      </div>

      {/* Treatments Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Organic Treatment */}
        <div className="bg-leaf-50 rounded-2xl shadow-sm border border-leaf-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="w-5 h-5 text-leaf-600" />
            <h3 className="text-lg font-bold text-leaf-900">Organic Treatment</h3>
          </div>
          <ul className="space-y-3">
            {data.organic_treatment?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-leaf-100">
                <div className="mt-0.5 min-w-[20px] h-5 flex items-center justify-center rounded-full bg-leaf-100 text-leaf-600 text-xs font-bold">
                  {idx + 1}
                </div>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
             {(!data.organic_treatment || data.organic_treatment.length === 0) && <li className="text-gray-500 italic">No organic treatments listed.</li>}
          </ul>
        </div>

        {/* Chemical Treatment */}
        <div className="bg-slate-50 rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <FlaskConical className="w-5 h-5 text-slate-600" />
            <h3 className="text-lg font-bold text-slate-900">Chemical Treatment</h3>
          </div>
          <ul className="space-y-3">
            {data.chemical_treatment?.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-slate-200">
                <div className="mt-0.5 min-w-[20px] h-5 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                  {idx + 1}
                </div>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
            {(!data.chemical_treatment || data.chemical_treatment.length === 0) && <li className="text-gray-500 italic">No chemical treatments listed.</li>}
          </ul>
        </div>
      </div>

      {/* Prevention */}
      <div className="bg-blue-50 rounded-2xl shadow-sm border border-blue-100 p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-4">Prevention Tips</h3>
        <div className="flex flex-wrap gap-2">
            {data.prevention?.map((item, idx) => (
              <span key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white text-blue-700 border border-blue-200">
                {item}
              </span>
            ))}
             {(!data.prevention || data.prevention.length === 0) && <span className="text-blue-400 italic">No prevention tips listed.</span>}
        </div>
      </div>
    </div>
  );
};

export default ResultCard;