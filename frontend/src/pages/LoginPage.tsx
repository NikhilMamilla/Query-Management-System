import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';


const LoginPage: React.FC = () => {
    const [contact, setContact] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validate = () => {
        if (!contact) return "Email or Mobile is required";
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
        const isMobile = /^\d{10}$/.test(contact);
        if (!isEmail && !isMobile) return "Invalid format (Email or 10-digit mobile)";
        return "";
    };

    const isFormValid = () => {
        const err = validate();
        return err === "";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const valError = validate();
        if (valError) {
            setError(valError);
            return;
        }

        setIsLoading(true);
        setError('');
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contact }),
            });

            const data = await response.json();
            if (data.success) {
                navigate('/verify-otp', { state: { userId: data.userId, type: 'login' } });
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('Connection error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen p-5 w-full">
            <div className="w-full max-w-[550px] bg-white/70 backdrop-blur-xl border border-white/80 p-10 rounded-3xl shadow-[0_10px_40px_-10px_rgba(40,114,161,0.1)] transition-transform hover:-translate-y-1">
                <h2 className="font-heading text-3xl font-bold bg-gradient-to-br from-primary to-primary-dark bg-clip-text text-transparent mb-2 text-center tracking-tight">
                    Login to Your Account
                </h2>
                <p className="text-base text-text-muted mb-10 text-center font-medium leading-relaxed">
                    Enter your email or mobile to get an OTP
                </p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-sm font-semibold text-text-main mb-2 ml-1">
                            Email ID or Mobile Number
                        </label>
                        <input
                            type="text"
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            placeholder="example@mail.com / 9876543210"
                            className="w-full p-4 border-2 border-gray-200 bg-white rounded-xl text-base text-text-main font-body transition-all shadow-[0_4px_10px_rgba(0,0,0,0.03)] focus:outline-none focus:border-primary-light focus:ring-4 focus:ring-primary/10"
                        />
                        {error && (
                            <p className="text-danger text-sm mt-2 flex items-center gap-1.5 font-medium">
                                {error}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="w-full p-4 bg-gradient-to-br from-primary to-primary-dark text-white rounded-[14px] text-lg font-heading font-semibold mt-4 shadow-lg hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 transition-all disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none relative overflow-hidden"
                        disabled={isLoading || !isFormValid()}
                    >
                        {isLoading ? 'Sending...' : 'Send OTP'}
                    </button>
                </form>
                <div className="mt-4 text-center text-sm">
                    Don't have an account? <Link to="/signup" className="text-primary font-semibold hover:text-primary-dark hover:underline transition-colors">Sign Up</Link>
                </div>
                <div className="mt-3 text-center text-sm">
                    <Link to="/admin/login" className="text-text-muted hover:text-text-main transition-colors no-underline">Admin Portal Access</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
