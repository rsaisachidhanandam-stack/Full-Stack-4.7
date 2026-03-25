import React, { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import { User, Calendar, Image as ImageIcon, FileText, PlusCircle, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const response = await apiClient.get('/posts');
      setPosts(response.data);
    } catch (err) {
      console.error("Dashboard Fetch Error:", err);
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-10 min-h-screen bg-black/90 text-white rounded-[40px] border border-gray-800 shadow-3xl my-10 relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[100px] -z-10 -translate-x-1/4 translate-y-1/4"></div>

      <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 bg-gray-900/50 backdrop-blur-3xl p-8 rounded-[30px] border border-white/5">
        <div>
          <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
             <LayoutGrid className="w-10 h-10 text-indigo-400" />
             Content Studio
          </h1>
          <p className="text-gray-400 font-medium">Manage and view your creations</p>
        </div>
        
        <Link 
          to="/create" 
          className="flex items-center gap-2 px-8 py-4 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
        >
          <PlusCircle className="w-5 h-5" />
          NEW POST
        </Link>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-20 gap-4">
           <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
           <p className="text-gray-500 font-bold animate-pulse">Fetching your stories...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-gray-900/40 rounded-3xl border border-dashed border-gray-800 border-spacing-4">
           <FileText className="w-20 h-20 text-gray-700 mb-6" />
           <h2 className="text-2xl font-bold text-gray-500 mb-3">No posts yet</h2>
           <p className="text-gray-600 mb-8 max-w-sm text-center">Start your journey as a creator by publishing your first post with a cover image!</p>
           <Link to="/create" className="text-indigo-400 hover:text-indigo-300 font-bold border-b border-indigo-500/20 pb-1">Create Now →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post._id} 
              className="bg-gray-900/60 border border-gray-800 rounded-[30px] overflow-hidden group hover:border-indigo-500/30 hover:bg-gray-800/80 transition-all hover:-translate-y-2 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col h-full"
            >
              {/* Part 4 - Render cover images conditionally */}
              <div className="relative aspect-video overflow-hidden">
                {post.coverImage ? (
                  <img 
                    src={post.coverImage} 
                    alt={`Cover image for ${post.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-800/50 flex flex-col items-center justify-center text-gray-600 gap-2 border-b border-gray-800">
                    <ImageIcon className="w-10 h-10 opacity-20" />
                    <span className="text-[10px] font-bold tracking-widest uppercase opacity-40">NO PREVIEW AVAILABLE</span>
                  </div>
                )}
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                   <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[10px] font-black border border-white/5 text-gray-300">
                      POST
                   </span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h2 className="text-2xl font-extrabold mb-4 text-gray-100 line-clamp-2 leading-tight group-hover:text-indigo-300 transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-gray-500 text-sm mb-8 line-clamp-3 leading-relaxed font-medium">
                  {post.content}
                </p>

                <div className="mt-auto pt-6 border-t border-gray-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center font-black text-xs text-white shadow-xl shadow-indigo-500/20">
                      {post.author?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-gray-300">{post.author?.name || 'User'}</span>
                      <span className="text-[10px] text-gray-600 uppercase font-black tracking-wider">CREATOR</span>
                    </div>
                  </div>
                  
                  <div className="text-[10px] text-gray-600 font-black uppercase flex items-center gap-1.5 bg-gray-900 px-3 py-1.5 rounded-xl border border-gray-800/50 shadow-inner">
                    <Calendar className="w-3 h-3 text-indigo-500/50" />
                    {new Date(post.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
