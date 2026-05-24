import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask, updateTask } from '../services/taskService';
import toast from 'react-hot-toast';
import Spinner from './Spinner';

const TaskForm = ({ initial = {} }) => {
  const navigate = useNavigate();
  const isEdit = !!initial._id;

  const [form, setForm] = useState({
    title: initial.title || '',
    description: initial.description || '',
    status: initial.status || 'pending',
    priority: initial.priority || 'medium',
    dueDate: initial.dueDate ? initial.dueDate.slice(0, 10) : '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error('Title is required');
    setLoading(true);
    try {
      if (isEdit) {
        await updateTask(initial._id, form);
        toast.success('Task updated');
      } else {
        await createTask(form);
        toast.success('Task created');
      }
      navigate('/tasks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition';
  const labelCls = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelCls}>Title *</label>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Optional description..." className={inputCls + ' resize-none'} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Status</label>
          <select name="status" value={form.status} onChange={handleChange} className={inputCls}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Priority</label>
          <select name="priority" value={form.priority} onChange={handleChange} className={inputCls}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Due Date</label>
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} className={inputCls} />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition disabled:opacity-60"
        >
          {loading && <Spinner size="sm" />}
          {isEdit ? 'Update Task' : 'Create Task'}
        </button>
        <button
          type="button"
          onClick={() => navigate('/tasks')}
          className="px-5 py-2.5 text-sm font-medium rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
