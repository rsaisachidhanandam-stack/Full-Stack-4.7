import React, { useState, useEffect } from 'react';
import { Upload, X, CheckCircle } from 'lucide-react';

const ImageUpload = ({ onFileSelected, previewUrl, isUploading, onClear }) => {
  const [file, setFile] = useState(null);
  const [internalPreview, setInternalPreview] = useState(previewUrl || null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    // Reset error
    setError('');

    // Client-side Validation
    if (!selectedFile.type.startsWith('image/')) {
      setError('Only image files are allowed!');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB!');
      return;
    }

    setFile(selectedFile);
    
    // Create Preview
    const objectUrl = URL.createObjectURL(selectedFile);
    setInternalPreview(objectUrl);
    
    // Pass to parent
    onFileSelected(selectedFile);
  };

  const handleClear = () => {
    setFile(null);
    setInternalPreview(null);
    if (onClear) onClear();
  };

  // Cleanup for object URL
  useEffect(() => {
    return () => {
      if (internalPreview && !internalPreview.startsWith('http')) {
        URL.revokeObjectURL(internalPreview);
      }
    };
  }, [internalPreview]);

  return (
    <div className="w-full">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Cover Image <span className="text-gray-500">(Optional)</span>
        </label>
        
        {!internalPreview ? (
          <div className="relative border-2 border-dashed border-gray-700 rounded-xl p-8 hover:border-indigo-500 transition-colors group cursor-pointer bg-gray-800/50">
            <input
              type="file"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
              accept="image/*"
            />
            <div className="flex flex-col items-center justify-center text-center">
              <Upload className="w-12 h-12 text-gray-500 group-hover:text-indigo-400 mb-4 transition-transform group-hover:-translate-y-1" />
              <p className="text-gray-400 font-medium">Click or drag to upload cover</p>
              <p className="text-gray-600 text-xs mt-2">Maximum file size 5MB (JPG, PNG, WebP)</p>
            </div>
          </div>
        ) : (
          <div className="relative rounded-xl overflow-hidden border border-gray-700 bg-gray-900 group">
            <img 
              src={internalPreview} 
              alt="Preview" 
              className={`w-full h-48 object-cover transition-opacity ${isUploading ? 'opacity-50' : 'opacity-100'}`}
            />
            
            {/* Overlay for uploading */}
            {isUploading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px]">
                 <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {!isUploading && (
              <button
                onClick={handleClear}
                className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 rounded-full text-white shadow-lg transition-transform hover:scale-110 active:scale-95 z-20"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            
            {previewUrl && previewUrl.startsWith('http') && !isUploading && (
               <div className="absolute bottom-2 left-2 px-2 py-1 bg-green-500/80 backdrop-blur-md rounded text-white text-[10px] flex items-center gap-1 font-bold">
                 <CheckCircle className="w-3 h-3" /> UPLOADED
               </div>
            )}
          </div>
        )}
        
        {error && <p className="mt-2 text-xs text-red-400 font-medium">{error}</p>}
      </div>
    </div>
  );
};

export default ImageUpload;
