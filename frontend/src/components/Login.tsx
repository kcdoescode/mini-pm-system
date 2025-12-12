import { useState } from 'react';

export function Login() {
  const [slug, setSlug] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slug.trim()) return;
    
    localStorage.setItem('orgSlug', slug.toLowerCase());
    
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 animate-in fade-in zoom-in duration-300">
        <div className="text-center mb-8">
            <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🚀
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">MiniPM</h1>
            <p className="text-gray-500">Enter your Organization ID to access your workspace.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Organization Slug</label>
            <input
              type="text"
              required
              placeholder="e.g. acme-corp"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:outline-none transition-all font-medium"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
            <p className="text-xs text-gray-400 mt-3 bg-gray-50 p-2 rounded border border-gray-100">
                💡 Hint: You can create <b>New id</b> just by typing your organization name.
            </p>
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200"
          >
            Access Dashboard →
          </button>
        </form>
      </div>
    </div>
  );
}