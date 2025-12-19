import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import authService from '../services/authService';
import logo from '../assets/logo.svg';

const VerifyEmailPage = () => {
    const { token } = useParams();
    const [status, setStatus] = useState('verifying'); // verifying, success, error
    const [message, setMessage] = useState('');

    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) return;
        hasRun.current = true;

        const verify = async () => {
            try {
                const data = await authService.verifyEmail(token);
                setStatus('success');
                setMessage(data.message);
            } catch (err) {
                setStatus('error');
                setMessage(err.response?.data?.message || 'Verification failed. The link may have expired.');
            }
        };
        verify();
    }, [token]);

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
            >
                <img src={logo} alt="TickDone" className="w-16 h-16 mx-auto mb-8" />

                {status === 'verifying' && (
                    <div className="space-y-4">
                        <Loader2 className="animate-spin text-primary-600 mx-auto" size={48} />
                        <h2 className="text-2xl font-bold text-slate-900">Verifying Email...</h2>
                        <p className="text-slate-500">Please wait while we confirm your email address.</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="space-y-4">
                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 size={40} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">Email Verified!</h2>
                        <p className="text-slate-600 mb-8">{message}</p>
                        <Link to="/login" className="btn btn-primary w-full py-3 block">
                            Proceed to Login
                        </Link>
                    </div>
                )}

                {status === 'error' && (
                    <div className="space-y-4">
                        <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <XCircle size={40} />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900">Verification Failed</h2>
                        <p className="text-slate-600 mb-8">{message}</p>
                        <Link to="/signup" className="btn btn-primary w-full py-3 block">
                            Try Signing Up Again
                        </Link>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default VerifyEmailPage;
