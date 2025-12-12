import { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import { useParams, Link } from 'react-router-dom';
import { TaskModal } from './TaskModal';

const GET_PROJECT_TASKS = gql`
  query GetProjectTasks($projectId: ID!) {
    allTasks(projectId: $projectId) {
      id
      title
      status
      assigneeEmail
      comments {
        id
        content
        authorEmail
        createdAt
      }
    }
    allProjects {
      id
      name
    }
  }
`;

const CREATE_TASK = gql`
  mutation CreateTask($projectId: ID!, $title: String!) {
    createTask(projectId: $projectId, title: $title) {
      task { id title status }
    }
  }
`;

const UPDATE_TASK = gql`
  mutation UpdateTask($taskId: ID!, $status: String!) {
    updateTask(taskId: $taskId, status: $status) {
      task { id status }
    }
  }
`;

export function ProjectBoard() {
  const { projectId } = useParams();
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const { loading, error, data, refetch } = useQuery(GET_PROJECT_TASKS, {
    variables: { projectId },
    pollInterval: 5000, // Auto-refresh every 5 seconds to see new comments
  });

  const [createTask] = useMutation(CREATE_TASK, {
    refetchQueries: [{ query: GET_PROJECT_TASKS, variables: { projectId } }],
  });

  const [updateTask] = useMutation(UPDATE_TASK);

  const handleAddTask = async () => {
    const title = window.prompt("Enter task title:");
    if (!title) return;
    try { await createTask({ variables: { projectId, title } }); } catch (err) { alert("Error"); }
  };

  const handleMove = async (e: React.MouseEvent, taskId: string, newStatus: string) => {
    e.stopPropagation(); 
    try {
        await updateTask({
            variables: { taskId, status: newStatus },
            optimisticResponse: {
                updateTask: {
                    __typename: "UpdateTask",
                    task: { __typename: "TaskType", id: taskId, status: newStatus }
                }
            }
        });
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="p-10">Loading Board...</div>;
  if (error) return <div className="p-10 text-red-500">Error: {error.message}</div>;

  const currentProject = data.allProjects.find((p: any) => p.id === projectId);
  const tasks = data.allTasks;
  const columns = ['TODO', 'IN_PROGRESS', 'DONE'];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Modal for Comments */}
      {selectedTask && (
        <TaskModal 
            task={selectedTask} 
            onClose={() => setSelectedTask(null)} 
            refetch={refetch}
        />
      )}

      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <Link to="/" className="text-gray-500 hover:text-gray-800 mb-2 inline-block">← Back to Dashboard</Link>
           <h1 className="text-2xl md:text-3xl font-bold">{currentProject?.name || 'Project Board'}</h1>
        </div>
        <button onClick={handleAddTask} className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
          + New Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((status) => (
          <div key={status} className="bg-gray-100 p-4 rounded-xl">
            <h3 className="font-bold text-gray-500 mb-4 text-sm tracking-wide uppercase">{status.replace('_', ' ')}</h3>
            <div className="space-y-3">
              {tasks.filter((t: any) => t.status === status).map((task: any) => (
                <div 
                    key={task.id} 
                    onClick={() => setSelectedTask(task)}
                    className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 cursor-pointer active:scale-95 transition-transform"
                >
                  <div className="flex justify-between items-start mb-3">
                     <h4 className="font-semibold text-gray-800">{task.title}</h4>
                  </div>
                  
                  {/* MOBILE FRIENDLY ACTION BAR */}
                  <div className="flex justify-between items-center border-t pt-3 mt-2 border-gray-100">
                    {/* Comment Indicator */}
                    <div className="flex items-center text-gray-400 text-xs">
                        <span className="mr-1">💬</span>
                        {task.comments.length > 0 ? `${task.comments.length}` : 'Add Comment'}
                    </div>

                    {/* ALWAYS VISIBLE BUTTONS */}
                    <div className="flex gap-2">
                        {status === 'TODO' && (
                            <button 
                                onClick={(e) => handleMove(e, task.id, 'IN_PROGRESS')} 
                                className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full border border-blue-100 hover:bg-blue-100"
                            >
                                Start →
                            </button>
                        )}
                        {status === 'IN_PROGRESS' && (
                            <button 
                                onClick={(e) => handleMove(e, task.id, 'DONE')} 
                                className="text-xs font-bold bg-green-50 text-green-600 px-3 py-1.5 rounded-full border border-green-100 hover:bg-green-100"
                            >
                                Complete ✓
                            </button>
                        )}
                        {status === 'DONE' && (
                             <span className="text-xs text-green-600 font-medium">Completed</span>
                        )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}