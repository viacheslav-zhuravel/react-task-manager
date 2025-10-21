import { collection, getDocs, query, where } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/firebaseConfig';
import { useEffect, useState } from 'react';
import type { Task } from '../utils/globalTypes';
import Loader from '../components/Loader';
import TaskList from '../components/TaskList';

const Home = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // fetch tasks for the authenticated user from Firestore
  const getTasksForUser = async (userId: string): Promise<Task[]> => {
    try {
      const tasksRef = collection(db, 'tasks');
      // TODO add orderBy by creation date (in scope of adding timestamps to tasks)
      const q = query(tasksRef, where('userId', '==', userId));
      const snapshot = await getDocs(q);
      const tasks: Task[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Task[];
      return tasks;
    } catch (err) {
      console.error('Error getting tasks:', err);
      return [];
    }
  };

  // fetch tasks on component mount
  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      setLoading(true);
      const data = await getTasksForUser(user.uid);
      setTasks(data);
      setLoading(false);
    };
    fetchData();
  }, [user]);

  return (
    <div className="my-20 flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-bold mb-4">Welcome to TaskMate</h1>
      <p className="max-w-2xl text-lg text-gray-600 mb-20">
        Organize your tasks, track your progress, and stay productive every day. TaskMate allows
        users to manage their daily tasks: create, edit, delete.
      </p>
      {loading ? <Loader /> : <TaskList tasks={tasks} />}
    </div>
  );
};

export default Home;
