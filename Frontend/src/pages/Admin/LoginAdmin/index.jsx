import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../../assets/images/logo/logo.svg';
import LogoDark from '../../../assets/images/logo/logo-dark.svg';
import LoginImg from '../../../assets/images/LoginImg/login.svg';
import { FiUser } from 'react-icons/fi';
import { TfiLock } from 'react-icons/tfi';

const LoginAdmin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Saving the token to Local Storage so the app stays logged in
        localStorage.setItem("token", "admin-session-active");
        navigate('/admin/dashboard');
    };

    return (
        <div className='min-h-screen border border-stroke bg-white dark:bg-boxdark'>
            <div className='flex flex-wrap items-center min-h-screen'>
                <div className='hidden w-full xl:block xl:w-1/2'>
                    <div className='py-18.5 px-26 text-center'>
                        <img className='dark:hidden' src={LogoDark} alt='Logo' />
                        <img className='mt-15' src={LoginImg} alt='Login' />
                    </div>
                </div>
                <div className='w-full p-4 xl:w-1/2'>
                    <form onSubmit={handleLogin}>
                        <h2 className='mb-9 text-2xl font-bold'>Login to Admin</h2>
                        <input 
                            type='text' placeholder='Username' className='w-full p-4 mb-4 border'
                            value={username} onChange={(e) => setUsername(e.target.value)} 
                        />
                        <input 
                            type='password' placeholder='Password' className='w-full p-4 mb-6 border'
                            value={password} onChange={(e) => setPassword(e.target.value)} 
                        />
                        <button type='submit' className='w-full p-4 bg-primary text-white'>Login</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginAdmin;