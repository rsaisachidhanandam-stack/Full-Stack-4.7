import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import toast from 'react-hot-toast';
import ImageUpload from './ImageUpload';
import { Upload, ChevronRight, AlertCircle, FileText, Send } from 'lucide-react';

const CreatePost = () => {
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [selectedFile, setSelectedFile] = useState(null);
  const [coverImageUrl, setCoverImageUrl] = useState(null);
  
  // Loading States
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Errors
  const [uploadError, setUploadError] = useState('');
  
  const navigate = useNavigate();

  // Part 2 - Implement handleUpload
  const handleUpload = async () => {
    if (!selectedFile) return null;

    setIsUploading(true);
    setUploadError('');
    const toastId = toast.loading('Uploading image to Cloudinary...');

    const data = new FormData();
    data.append('image', selectedFile);

    try {
      // Step 3 & 4 - Use authenticated axios instance
      const response = await apiClient.post('/upload', data);
      
      if (response.data.success) {
        const url = response.data.url;
        setCoverImageUrl(url);
        toast.success('Image uploaded successfully!', { id: toastId });
        return url; // Return URL for immediate use
      } else {
        throw new Error('Upload failed');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Upload failed. Please try again.';
      setUploadError(errorMsg);
      toast.error(errorMsg, { id: toastId });
      console.error("Upload Error:", err);
      return null;
    } finally {
      // Step 4 - finally reset loading state
      setIsUploading(false);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Two-Step Flow Pattern
      // 1. Upload the image first if it's there
      let finalImageUrl = coverImageUrl;
      if (selectedFile && !coverImageUrl) {
        finalImageUrl = await handleUpload();
        if (!finalImageUrl) return; // Stop if upload failed
      }

      // 2. Create the post with the URL
      const postData = {
        ...formData,
        coverImage: finalImageUrl // Include the Cloudinary URL
      };

      const response = await apiClient.post('/posts', postData);
      
      if (response.status === 201) {
        toast.success('Post created successfully!');
        setFormData({ title: '', content: '' });
        setCoverImageUrl(null);
        setSelectedFile(null);
        navigate('/dashboard'); // Post 4 - Navigate to Dashboard
      }
    } catch (err) {
      console.error("Post Creation Error:", err);
      toast.error(err.response?.data?.message || 'Failed to create post');
    } finally {
       setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 bg-gray-900 min-h-[80vh] rounded-3xl border border-gray-800 shadow-2xl overflow-hidden mt-10">
      <div className="flex items-center gap-3 mb-8">
         <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
           <FileText className="w-8 h-8 text-indigo-400" />
         </div>
         <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
           Create New Post
         </h1>
      </div>

      <form onSubmit={handlePostSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Left Side: Text Inputs */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2 ml-1">Title</label>
            <input
              type="text"
              required
              className="w-full h-14 bg-gray-800/80 border border-gray-700 rounded-2xl px-5 text-gray-100 placeholder-gray-500 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
              placeholder="What's it about?"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2 ml-1">Content</label>
            <textarea
              required
              rows={8}
              className="w-full bg-gray-800/80 border border-gray-700 rounded-2xl px-5 py-4 text-gray-100 placeholder-gray-500 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none resize-none"
              placeholder="Write your story here..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>
        </div>

        {/* Right Side: Image Upload & UI Feedback */}
        <div className="space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <ImageUpload 
              onFileSelected={(file) => setSelectedFile(file)}
              onClear={() => { setSelectedFile(null); setCoverImageUrl(null); }}
              previewUrl={coverImageUrl}
              isUploading={isUploading}
            />

            {/* Step 5 & 6 - UI Feedback */}
            {uploadError && (
              <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{uploadError}</span>
              </div>
            )}

            {selectedFile && !coverImageUrl && !isUploading && (
              <button
                type="button"
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full py-4 bg-gray-800 hover:bg-indigo-500/10 hover:text-indigo-400 border border-gray-700 hover:border-indigo-500/50 rounded-2xl transition-all flex items-center justify-center gap-2 font-bold text-gray-400 group"
              >
                <Upload className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                Upload Selected Image
              </button>
            )}
          </div>

          <div className="pt-6 border-t border-gray-800 flex items-center justify-between gap-4">
             <div className="flex h-12 items-center text-xs text-gray-500 font-medium">
               {isSubmitting ? "Creating your post..." : isUploading ? "Uploading contents..." : "Ready to publish!"}
             </div>
             
             <button
                type="submit"
                disabled={isSubmitting || isUploading}
                className="px-8 h-14 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 disabled:grayscale transition-all rounded-2xl text-white font-black text-lg shadow-xl shadow-indigo-900/20 flex items-center gap-2 group transform active:scale-95"
              >
                {isSubmitting ? "PUBLISHING..." : "PUBLISH POST"}
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
