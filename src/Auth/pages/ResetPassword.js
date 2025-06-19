import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardDocumentListIcon, ExclamationTriangleIcon, CheckCircleIcon as SolidCheckCircleIcon } from '@heroicons/react/24/solid';
import './Login.css'; // Reuse login CSS for similar styling

// This would be your API endpoint for initiating password reset
const FORGOT_PASSWORD_API_ENDPOINT = process.env.REACT_APP_FORGOT_PASSWORD_API_ENDPOINT || 'https://app2.zasya.online/api/request-password-reset'; // Example

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotification({ message: '', type: '' });

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotification({ message: 'Please enter a valid email address.', type: 'error' });
      return;
    }

    setIsLoading(true);
    try {
      // --- ACTUAL API CALL WOULD GO HERE ---
      // Example:
      // const response = await fetch(FORGOT_PASSWORD_API_ENDPOINT, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email }),
      // });
      // const data = await response.json();
      // if (response.ok) {
      //   setNotification({ message: data.message || 'If an account with this email exists, a password reset link has been sent.', type: 'success' });
      //   setEmail(''); // Clear email field on success
      // } else {
      //   setNotification({ message: data.message || 'Failed to request password reset. Please try again.', type: 'error' });
      // }

      // For now, simulate success
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
      setNotification({ message: 'If an account with this email exists, a password reset link has been sent.', type: 'success' });
      setEmail('');

    } catch (error) {
      console.error('Forgot password error:', error);
      setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };
  
  const MessageDisplay = ({ message, type }) => {
    if (!message) return null;
    const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
    const bgColor = type === 'success' ? 'bg-green-100' : 'bg-red-100';
    const borderColor = type === 'success' ? 'border-green-400' : 'border-red-400';
    const textColor = type === 'success' ? 'text-green-700' : 'text-red-700';
    const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';

    return (
        <div className={`message-box ${bgColor} ${borderColor} ${textColor}`} role="alert" style={{marginTop: '1rem'}}>
            <div className="message-box-icon-wrapper"> <Icon className={`message-box-icon ${iconColor}`} /> </div>
            <div className="message-box-content"> <p className="message-box-text">{message}</p> </div>
        </div>
    );
  };


  return (
    <div className="auth-page-container" style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#F9FAFB' }}>
        <div className="auth-form-container" style={{ maxWidth: '30rem' }}>
            <div className="mobile-logo-container" style={{ marginBottom: '1rem' }}>
                <div className="mobile-logo-icon-wrapper">
                    <ClipboardDocumentListIcon className="mobile-logo-icon" />
                </div>
                <h1 className="mobile-logo-text">ZTool</h1>
            </div>
            <div className="card-header" style={{ marginBottom: '1rem' }}>
                <h2 className="form-heading">Forgot Your Password?</h2>
                <p className="form-subheading">
                    No worries! Enter your email address below and we'll send you a link to reset your password.
                </p>
            </div>

            <MessageDisplay message={notification.message} type={notification.type} />
            
            <form onSubmit={handleSubmit} className="form-content" noValidate>
                <div className="form-item">
                    <label htmlFor="reset-email" className="input-label">Email Address</label>
                    <input
                        id="reset-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        className="form-input"
                        autoComplete="email"
                        disabled={isLoading}
                        required
                    />
                </div>
                <button type="submit" className="submit-button" disabled={isLoading} style={{ marginTop: '1rem' }}>
                    {isLoading ? (<><span className="spinner"></span> Sending...</>) : 'Send Reset Link'}
                </button>
            </form>
            <div className="tab-switch-prompt" style={{ marginTop: '1.5rem' }}>
                <p>
                    Remember your password?{' '}
                    <Link to="/login" className="tab-switch-link">
                        Back to Login
                    </Link>
                </p>
            </div>
        </div>
    </div>
  );
};

export default ResetPassword;