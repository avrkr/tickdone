import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, MapPin, Mic, Shield, User, Loader2, Save, CheckCircle2, Moon, Sun, Monitor, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { useTheme } from '../context/ThemeContext';
import userService from '../services/userService';

const SettingsPage = () => {
    const { user, setUser } = useAuth();
    const { permission, requestPermission } = useNotification();
    const { theme, toggleTheme } = useTheme();

    const [activeTab, setActiveTab] = useState('profile');
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Password State
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    const [micPermission, setMicPermission] = useState('prompt');
    const [locationPermission, setLocationPermission] = useState('prompt');

    useEffect(() => {
        if (navigator.permissions) {
            navigator.permissions.query({ name: 'microphone' }).then(res => {
                setMicPermission(res.state);
                res.onchange = () => setMicPermission(res.state);
            });
            navigator.permissions.query({ name: 'geolocation' }).then(res => {
                setLocationPermission(res.state);
                res.onchange = () => setLocationPermission(res.state);
            });
        }
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage('');
        setSuccessMessage('');
        try {
            const data = await userService.updateProfile({ name, email }, user.accessToken);
            // Merge existing session data (like tokens) with new profile data
            const updatedUser = { ...user, ...data };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            setSuccessMessage('Profile information updated successfully');
        } catch (err) {
            setErrorMessage(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            return setErrorMessage('New passwords do not match');
        }
        setPasswordLoading(true);
        setErrorMessage('');
        setSuccessMessage('');
        try {
            await userService.updatePassword({ currentPassword, newPassword }, user.accessToken);
            setSuccessMessage('Password changed successfully');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setShowPasswordForm(false);
        } catch (err) {
            setErrorMessage(err.response?.data?.message || 'Failed to change password');
        } finally {
            setPasswordLoading(false);
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    const handleMicRequest = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach(track => track.stop());
            setMicPermission('granted');
        } catch (err) {
            setMicPermission('denied');
        }
    };

    const handleLocationRequest = () => {
        navigator.geolocation.getCurrentPosition(
            () => setLocationPermission('granted'),
            () => setLocationPermission('denied')
        );
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Settings</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Sidebar Nav */}
                <div className="md:col-span-1 space-y-2">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center space-x-3 transition-colors ${activeTab === 'profile' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
                    >
                        <User size={20} />
                        <span>Profile & Account</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('security')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center space-x-3 transition-colors ${activeTab === 'security' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
                    >
                        <Shield size={20} />
                        <span>Security & Privacy</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('notifications')}
                        className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center space-x-3 transition-colors ${activeTab === 'notifications' ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50'}`}
                    >
                        <Bell size={20} />
                        <span>Notifications</span>
                    </button>
                </div>

                {/* Main Content */}
                <div className="md:col-span-2 space-y-8">
                    {/* Status Messages */}
                    <AnimatePresence>
                        {successMessage && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl flex items-center space-x-3 text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 size={18} />
                                <span>{successMessage}</span>
                            </motion.div>
                        )}
                        {errorMessage && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800 rounded-xl flex items-center space-x-3 text-rose-600 dark:text-rose-400">
                                <AlertCircle size={18} />
                                <span>{errorMessage}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {activeTab === 'profile' && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="card mb-8">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Display Theme</h2>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'light', icon: <Sun size={18} />, label: 'Light' },
                                        { id: 'dark', icon: <Moon size={18} />, label: 'Dark' },
                                        { id: 'auto', icon: <Monitor size={18} />, label: 'Auto' }
                                    ].map((mode) => (
                                        <button
                                            key={mode.id}
                                            onClick={() => toggleTheme(mode.id)}
                                            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${theme === mode.id
                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                                                : 'border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                                }`}
                                        >
                                            {mode.icon}
                                            <span className="text-sm font-medium mt-2">{mode.label}</span>
                                        </button>
                                    ))}
                                </div>
                                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                                    Auto mode switches between light and dark based on your local time (7 PM - 7 AM).
                                </p>
                            </div>

                            <div className="card shadow-md">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Profile Information</h2>
                                <form onSubmit={handleUpdateProfile} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Your Name" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
                                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="email@example.com" />
                                    </div>
                                    <button type="submit" disabled={loading} className="btn btn-primary px-6 py-2.5 flex items-center space-x-2">
                                        {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                                        <span>Save Profile</span>
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'security' && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="card shadow-md">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Security Settings</h2>
                                <div className="space-y-6">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center space-x-4">
                                                <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                                                    <Lock size={20} />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-slate-900 dark:text-white">Change Password</h3>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">Ensure your account stays secure</p>
                                                </div>
                                            </div>
                                            {!showPasswordForm && (
                                                <button onClick={() => setShowPasswordForm(true)} className="btn btn-outline text-sm">Update</button>
                                            )}
                                        </div>

                                        {showPasswordForm && (
                                            <motion.form
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                onSubmit={handleUpdatePassword}
                                                className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700 mt-2"
                                            >
                                                <div>
                                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Current Password</label>
                                                    <input
                                                        type="password"
                                                        value={currentPassword}
                                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                                        className="input-field"
                                                        required
                                                    />
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">New Password</label>
                                                        <input
                                                            type="password"
                                                            value={newPassword}
                                                            onChange={(e) => setNewPassword(e.target.value)}
                                                            className="input-field"
                                                            required
                                                            minLength={6}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Confirm New Password</label>
                                                        <input
                                                            type="password"
                                                            value={confirmPassword}
                                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                                            className="input-field"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-3 pt-2">
                                                    <button type="submit" disabled={passwordLoading} className="btn btn-primary px-6">
                                                        {passwordLoading ? <Loader2 size={18} className="animate-spin" /> : 'Change Password'}
                                                    </button>
                                                    <button type="button" onClick={() => setShowPasswordForm(false)} className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium">
                                                        Cancel
                                                    </button>
                                                </div>
                                            </motion.form>
                                        )}
                                    </div>

                                    <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                        <h3 className="font-bold text-slate-900 dark:text-white">External Permissions</h3>
                                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/20 rounded-xl">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Microphone Access</h4>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Add tasks instantly via voice recognition</p>
                                            </div>
                                            <button
                                                onClick={handleMicRequest}
                                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${micPermission === 'granted' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm'}`}
                                            >
                                                {micPermission === 'granted' ? 'Enabled' : 'Request Access'}
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/20 rounded-xl">
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Location Services</h4>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Tag tasks with your current location automatically</p>
                                            </div>
                                            <button
                                                onClick={handleLocationRequest}
                                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${locationPermission === 'granted' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm'}`}
                                            >
                                                {locationPermission === 'granted' ? 'Enabled' : 'Request Access'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'notifications' && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="card shadow-md">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Notification Preferences</h2>
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800">
                                        <div className="flex items-center space-x-6">
                                            <div className={`p-4 rounded-2xl ${permission === 'granted' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                                                <Bell size={28} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Desktop Alerts</h3>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">Get instant notifications when tasks are due or updated</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={requestPermission}
                                            disabled={permission === 'granted'}
                                            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${permission === 'granted' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 shadow-none' : 'btn-primary shadow-lg hover:translate-y-[-1px]'}`}
                                        >
                                            {permission === 'granted' ? 'System Enabled' : 'Enable Now'}
                                        </button>
                                    </div>

                                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-4">Integrations</h3>
                                        <div className="flex items-center justify-between p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 opacity-60">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Daily Email Summaries</span>
                                            </div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Automatic</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
