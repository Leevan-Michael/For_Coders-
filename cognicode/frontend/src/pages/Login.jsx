import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const resp = await login(email, password);
            // for now, redirect to hardcoded problem or problem list
            navigate('/topics');
        } catch (error) {
            console.error(error);
            alert('Login failed');
        }
    }

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/signup', { name: "Test User", email, password });
            alert('Signup success! Now please login.');
        } catch (err) {
            alert('Signup failed (or email exists)');
        }
    }

    const handleGoogleLogin = () => {
        window.location.href = 'http://localhost:4000/auth/google'; // Assuming standard passport js route
    }

    return (
        <div className="flex flex-col h-screen bg-[#131A26] font-sans text-gray-200">
            {/* Nav area so they can go back */}
            <div className="p-6 absolute top-0 left-0">
                <button onClick={() => navigate('/')} className="text-[#88cc14] font-bold flex items-center gap-2 hover:text-[#9FFF33] transition">
                    ← Back to Landing
                </button>
            </div>

            <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-md p-10 bg-[#182236] rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-[#2D3A54]">
                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 rounded-lg bg-[#88cc14] flex justify-center items-center shadow-[0_0_15px_rgba(136,204,20,0.5)]">
                            <span className="font-bold text-[#131A26] text-2xl">C</span>
                        </div>
                    </div>
                    <h2 className="text-3xl font-black text-center text-white mb-2 tracking-tight">Access CogniCode</h2>
                    <p className="text-gray-400 text-center mb-8 text-sm">Sign in to sync your progress</p>

                    {/* Google Login Button */}
                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        className="w-full py-3 px-4 bg-white hover:bg-gray-100 text-gray-800 rounded-md transition font-bold flex justify-center items-center gap-3 mb-6 shadow-md"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 48 48">
                            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                            <path fill="none" d="M0 0h48v48H0z"></path>
                        </svg>
                        Continue with Google
                    </button>

                    <div className="flex items-center mb-6">
                        <div className="flex-1 border-t border-gray-600"></div>
                        <span className="px-3 text-gray-500 text-sm">OR DEFAULT</span>
                        <div className="flex-1 border-t border-gray-600"></div>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="mt-1 block w-full rounded-md bg-[#131A26] border border-[#2D3A54] focus:border-[#88cc14] focus:ring-1 focus:ring-[#88cc14] text-white p-3 outline-none transition"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="mt-1 block w-full rounded-md bg-[#131A26] border border-[#2D3A54] focus:border-[#88cc14] focus:ring-1 focus:ring-[#88cc14] text-white p-3 outline-none transition"
                                required
                            />
                        </div>
                        <div className="flex gap-4 pt-2">
                            <button type="submit" className="w-full py-3 px-4 bg-[#88cc14] hover:bg-[#9FFF33] text-[#131A26] rounded-md transition font-extrabold shadow-[0_0_15px_rgba(136,204,20,0.3)]">
                                Log In
                            </button>
                            <button type="button" onClick={handleSignup} className="w-full py-3 px-4 bg-transparent border border-gray-500 hover:border-gray-400 hover:text-white text-gray-300 rounded-md transition font-bold">
                                Sign Up
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
