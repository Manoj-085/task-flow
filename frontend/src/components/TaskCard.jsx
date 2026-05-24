import { Link } from 'react-router-dom';
import { Pencil, Trash2, Calendar, Flag } from 'lucide-react';
import { priorityColor, statusColor, formatDate, isOverdue } from '../utils/helpers';

const TaskCard = ({ task, onDelete, onStatusChange }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className={`font-semibold text-gray-900 dark:text-white line-clamp-1 ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
          {task.title}
        </h3>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <Link
            to={`/tasks/${task._id}/edit`}
            className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-indigo-500"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{task.description}</p>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${priorityColor(task.priority)}`}>
          <Flag className="h-3 w-3" />
          {task.priority}
        </span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(task.status)}`}>
          {task.status}
        </span>
        {overdue && (
          <span className="text-xs font-medium px-2 py-0.5 rounded-full text-red-600 bg-red-50 dark:bg-red-900/20">
            Overdue
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        {task.dueDate && (
          <span className={`flex items-center gap-1 text-xs ${overdue ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'}`}>
            <Calendar className="h-3 w-3" />
            {formatDate(task.dueDate)}
          </span>
        )}
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="ml-auto text-xs border border-gray-200 dark:border-gray-700 rounded-lg px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
