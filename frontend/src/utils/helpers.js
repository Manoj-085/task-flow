export const priorityColor = (priority) => {
  const map = {
    high: 'text-red-500 bg-red-50 dark:bg-red-900/20',
    medium: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20',
    low: 'text-green-500 bg-green-50 dark:bg-green-900/20',
  };
  return map[priority] || map.medium;
};

export const statusColor = (status) => {
  const map = {
    completed: 'text-green-600 bg-green-50 dark:bg-green-900/20',
    'in-progress': 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
    pending: 'text-gray-500 bg-gray-100 dark:bg-gray-800',
  };
  return map[status] || map.pending;
};

export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
};

export const isOverdue = (dueDate, status) => {
  if (!dueDate || status === 'completed') return false;
  return new Date(dueDate) < new Date();
};
