// import React, { useState, useRef } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { 
//     ClipboardDocumentListIcon, 
//     ExclamationTriangleIcon, 
//     CheckCircleIcon as SolidCheckCircleIcon,
//     EyeIcon,
//     EyeSlashIcon,
//     KeyIcon 
// } from '@heroicons/react/24/solid';
// import './Login.css'; // Reusing styles from Login.css

// // API endpoints defined from your documentation
// const REQUEST_OTP_API_ENDPOINT = process.env.REACT_APP_REQUEST_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/auth/reset-password-otp';
// const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/auth/reset-password-verification';
// const SET_NEW_PASSWORD_API_ENDPOINT = process.env.REACT_APP_SET_NEW_PASSWORD_API_ENDPOINT || 'https://swagger-dev.zasya.online/auth/new-password';

// const ResetPassword = () => {
//   const navigate = useNavigate();
  
//   const [step, setStep] = useState('request'); // 'request', 'verify', 'reset'
//   const [email, setEmail] = useState('');
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
  
//   const [isLoading, setIsLoading] = useState(false);
//   const [notification, setNotification] = useState({ message: '', type: '' });
  
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const otpInputRefs = useRef([]);

//   // Step 1: Request the OTP
//   const handleRequestOtp = async (e) => {
//     e.preventDefault();
//     setNotification({ message: '', type: '' });

//     if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       setNotification({ message: 'Please enter a valid email address.', type: 'error' });
//       return;
//     }

//     setIsLoading(true);
//     try {
//       const url = new URL(REQUEST_OTP_API_ENDPOINT);
//       url.searchParams.append('email', email);

//       const response = await fetch(url, {
//         method: 'POST',
//         headers: { 'accept': '*/*' }
//         // NO BODY - The API takes parameters in the query string
//       });

//       if (response.ok) {
//         setNotification({ message: 'An OTP has been sent to your email address.', type: 'success' });
//         setStep('verify');
//         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
//       } else {
//         const errorText = await response.text();
//         setNotification({ message: errorText || 'Failed to request OTP. Please check the email and try again.', type: 'error' });
//       }
//     } catch (error) {
//       console.error('Request OTP error:', error);
//       setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Step 2: Verify the entered OTP
//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();
//     const enteredOtp = otp.join('');
//     if(enteredOtp.length !== 6) {
//         setNotification({ message: 'Please enter a valid 6-digit OTP.', type: 'error' });
//         return;
//     }

//     setIsLoading(true);
//     setNotification({ message: '', type: '' });
//     try {
//       const url = new URL(VERIFY_OTP_API_ENDPOINT);
//       url.searchParams.append('email', email);
//       url.searchParams.append('otp', enteredOtp);

//       const response = await fetch(url, {
//         method: 'POST',
//         headers: { 'accept': '*/*' }
//         // NO BODY - The API takes parameters in the query string
//       });

//       if (response.ok) {
//         setNotification({ message: 'OTP verified successfully! Please set your new password.', type: 'success' });
//         setStep('reset');
//       } else {
//         setNotification({ message: 'Invalid or expired OTP. Please try again.', type: 'error' });
//         setOtp(new Array(6).fill(""));
//         otpInputRefs.current[0]?.focus();
//       }
//     } catch (error) {
//       console.error('Verify OTP error:', error);
//       setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
//     } finally {
//         setIsLoading(false);
//     }
//   }

//   // Step 3: Set the new password
//   const handleSetNewPassword = async (e) => {
//     e.preventDefault();
//     if(!newPassword || !confirmPassword) {
//         setNotification({ message: 'Please fill in both password fields.', type: 'error'});
//         return;
//     }
//     if (newPassword.length < 6) {
//         setNotification({ message: 'Password must be at least 6 characters long.', type: 'error'});
//         return;
//     }
//     if (newPassword !== confirmPassword) {
//         setNotification({ message: 'Passwords do not match. Please try again.', type: 'error'});
//         return;
//     }

//     setIsLoading(true);
//     setNotification({ message: '', type: '' });
//     try {
//         const url = new URL(SET_NEW_PASSWORD_API_ENDPOINT);
//         url.searchParams.append('email', email);
//         url.searchParams.append('password', newPassword);

//         const response = await fetch(url, {
//             method: 'POST',
//             headers: { 'accept': '*/*' }
//             // NO BODY - The API takes parameters in the query string
//         });

//         if (response.ok) {
//             setNotification({ message: 'Password has been reset successfully! Redirecting to login...', type: 'success' });
//             setTimeout(() => {
//                 navigate('/login');
//             }, 2500);
//         } else {
//             const errorText = await response.text();
//             setNotification({ message: errorText || 'Failed to set new password. Please try again.', type: 'error' });
//         }
//     } catch (error) {
//         console.error('Set new password error:', error);
//         setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
//     } finally {
//         setIsLoading(false);
//     }
//   }
  
//   const handleOtpChange = (element, index) => {
//     if (isNaN(element.value)) return;
//     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
//     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
//   };

//   const handleOtpKeyDown = (e, index) => {
//     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
//   };

//   const MessageDisplay = ({ message, type }) => {
//     if (!message) return null;
//     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
//     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
//     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';

//     return (
//         <div className={`message-box ${colors}`} role="alert" style={{marginTop: '1rem'}}>
//             <div className="message-box-icon-wrapper"> <Icon className={`message-box-icon ${iconColor}`} /> </div>
//             <div className="message-box-content"> <p className="message-box-text">{message}</p> </div>
//         </div>
//     );
//   };


//   return (
//     <div className="auth-page-container" style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#F9FAFB' }}>
//         <div className="auth-form-container" style={{ maxWidth: '30rem' }}>
//             <div className="mobile-logo-container" style={{ marginBottom: '1rem' }}>
//                 <div className="mobile-logo-icon-wrapper">
//                     <ClipboardDocumentListIcon className="mobile-logo-icon" />
//                 </div>
//                 <h1 className="mobile-logo-text">ZTool</h1>
//             </div>
            
//             {step === 'request' && (
//                 <>
//                     <div className="card-header" style={{ marginBottom: '1rem' }}>
//                         <h2 className="form-heading">Forgot Your Password?</h2>
//                         <p className="form-subheading">
//                             Enter your email address below and we'll send you a code to reset your password.
//                         </p>
//                     </div>
//                     <MessageDisplay message={notification.message} type={notification.type} />
//                     <form onSubmit={handleRequestOtp} className="form-content" noValidate>
//                         <div className="form-item">
//                             <label htmlFor="reset-email" className="input-label">Email Address</label>
//                             <input id="reset-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your registered email" className="form-input" autoComplete="email" disabled={isLoading} required />
//                         </div>
//                         <button type="submit" className="submit-button" disabled={isLoading} style={{ marginTop: '1rem' }}>
//                             {isLoading ? 'Sending Code...' : 'Send Reset Code'}
//                         </button>
//                     </form>
//                 </>
//             )}

//             {step === 'verify' && (
//                 <>
//                     <div className="card-header" style={{ marginBottom: '1rem' }}>
//                         <h2 className="form-heading">Check Your Email</h2>
//                         <p className="form-subheading">We sent a 6-digit code to <strong>{email}</strong>. Please enter it below.</p>
//                     </div>
//                     <MessageDisplay message={notification.message} type={notification.type} />
//                     <form onSubmit={handleVerifyOtp} className="form-content" noValidate>
//                         <div className="otp-input-group">
//                             {otp.map((data, index) => (
//                                 <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isLoading} />
//                             ))}
//                         </div>
//                         <button type="submit" className="submit-button" disabled={isLoading} style={{ marginTop: '1rem' }}>
//                             {isLoading ? 'Verifying...' : 'Verify Code'}
//                         </button>
//                     </form>
//                 </>
//             )}

//             {step === 'reset' && (
//                  <>
//                     <div className="card-header" style={{ marginBottom: '1rem' }}>
//                         <h2 className="form-heading">Set a New Password</h2>
//                         <p className="form-subheading">Create a new, secure password for your account.</p>
//                     </div>
//                     <MessageDisplay message={notification.message} type={notification.type} />
//                     <form onSubmit={handleSetNewPassword} className="form-content" noValidate>
//                         <div className="form-item password-wrapper">
//                             <label htmlFor="new-password" className="input-label">New Password</label>
//                             <div className="password-input-container">
//                                 <input id="new-password" type={showNewPassword ? 'text' : 'password'} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" className="form-input" disabled={isLoading} required/>
//                                 <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="password-toggle-btn" disabled={isLoading}>
//                                     {showNewPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
//                                 </button>
//                             </div>
//                         </div>
//                         <div className="form-item password-wrapper">
//                             <label htmlFor="confirm-password" className="input-label">Confirm New Password</label>
//                              <div className="password-input-container">
//                                 <input id="confirm-password" type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm your new password" className="form-input" disabled={isLoading} required/>
//                                 <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="password-toggle-btn" disabled={isLoading}>
//                                     {showConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
//                                 </button>
//                             </div>
//                         </div>
//                         <button type="submit" className="submit-button" disabled={isLoading} style={{ marginTop: '1rem' }}>
//                             {isLoading ? 'Saving...' : 'Reset Password'}
//                         </button>
//                     </form>
//                  </>
//             )}

//             <div className="tab-switch-prompt" style={{ marginTop: '1.5rem' }}>
//                 <p>
//                     Remember your password?{' '}
//                     <Link to="/login" className="tab-switch-link">
//                         Back to Login
//                     </Link>
//                 </p>
//             </div>
//         </div>
//     </div>
//   );
// };

// export default ResetPassword;


import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
    ClipboardDocumentListIcon, 
    ExclamationTriangleIcon, 
    CheckCircleIcon as SolidCheckCircleIcon,
    EyeIcon,
    EyeSlashIcon,
    KeyIcon 
} from '@heroicons/react/24/solid';
import './ResetPassword.css';

// API endpoints
const REQUEST_OTP_API_ENDPOINT = process.env.REACT_APP_REQUEST_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/auth/reset-password-otp';
const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/auth/reset-password-verification';
const SET_NEW_PASSWORD_API_ENDPOINT = process.env.REACT_APP_SET_NEW_PASSWORD_API_ENDPOINT || 'https://swagger-dev.zasya.online/auth/new-password';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [step, setStep] = useState('verify'); // Start at 'verify' step
  const [email, setEmail] = useState(location.state?.email || '');
  
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [isRequestingOtp, setIsRequestingOtp] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  
  const [notification, setNotification] = useState({ message: '', type: '' });
  
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const otpInputRefs = useRef([]);

  useEffect(() => {
    const initialEmail = location.state?.email;

    // Guard clause: Redirect if email is missing or invalid
    if (!initialEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(initialEmail)) {
      navigate('/login', { 
        replace: true, 
        state: { 
          notification: { 
            message: 'Please enter a valid email before requesting a password reset.', 
            type: 'error' 
          }
        }
      });
      return;
    }

    setEmail(initialEmail);

    // Automatically request the OTP on component mount
    const requestOtpOnMount = async () => {
      setIsRequestingOtp(true);
      setNotification({ message: '', type: '' });
      try {
        const url = new URL(REQUEST_OTP_API_ENDPOINT);
        url.searchParams.append('email', initialEmail);

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'accept': '*/*' }
        });

        if (response.ok) {
          setNotification({ message: `An OTP has been sent to ${initialEmail}.`, type: 'success' });
          setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
        } else {
          const errorText = await response.text();
          setNotification({ message: errorText || 'Failed to request OTP. This email may not be registered.', type: 'error' });
          setTimeout(() => navigate('/login'), 3000);
        }
      } catch (error) {
        console.error('Request OTP error:', error);
        setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
      } finally {
        setIsRequestingOtp(false);
      }
    };

    requestOtpOnMount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    if(enteredOtp.length !== 6) {
        setNotification({ message: 'Please enter a valid 6-digit OTP.', type: 'error' });
        return;
    }

    setIsLoading(true);
    setNotification({ message: '', type: '' });
    try {
      const url = new URL(VERIFY_OTP_API_ENDPOINT);
      url.searchParams.append('email', email);
      url.searchParams.append('otp', enteredOtp);

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'accept': '*/*' }
      });

      if (response.ok) {
        setNotification({ message: 'OTP verified successfully! Please set your new password.', type: 'success' });
        setStep('reset');
      } else {
        setNotification({ message: 'Invalid or expired OTP. Please try again.', type: 'error' });
        setOtp(new Array(6).fill(""));
        otpInputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error('Verify OTP error:', error);
      setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
    } finally {
        setIsLoading(false);
    }
  }

  const handleSetNewPassword = async (e) => {
    e.preventDefault();
    if(!newPassword || !confirmPassword) {
        setNotification({ message: 'Please fill in both password fields.', type: 'error'});
        return;
    }
    if (newPassword.length < 6) {
        setNotification({ message: 'Password must be at least 6 characters long.', type: 'error'});
        return;
    }
    if (newPassword !== confirmPassword) {
        setNotification({ message: 'Passwords do not match. Please try again.', type: 'error'});
        return;
    }

    setIsLoading(true);
    setNotification({ message: '', type: '' });
    try {
        const url = new URL(SET_NEW_PASSWORD_API_ENDPOINT);
        url.searchParams.append('email', email);
        url.searchParams.append('password', newPassword);

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'accept': '*/*' }
        });

        if (response.ok) {
            setNotification({ message: 'Password has been reset successfully! Redirecting to login...', type: 'success' });
            setTimeout(() => {
                navigate('/login');
            }, 2500);
        } else {
            const errorText = await response.text();
            setNotification({ message: errorText || 'Failed to set new password. Please try again.', type: 'error' });
        }
    } catch (error) {
        console.error('Set new password error:', error);
        setNotification({ message: 'A network error occurred. Please try again.', type: 'error' });
    } finally {
        setIsLoading(false);
    }
  }
  
  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
  };

  const MessageDisplay = ({ message, type }) => {
    if (!message) return null;
    const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
    const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
    const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';

    return (
        <div className={`message-box ${colors}`} role="alert" style={{marginTop: '1rem'}}>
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
            
            {isRequestingOtp ? (
                <div className="card-header" style={{ marginBottom: '1rem' }}>
                    <h2 className="form-heading">Requesting Reset Code...</h2>
                    <p className="form-subheading">Please wait while we contact the server.</p>
                </div>
            ) : step === 'verify' ? (
                <>
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h2 className="form-heading">Check Your Email</h2>
                        <p className="form-subheading">We sent a 6-digit code to <strong>{email}</strong>. Please enter it below.</p>
                    </div>
                    <MessageDisplay message={notification.message} type={notification.type} />
                    <form onSubmit={handleVerifyOtp} className="form-content" noValidate>
                        <div className="otp-input-group">
                            {otp.map((data, index) => (
                                <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isLoading} />
                            ))}
                        </div>
                        <button type="submit" className="submit-button" disabled={isLoading} style={{ marginTop: '1rem' }}>
                            {isLoading ? 'Verifying...' : 'Verify Code'}
                        </button>
                    </form>
                </>
            ) : step === 'reset' && (
                 <>
                    <div className="card-header" style={{ marginBottom: '1rem' }}>
                        <h2 className="form-heading">Set a New Password</h2>
                        <p className="form-subheading">Create a new, secure password for your account.</p>
                    </div>
                    <MessageDisplay message={notification.message} type={notification.type} />
                    <form onSubmit={handleSetNewPassword} className="form-content" noValidate>
                        <div className="form-item password-wrapper">
                            <label htmlFor="new-password" className="input-label">New Password</label>
                            <div className="password-input-container">
                                <input id="new-password" type={showNewPassword ? 'text' : 'password'} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" className="form-input" disabled={isLoading} required/>
                                <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="password-toggle-btn" disabled={isLoading}>
                                    {showNewPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
                                </button>
                            </div>
                        </div>
                        <div className="form-item password-wrapper">
                            <label htmlFor="confirm-password" className="input-label">Confirm New Password</label>
                             <div className="password-input-container">
                                <input id="confirm-password" type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm your new password" className="form-input" disabled={isLoading} required/>
                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="password-toggle-btn" disabled={isLoading}>
                                    {showConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" className="submit-button" disabled={isLoading} style={{ marginTop: '1rem' }}>
                            {isLoading ? 'Saving...' : 'Reset Password'}
                        </button>
                    </form>
                 </>
            )}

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