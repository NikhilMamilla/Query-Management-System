import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const AdminSignupPage: React.FC = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        confirm_password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirm_password) {
            setError('Passwords do not match');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/admin/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: formData.full_name,
                    email: formData.email,
                    password: formData.password
                }),
            });

            const data = await response.json();
            if (data.success) {
                alert('Admin Account Created! Please Login.');
                navigate('/admin/login');
            } else {
                setError(data.message || 'Signup failed');
            }
        } catch (err) {
            setError('Connection error');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-secondary-light p-6 relative overflow-hidden font-body">
            {/* Background Decor */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-blob"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400/5 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

            <div className="w-full max-w-[500px] bg-white/75 backdrop-blur-xl border border-white/80 p-8 md:p-10 rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(40,114,161,0.1)] relative z-10 hover:shadow-[0_20px_50px_-10px_rgba(40,114,161,0.15)] transition-all duration-500">
                <div className="mb-8 text-center">
                    <h2 className="font-heading ml-5 text-[2rem] font-bold bg-gradient-to-br from-primary to-primary-dark bg-clip-text text-transparent tracking-tight mb-2">
                        Admin Registration
                    </h2>
                    <p className="text-text-muted ml-5 font-medium">Create a new administrator account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-text-main mb-2 ml-5 opacity-90">Full Name</label>
                        <input
                            type="text"
                            name="full_name"
                            required
                            onChange={handleChange}
                            className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl text-text-main placeholder-text-muted/50 font-medium transition-all shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none focus:shadow-md"
                            placeholder="Enter Name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-text-main mb-2 ml-1 opacity-90">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            onChange={handleChange}
                            className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl text-text-main placeholder-text-muted/50 font-medium transition-all shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none focus:shadow-md"
                            placeholder="Enter Email"
                        />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-text-main mb-2 ml-1 opacity-90">Password</label>
                            <input
                                type="password"
                                name="password"
                                required
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl text-text-main placeholder-text-muted/50 font-medium transition-all shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none focus:shadow-md"
                                placeholder="••••••••"
                            />
                        </div>
                        <div>
                            <label className="block text-sm border-gray-200 font-bold text-text-main mb-2 ml-1 opacity-90">Confirm Password</label>
                            <input
                                type="password"
                                name="confirm_password"
                                required
                                onChange={handleChange}
                                className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl text-text-main placeholder-text-muted/50 font-medium transition-all shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none focus:shadow-md"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="text-danger text-sm text-center font-bold bg-red-50 py-3 rounded-xl border border-red-100 animate-fade-in flex items-center justify-center gap-2">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full p-4 bg-gradient-to-br from-primary to-primary-dark text-white rounded-2xl text-lg font-heading font-bold mt-4 shadow-lg hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 transition-all duration-300 relative overflow-hidden group"
                    >
                        <span className="relative z-10 group-hover:tracking-wide transition-all">Create Admin Account</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </button>

                    <div className="mt-6 text-center">
                        <p className="text-sm font-medium text-text-muted">
                            Already have an account? <span className="text-primary font-bold hover:text-primary-dark hover:underline cursor-pointer transition-colors" onClick={() => navigate('/admin/login')}>Login here</span>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminSignupPage;
