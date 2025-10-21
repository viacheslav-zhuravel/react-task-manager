import type { Task, TaskStatus } from '../utils/globalTypes';
import TaskCard from './TaskCard';
import { useState } from 'react';
const statusOptions: { value: TaskStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

type TaskListProps = {
  tasks: Task[];
};

const TaskList = ({ tasks }: TaskListProps) => {
  // filter tasks based on selected filter
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');
  const filteredTasks = filter === 'all' ? tasks : tasks.filter((task) => task.status === filter);

  return (
    <>
      {tasks.length === 0 ? (
        <p className="text-center text-gray-600">No tasks found. Start by adding a new task!</p>
      ) : (
        <div className="max-w-3xl mx-auto w-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">Your Tasks</h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as TaskStatus | 'all')}
              className="rounded-md border border-gray-300 bg-white p-2 text-base text-gray-700 shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {filteredTasks.length === 0 ? (
            <p className="text-gray-500">No tasks match the selected filter</p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};
export default TaskList;
