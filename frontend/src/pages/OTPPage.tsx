import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const OTPPage: React.FC = () => {
    const [emailOtp, setEmailOtp] = useState<string[]>(new Array(6).fill(''));
    const [mobileOtp, setMobileOtp] = useState<string[]>(new Array(6).fill(''));
    const [timer, setTimer] = useState(60);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const emailRefs = useRef<HTMLInputElement[]>([]);
    const mobileRefs = useRef<HTMLInputElement[]>([]);

    const location = useLocation();
    const navigate = useNavigate();
    const { login } = useAuth();

    const userId = location.state?.userId;

    useEffect(() => {
        if (!userId) navigate('/login');

        let interval: any;
        if (timer > 0) {
            interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [timer, userId, navigate]);

    const handleChange = (value: string, index: number, type: 'email' | 'mobile') => {
        if (isNaN(Number(value))) return;

        if (type === 'email') {
            const newOtp = [...emailOtp];
            newOtp[index] = value;
            setEmailOtp(newOtp);
            if (value !== '' && index < 5) emailRefs.current[index + 1].focus();
        } else {
            const newOtp = [...mobileOtp];
            newOtp[index] = value;
            setMobileOtp(newOtp);
            if (value !== '' && index < 5) mobileRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number, type: 'email' | 'mobile') => {
        if (e.key === 'Backspace') {
            if (type === 'email' && !emailOtp[index] && index > 0) {
                emailRefs.current[index - 1].focus();
            } else if (type === 'mobile' && !mobileOtp[index] && index > 0) {
                mobileRefs.current[index - 1].focus();
            }
        }
    };

    const handleVerify = async () => {
        const eOtp = emailOtp.join('');
        const mOtp = mobileOtp.join('');
        if (eOtp.length !== 6 || mOtp.length !== 6) return;

        setIsSubmitting(true);
        setError('');
        try {
            const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, emailOtp: eOtp, mobileOtp: mOtp }),
            });

            const data = await response.json();
            if (data.success) {
                login(data.token, data.user);
                navigate('/');
            } else {
                setError(data.message || 'Verification failed');
            }
        } catch (err) {
            setError('Connection error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen p-5 w-full">
            <div className="w-full max-w-[500px] bg-white/70 backdrop-blur-xl border border-white/80 p-10 rounded-3xl shadow-[0_10px_40px_-10px_rgba(40,114,161,0.1)] transition-transform hover:-translate-y-1">
                <h2 className="font-heading text-3xl font-bold bg-gradient-to-br from-primary to-primary-dark bg-clip-text text-transparent mb-2 text-center tracking-tight">
                    Dual OTP Verification
                </h2>
                <p className="text-base text-text-muted mb-8 text-center font-medium leading-relaxed">
                    Please enter the OTPs sent to your Email and Mobile
                </p>

                <div className="mb-8">
                    <label className="block text-center text-sm font-semibold text-text-main mb-3">Email OTP</label>
                    <div className="flex justify-center gap-2 md:gap-3 my-2">
                        {emailOtp.map((data, index) => (
                            <input
                                key={`email-${index}`}
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={1}
                                className="w-10 h-12 md:w-12 md:h-14 p-0 text-center text-xl md:text-2xl font-bold font-heading border-2 border-gray-200 bg-white rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.05)] text-text-main focus:border-primary focus:ring-4 focus:ring-primary/10 focus:-translate-y-1 transition-all outline-none"
                                value={data}
                                onChange={(e) => handleChange(e.target.value, index, 'email')}
                                onKeyDown={(e) => handleKeyDown(e, index, 'email')}
                                ref={(el) => { if (el) emailRefs.current[index] = el; }}
                            />
                        ))}
                    </div>
                </div>

                <div className="mb-8">
                    <label className="block text-center text-sm font-semibold text-text-main mb-3">Mobile OTP</label>
                    <div className="flex justify-center gap-2 md:gap-3 my-2">
                        {mobileOtp.map((data, index) => (
                            <input
                                key={`mobile-${index}`}
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength={1}
                                className="w-10 h-12 md:w-12 md:h-14 p-0 text-center text-xl md:text-2xl font-bold font-heading border-2 border-gray-200 bg-white rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.05)] text-text-main focus:border-primary focus:ring-4 focus:ring-primary/10 focus:-translate-y-1 transition-all outline-none"
                                value={data}
                                onChange={(e) => handleChange(e.target.value, index, 'mobile')}
                                onKeyDown={(e) => handleKeyDown(e, index, 'mobile')}
                                ref={(el) => { if (el) mobileRefs.current[index] = el; }}
                            />
                        ))}
                    </div>
                </div>

                {error && <p className="text-danger text-sm text-center mt-4 font-medium animate-pulse">{error}</p>}

                <div className="text-center text-primary font-semibold mt-6 min-h-[24px]">
                    {timer > 0 ? (
                        <span className="text-text-muted">Resend codes in <span className="text-primary font-bold">{timer}s</span></span>
                    ) : (
                        <button
                            className="bg-transparent border-none text-primary font-bold cursor-pointer hover:underline hover:text-primary-dark transition-colors"
                            onClick={async () => {
                                try {
                                    const res = await fetch('http://localhost:5000/api/auth/resend-otp', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ userId }),
                                    });
                                    const data = await res.json();
                                    if (data.success) {
                                        setTimer(60);
                                        setError('');
                                        // Optional: Clear inputs for fresh start
                                        setEmailOtp(new Array(6).fill(''));
                                        setMobileOtp(new Array(6).fill(''));
                                        emailRefs.current[0].focus();
                                    } else {
                                        setError(data.message || 'Failed to resend');
                                    }
                                } catch (err) {
                                    setError('Connection error');
                                }
                            }}
                        >
                            Resend OTPs
                        </button>
                    )}
                </div>

                <button
                    className="w-full p-4 bg-gradient-to-br from-primary to-primary-dark text-white rounded-[14px] text-lg font-heading font-semibold mt-8 shadow-lg hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 transition-all disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none relative overflow-hidden"
                    onClick={handleVerify}
                    disabled={emailOtp.join('').length !== 6 || mobileOtp.join('').length !== 6 || isSubmitting}
                >
                    {isSubmitting ? 'Verifying...' : 'Verify Both OTPs'}
                </button>
            </div>
        </div>
    );
};

export default OTPPage;
