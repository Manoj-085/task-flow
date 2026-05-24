import TaskForm from '../components/TaskForm';

const NewTask = () => (
  <div className="p-6 max-w-2xl mx-auto">
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Create New Task</h1>
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
      <TaskForm />
    </div>
  </div>
);

export default NewTask;
