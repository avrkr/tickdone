import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Filter, Calendar,
    Flag, CheckCircle2, Circle, Clock,
    MoreVertical, Edit2, Trash2, MapPin,
    AlertTriangle, Loader2, Inbox
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import taskService from '../services/taskService';
import TaskModal from '../components/TaskModal';
import { format, isPast, isToday } from 'date-fns';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterPriority, setFilterPriority] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [modalLoading, setModalLoading] = useState(false);

    const { user } = useAuth();
    const { sendNotification } = useNotification();

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await taskService.getTasks(user.accessToken, {
                search,
                status: filterStatus,
                priority: filterPriority
            });
            setTasks(data);
            checkAndNotify(data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const checkAndNotify = (taskList) => {
        taskList.forEach(task => {
            if (task.status !== 'Completed' && task.dueDate) {
                const dueDate = new Date(task.dueDate);
                if (isToday(dueDate)) {
                    // Check if already notified this session to avoid spam
                    const notifiedTasks = JSON.parse(sessionStorage.getItem('notified_tasks') || '[]');
                    if (!notifiedTasks.includes(task._id)) {
                        sendNotification('Task Due Today!', {
                            body: `"${task.title}" is due today. Stay focused!`,
                            tag: task._id
                        });
                        sessionStorage.setItem('notified_tasks', JSON.stringify([...notifiedTasks, task._id]));
                    }
                }
            }
        });
    };

    useEffect(() => {
        fetchTasks();
    }, [search, filterStatus, filterPriority]);

    const handleCreateOrUpdate = async (taskData) => {
        setModalLoading(true);
        try {
            if (editingTask) {
                await taskService.updateTask(editingTask._id, taskData, user.accessToken);
            } else {
                await taskService.createTask(taskData, user.accessToken);
            }
            setIsModalOpen(false);
            setEditingTask(null);
            fetchTasks();
        } catch (error) {
            console.error('Error saving task:', error);
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await taskService.deleteTask(id, user.accessToken);
                fetchTasks();
            } catch (error) {
                console.error('Error deleting task:', error);
            }
        }
    };

    const toggleStatus = async (task) => {
        const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
        try {
            await taskService.updateTask(task._id, { status: newStatus }, user.accessToken);
            fetchTasks();
        } catch (error) {
            console.error('Error updating task status:', error);
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return 'text-rose-600 bg-rose-50 dark:bg-rose-900/20 border-rose-100 dark:border-rose-800';
            case 'Medium': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800';
            case 'Low': return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800';
            default: return 'text-slate-600 bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700';
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Tasks</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your daily goals and productivity</p>
                </div>
                <button
                    onClick={() => { setEditingTask(null); setIsModalOpen(true); }}
                    className="btn btn-primary flex items-center justify-center space-x-2 py-3 px-6"
                >
                    <Plus size={20} />
                    <span>New Task</span>
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 mb-8 flex flex-col md:flex-row gap-4 transition-colors">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input-field pl-10"
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="input-field min-w-[140px]"
                    >
                        <option value="">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="input-field min-w-[140px]"
                    >
                        <option value="">All Priority</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>

            {/* Task List */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="animate-spin text-primary-600 mb-4" size={40} />
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Loading your tasks...</p>
                </div>
            ) : tasks.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 transition-colors">
                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Inbox className="text-slate-300 dark:text-slate-600" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">No tasks found</h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Time to create your first task and stay productive!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    <AnimatePresence>
                        {tasks.map((task) => (
                            <motion.div
                                key={task._id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className={`card flex items-center p-4 hover:shadow-md transition-all group ${task.status === 'Completed' ? 'bg-slate-50/50 dark:bg-slate-900/50 opacity-75' : 'bg-white dark:bg-slate-900'}`}
                            >
                                <button
                                    onClick={() => toggleStatus(task)}
                                    className={`mr-4 transition-colors ${task.status === 'Completed' ? 'text-accent-600' : 'text-slate-300 dark:text-slate-600 hover:text-primary-400'}`}
                                >
                                    {task.status === 'Completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                </button>

                                <div className="flex-1 min-w-0">
                                    <h3 className={`font-bold text-lg truncate ${task.status === 'Completed' ? 'line-through text-slate-400 dark:text-slate-600' : 'text-slate-900 dark:text-white'}`}>
                                        {task.title}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        {task.dueDate && (
                                            <div className={`flex items-center space-x-1 ${task.status !== 'Completed' && isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate)) ? 'text-rose-600 dark:text-rose-400 font-medium' : ''}`}>
                                                <Calendar size={14} />
                                                <span>{format(new Date(task.dueDate), 'MMM d, yyyy')}</span>
                                            </div>
                                        )}
                                        <div className={`px-2 py-0.5 rounded-full border text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                                            {task.priority}
                                        </div>
                                        {task.location?.city && (
                                            <div className="flex items-center space-x-1">
                                                <MapPin size={14} />
                                                <span>{task.location.city}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => { setEditingTask(task); setIsModalOpen(true); }}
                                        className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(task._id)}
                                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingTask(null); }}
                onSave={handleCreateOrUpdate}
                task={editingTask}
                loading={modalLoading}
            />
        </div>
    );
};

export default Dashboard;
