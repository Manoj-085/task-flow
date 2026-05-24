import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchTask } from '../services/taskService';
import TaskForm from '../components/TaskForm';
import Spinner from '../components/Spinner';

const EditTask = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTask(id)
      .then((res) => setTask(res.data.task))
      .catch(() => setError('Task not found'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Edit Task</h1>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
        {loading ? <Spinner size="lg" /> : error ? <p className="text-red-500">{error}</p> : <TaskForm initial={task} />}
      </div>
    </div>
  );
};

export default EditTask;
