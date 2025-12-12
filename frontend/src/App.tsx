import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { ProjectBoard } from './components/ProjectBoard';
import { Login } from './components/Login'; 

const GET_PROJECTS = gql`
  query {
    allProjects { id name status description }
  }
`;

const CREATE_PROJECT = gql`
  mutation CreateProject($name: String!, $description: String) {
    createProject(name: $name, description: $description) {
      project { id name status }
    }
  }
`;

function Dashboard() {
  const { loading, error, data } = useQuery(GET_PROJECTS);
  const [createProject] = useMutation(CREATE_PROJECT, { refetchQueries: [{ query: GET_PROJECTS }] });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const currentOrg = localStorage.getItem('orgSlug') || 'Unknown';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    await createProject({ variables: formData });
    setFormData({ name: '', description: '' });
    setIsModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('orgSlug');
    window.location.href = '/login';
  };

  if (loading) return <div className="p-10">Loading...</div>;
  if (error) return <div className="p-10 text-red-500">{error.message}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                <h2 className="text-xl font-bold mb-4">Create New Project</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
                        <input required type="text" className="w-full border p-2 rounded" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea className="w-full border p-2 rounded" rows={3} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded font-medium">Create</button>
                    </div>
                </form>
            </div>
        </div>
      )}

      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">🚀 Project Dashboard</h1>
          <p className="text-gray-500 mt-2">
            Workspace: <span className="font-bold text-blue-600 uppercase">{currentOrg}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-4">
            <button 
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600 text-sm font-semibold px-2 transition-colors"
            >
                Log Out
            </button>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 shadow-sm transition-colors"
            >
                + New Project
            </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.allProjects.map((project: any) => (
          <div key={project.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">{project.status}</span>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description || "No description."}</p>
            </div>
            <Link to={`/project/${project.id}`} className="text-blue-600 text-sm font-semibold hover:text-blue-800 flex items-center gap-1">View Board →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const isAuthenticated = !!localStorage.getItem('orgSlug');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/project/:projectId" element={isAuthenticated ? <ProjectBoard /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;