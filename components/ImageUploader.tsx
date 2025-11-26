import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string, file: File) => void;
  isAnalyzing: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        onImageSelected(base64, file);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelected]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    // Reset the parent state implicitly by allowing new upload
  };

  return (
    <div className="w-full">
      <div
        className={`relative flex flex-col items-center justify-center w-full min-h-[300px] rounded-2xl border-2 border-dashed transition-all duration-300 ease-in-out cursor-pointer overflow-hidden
          ${dragActive 
            ? "border-leaf-500 bg-leaf-50 scale-[1.01]" 
            : "border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400"
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input
          id="file-upload"
          type="file"
          className="hidden"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleChange}
          disabled={isAnalyzing}
        />

        {preview ? (
          <div className="relative w-full h-full flex items-center justify-center bg-black/5">
            <img 
              src={preview} 
              alt="Preview" 
              className="max-h-[400px] w-auto object-contain shadow-lg rounded-lg" 
            />
            {!isAnalyzing && (
              <button 
                onClick={clearImage}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-sm hover:bg-white text-gray-700 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
            <div className={`p-4 rounded-full mb-4 transition-colors ${dragActive ? 'bg-leaf-100 text-leaf-600' : 'bg-gray-100 text-gray-400'}`}>
              {dragActive ? <UploadCloud className="w-10 h-10" /> : <ImageIcon className="w-10 h-10" />}
            </div>
            <p className="mb-2 text-lg font-semibold text-gray-700">
              <span className="font-bold text-leaf-600">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-gray-500 max-w-xs">
              Take a clear photo of the affected leaf or plant. Supports JPG, PNG.
            </p>
          </div>
        )}
        
        {isAnalyzing && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <div className="w-16 h-16 border-4 border-leaf-200 border-t-leaf-600 rounded-full animate-spin mb-4"></div>
            <p className="text-leaf-800 font-medium animate-pulse">Analyzing plant health...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;