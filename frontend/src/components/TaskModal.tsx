import { useState } from 'react';
import { useMutation, gql } from '@apollo/client';

const CREATE_COMMENT = gql`
  mutation CreateComment($taskId: ID!, $content: String!) {
    createComment(taskId: $taskId, content: $content) {
      comment {
        id
        content
        authorEmail
        createdAt
      }
    }
  }
`;

interface TaskModalProps {
  task: any;
  onClose: () => void;
  refetch: () => void;
}

export function TaskModal({ task, onClose, refetch }: TaskModalProps) {
  const [comment, setComment] = useState("");
  const [createComment] = useMutation(CREATE_COMMENT);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    await createComment({
      variables: { taskId: task.id, content: comment }
    });
    
    setComment("");
    refetch(); // Refresh data to show new comment
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 m-4">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-gray-800">{task.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>

        <div className="mb-6">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Status</span>
          <div className="mt-1">
             <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">{task.status}</span>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
            💬 Comments ({task.comments.length})
          </h3>
          
          <div className="space-y-4 max-h-60 overflow-y-auto mb-4 bg-gray-50 p-4 rounded-lg">
            {task.comments.length === 0 ? (
                <p className="text-gray-400 text-sm italic">No comments yet.</p>
            ) : (
                task.comments.map((c: any) => (
                <div key={c.id} className="bg-white p-3 rounded shadow-sm">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>{c.authorEmail}</span>
                        <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-800 text-sm">{c.content}</p>
                </div>
                ))
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="text" 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}