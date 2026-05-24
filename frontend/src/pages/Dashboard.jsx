import { Link } from 'react-router-dom';
import { useStats } from '../hooks/useTasks';
import StatCard from '../components/StatCard';
import Spinner from '../components/Spinner';
import { CheckCircle, Clock, ListTodo, BarChart3, Plus, ArrowRight } from 'lucide-react';
import { statusColor, priorityColor, formatDate } from '../utils/helpers';

const Dashboard = () => {
  const { stats, recentTasks, loading } = useStats();

  const progress = stats?.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Here's what's happening with your tasks</p>
        </div>
        <Link
          to="/tasks/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition shadow-md"
        >
          <Plus className="h-4 w-4" />
          New Task
        </Link>
      </div>

      {loading ? (
        <div className="py-20"><Spinner size="lg" /></div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Tasks" value={stats?.total} icon={ListTodo} color="bg-indigo-500" />
            <StatCard label="Completed" value={stats?.completed} icon={CheckCircle} color="bg-green-500" />
            <StatCard label="In Progress" value={stats?.inProgress} icon={BarChart3} color="bg-blue-500" />
            <StatCard label="Pending" value={stats?.pending} icon={Clock} color="bg-yellow-500" />
          </div>

          {/* Progress bar */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Progress</span>
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{progress}%</span>
            </div>
            <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {stats?.completed} of {stats?.total} tasks completed
            </p>
          </div>

          {/* Recent tasks */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
              <h2 className="font-semibold text-gray-900 dark:text-white">Recent Tasks</h2>
              <Link to="/tasks" className="flex items-center gap-1 text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {recentTasks.length === 0 ? (
              <div className="py-12 text-center text-gray-400 dark:text-gray-500">
                <ListTodo className="h-10 w-10 mx-auto mb-2 opacity-40" />
                <p>No tasks yet. Create your first one!</p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {recentTasks.map((task) => (
                  <li key={task._id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${task.status === 'completed' ? 'bg-green-500' : task.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'}`} />
                      <span className={`text-sm font-medium truncate ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}>
                        {task.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColor(task.priority)}`}>{task.priority}</span>
                      <span className="text-xs text-gray-400">{formatDate(task.dueDate)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
