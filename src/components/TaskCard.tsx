import type { Task, TaskStatus } from '../utils/globalTypes';

type TaskCardProps = {
  task: Task;
};

const statusColors: Record<TaskStatus, string> = {
  todo: 'bg-gray-200 text-gray-800',
  'in-progress': 'bg-yellow-200 text-yellow-800',
  done: 'bg-green-200 text-green-800',
};

const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{task.title}</h2>
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[task.status]}`}>
          {task.status.replace('-', ' ').toUpperCase()}
        </span>
      </div>
      {task.description && <p className="text-gray-600 text-sm">{task.description}</p>}
    </div>
  );
};

export default TaskCard;
