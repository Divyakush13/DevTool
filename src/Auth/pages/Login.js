// // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // import { useNavigate, useLocation, Link } from 'react-router-dom';
// // // // // // // import { 
// // // // // // //     ClipboardDocumentListIcon, 
// // // // // // //     CheckCircleIcon as SolidCheckCircleIcon,
// // // // // // //     UsersIcon,
// // // // // // //     ExclamationTriangleIcon,
// // // // // // //     InformationCircleIcon,
// // // // // // //     EyeIcon, // Added for show password
// // // // // // //     EyeSlashIcon // Added for hide password
// // // // // // // } from '@heroicons/react/24/solid';

// // // // // // // import { 
// // // // // // //     CubeIcon,
// // // // // // //     TicketIcon,
// // // // // // //     ChartBarIcon,
// // // // // // //     QuestionMarkCircleIcon
// // // // // // // } from '@heroicons/react/24/outline';

// // // // // // // import './Login.css';

// // // // // // // // Define API endpoints for Login
// // // // // // // const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://ztools.onrender.com/login';
// // // // // // // const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://ztools.onrender.com/register';

// // // // // // // const Login = () => {
// // // // // // //   const location = useLocation();
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const [activeTab, setActiveTab] = useState(
// // // // // // //     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
// // // // // // //   );

// // // // // // //   // Login form state
// // // // // // //   const [loginIdentifier, setLoginIdentifier] = useState('');
// // // // // // //   const [loginPassword, setLoginPassword] = useState('');
// // // // // // //   const [loginError, setLoginError] = useState('');
// // // // // // //   const [isLoginLoading, setIsLoginLoading] = useState(false);
// // // // // // //   const [showLoginPassword, setShowLoginPassword] = useState(false); // Added for login password visibility

// // // // // // //   // Register form state
// // // // // // //   const [registerFullName, setRegisterFullName] = useState('');
// // // // // // //   const [registerEmail, setRegisterEmail] = useState('');
// // // // // // //   const [registerPassword, setRegisterPassword] = useState('');
// // // // // // //   const [registerError, setRegisterError] = useState('');
// // // // // // //   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
// // // // // // //   const [showRegisterPassword, setShowRegisterPassword] = useState(false); // Added for register password visibility

// // // // // // //   // Notification state for general messages (success/error box)
// // // // // // //   const [notification, setNotification] = useState({ message: '', type: '' });

// // // // // // //   // Effect to check for existing login session
// // // // // // //   useEffect(() => {
// // // // // // //     const token = localStorage.getItem('authToken');
// // // // // // //     const storedUserDetails = localStorage.getItem('loggedInUserDetails');

// // // // // // //     if (token && storedUserDetails) {
// // // // // // //       try {
// // // // // // //         JSON.parse(storedUserDetails);
// // // // // // //         console.log("Auth token and user details found, navigating to dashboard.");
// // // // // // //         navigate('/dashboard');
// // // // // // //       } catch (e) {
// // // // // // //         console.error("Error parsing stored user details, clearing auth data.", e);
// // // // // // //         localStorage.removeItem('authToken');
// // // // // // //         localStorage.removeItem('loggedInUserDetails');
// // // // // // //       }
// // // // // // //     }
// // // // // // //   }, [navigate]);

// // // // // // //   // Effect to sync activeTab with URL and clear errors/notifications
// // // // // // //   useEffect(() => {
// // // // // // //     const currentPath = location.pathname.toLowerCase();
// // // // // // //     let newActiveTab = activeTab;

// // // // // // //     if (currentPath.includes('/signup')) {
// // // // // // //       newActiveTab = 'register';
// // // // // // //     } else if (currentPath.includes('/login') || currentPath === '/') {
// // // // // // //       newActiveTab = 'login';
// // // // // // //     }

// // // // // // //     if (newActiveTab !== activeTab) {
// // // // // // //       setActiveTab(newActiveTab);
// // // // // // //     }
    
// // // // // // //     setLoginError('');
// // // // // // //     setRegisterError('');
// // // // // // //     setNotification({ message: '', type: '' });
// // // // // // //   }, [location.pathname, activeTab]);

// // // // // // //   const handleLoginSubmit = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     setLoginError('');
// // // // // // //     setNotification({ message: '', type: '' });
// // // // // // //     setIsLoginLoading(true);

// // // // // // //     if (!loginIdentifier || loginIdentifier.length < 3) {
// // // // // // //       setLoginError('Please enter a valid username (min 3 chars) or email.');
// // // // // // //       setIsLoginLoading(false);
// // // // // // //       return;
// // // // // // //     }
// // // // // // //     if (!loginPassword || loginPassword.length < 4) {
// // // // // // //       setLoginError('Password must be at least 6 characters.');
// // // // // // //       setIsLoginLoading(false);
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     try {
// // // // // // //       const response = await fetch(LOGIN_API_ENDPOINT, {
// // // // // // //         method: 'POST',
// // // // // // //         headers: {
// // // // // // //           'Content-Type': 'application/json',
// // // // // // //           'accept': 'application/json',
// // // // // // //         },
// // // // // // //         body: JSON.stringify({
// // // // // // //           username: loginIdentifier,
// // // // // // //           password: loginPassword,
// // // // // // //         }),
// // // // // // //       });

// // // // // // //       let data;
// // // // // // //       const contentType = response.headers.get("content-type");
// // // // // // //       if (contentType && contentType.indexOf("application/json") !== -1) {
// // // // // // //         data = await response.json();
// // // // // // //       } else {
// // // // // // //         const errorText = await response.text();
// // // // // // //         setNotification({ message: `Server error: ${response.status}. ${errorText.substring(0,100)}`, type: 'error' });
// // // // // // //         setIsLoginLoading(false);
// // // // // // //         return;
// // // // // // //       }

// // // // // // //       if (response.ok) {
// // // // // // //         const token = data["token :"];
// // // // // // //         const user = data.user;

// // // // // // //         if (token && user) {
// // // // // // //           setNotification({ message: 'Login successful! Redirecting to dashboard...', type: 'success' });
// // // // // // //           window.loggedInUser = user;
// // // // // // //           localStorage.setItem('authToken', token);
// // // // // // //           localStorage.setItem('loggedInUserDetails', JSON.stringify(user));
// // // // // // //           setTimeout(() => navigate('/dashboard'), 1500);
// // // // // // //         } else {
// // // // // // //           setNotification({ message: 'Login successful, but token or user data missing in response.', type: 'error' });
// // // // // // //         }
// // // // // // //       } else {
// // // // // // //         let errorMessage = data?.message || data?.error || `Login failed. Status: ${response.status}`;
// // // // // // //         if (response.status === 401) {
// // // // // // //             errorMessage = "Invalid username or password. Please try again.";
// // // // // // //             if (data?.message?.toLowerCase().includes("password")) {
// // // // // // //                 errorMessage = "Incorrect password. Please try again.";
// // // // // // //             }
// // // // // // //         } else if (response.status === 404) {
// // // // // // //             errorMessage = "User not found. Please check your username or email.";
// // // // // // //         }
// // // // // // //         setNotification({ message: errorMessage, type: 'error' });
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Login error:', error);
// // // // // // //       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
// // // // // // //     } finally {
// // // // // // //       setIsLoginLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleRegisterSubmit = async (e) => {
// // // // // // //     e.preventDefault();
// // // // // // //     setRegisterError('');
// // // // // // //     setNotification({ message: '', type: '' });
// // // // // // //     setIsRegisterLoading(true);

// // // // // // //     if (registerFullName.length < 2) {
// // // // // // //       setRegisterError('Full name must be at least 2 characters.');
// // // // // // //       setIsRegisterLoading(false);
// // // // // // //       return;
// // // // // // //     }
// // // // // // //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
// // // // // // //       setRegisterError('Please enter a valid email address.');
// // // // // // //       setIsRegisterLoading(false);
// // // // // // //       return;
// // // // // // //     }
// // // // // // //     if (registerPassword.length < 6) {
// // // // // // //       setRegisterError('Password must be at least 6 characters.');
// // // // // // //       setIsRegisterLoading(false);
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     try {
// // // // // // //       const response = await fetch(REGISTER_API_ENDPOINT, {
// // // // // // //         method: 'POST',
// // // // // // //         headers: {
// // // // // // //           'Content-Type': 'application/json',
// // // // // // //           'accept': 'application/json',
// // // // // // //         },
// // // // // // //         body: JSON.stringify({
// // // // // // //           id: 0,
// // // // // // //           name: registerFullName,
// // // // // // //           email: registerEmail,
// // // // // // //           password: registerPassword,
// // // // // // //           active: true,
// // // // // // //           apps: [], // Empty array by default
// // // // // // //           role: {
// // // // // // //             roleId: 0,
// // // // // // //             name: "USER", // Default role set to USER
// // // // // // //             active: true,
// // // // // // //             permissions: [],
// // // // // // //             id: 0
// // // // // // //           },
// // // // // // //           permissions: [] // Empty array by default
// // // // // // //         }),
// // // // // // //       });

// // // // // // //       let data;
// // // // // // //       const contentType = response.headers.get("content-type");
// // // // // // //       if (contentType && contentType.indexOf("application/json") !== -1) {
// // // // // // //         data = await response.json();
// // // // // // //       } else {
// // // // // // //         const errorText = await response.text();
// // // // // // //         setNotification({ message: `Server error: ${response.status}. ${errorText.substring(0,100)}`, type: 'error' });
// // // // // // //         setIsRegisterLoading(false);
// // // // // // //         return;
// // // // // // //       }

// // // // // // //       if (response.ok) {
// // // // // // //         const token = data.token;
// // // // // // //         const user = data.user;

// // // // // // //         if (token && user) {
// // // // // // //           setNotification({ message: 'Registration successful! Logging you in...', type: 'success' });
// // // // // // //           window.loggedInUser = user;
// // // // // // //           localStorage.setItem('authToken', token);
// // // // // // //           localStorage.setItem('loggedInUserDetails', JSON.stringify(user));
// // // // // // //           setTimeout(() => navigate('/dashboard'), 1500);
// // // // // // //         } else {
// // // // // // //           setNotification({ message: 'Registration successful, but token or user data missing.', type: 'error' });
// // // // // // //         }
// // // // // // //       } else {
// // // // // // //          let errorMessage = data?.message || data?.error || `Registration failed. Status: ${response.status}`;
// // // // // // //          if (response.status === 400 && data?.message?.toLowerCase().includes("email already exists")) {
// // // // // // //             errorMessage = "This email address is already registered. Please try logging in.";
// // // // // // //          } else if (response.status === 409) {
// // // // // // //             errorMessage = data?.message || "An account with this email may already exist.";
// // // // // // //          }
// // // // // // //         setNotification({ message: errorMessage, type: 'error' });
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Registration error:', error);
// // // // // // //       setNotification({ message: 'A network error occurred during registration.', type: 'error' });
// // // // // // //     } finally {
// // // // // // //       setIsRegisterLoading(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleInputChange = (setter, errorSetter, value) => {
// // // // // // //     setter(value);
// // // // // // //     if (errorSetter) errorSetter('');
// // // // // // //     setNotification({ message: '', type: '' });
// // // // // // //   };

// // // // // // //   const switchTab = (newTab) => {
// // // // // // //     setActiveTab(newTab);
// // // // // // //     if (newTab === 'register') {
// // // // // // //       navigate('/signup', { replace: true });
// // // // // // //     } else {
// // // // // // //       navigate('/login', { replace: true });
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const MessageDisplay = ({ message, type }) => {
// // // // // // //     if (!message) return null;
// // // // // // //     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
// // // // // // //     const bgColor = type === 'success' ? 'bg-green-100' : 'bg-red-100';
// // // // // // //     const borderColor = type === 'success' ? 'border-green-400' : 'border-red-400';
// // // // // // //     const textColor = type === 'success' ? 'text-green-700' : 'text-red-700';
// // // // // // //     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';

// // // // // // //     return (
// // // // // // //         <div className={`message-box ${bgColor} ${borderColor} ${textColor}`} role="alert">
// // // // // // //             <div className="message-box-icon-wrapper">
// // // // // // //                  <Icon className={`message-box-icon ${iconColor}`} />
// // // // // // //             </div>
// // // // // // //             <div className="message-box-content">
// // // // // // //                 <p className="message-box-text">{message}</p>
// // // // // // //             </div>
// // // // // // //         </div>
// // // // // // //     );
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="auth-page-container">
// // // // // // //       <div className="auth-left-section">
// // // // // // //          <div className="auth-left-content">
// // // // // // //           <div className="logo-container">
// // // // // // //             <div className="logo-icon-wrapper">
// // // // // // //               <ClipboardDocumentListIcon className="logo-icon" />
// // // // // // //             </div>
// // // // // // //             <h1 className="logo-text">ZTool</h1>
// // // // // // //           </div>
// // // // // // //           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
// // // // // // //           <p className="left-description">
// // // // // // //             Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.
// // // // // // //           </p>
// // // // // // //           <div className="feature-boxes-container">
// // // // // // //             <div className="feature-box">
// // // // // // //               <div className="feature-box-header">
// // // // // // //                 <SolidCheckCircleIcon className="feature-icon" />
// // // // // // //                 <h3 className="feature-title">Unified Access</h3>
// // // // // // //               </div>
// // // // // // //               <p className="feature-description">
// // // // // // //                 Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.
// // // // // // //               </p>
// // // // // // //             </div>
// // // // // // //             <div className="feature-box">
// // // // // // //               <div className="feature-box-header">
// // // // // // //                 <UsersIcon className="feature-icon" />
// // // // // // //                 <h3 className="feature-title">Centralized Hub</h3>
// // // // // // //               </div>
// // // // // // //               <p className="feature-description">
// // // // // // //                 This is your central point for managing your account and accessing various tools designed to empower your workflow.
// // // // // // //               </p>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="auth-right-section">
// // // // // // //         <div className="auth-form-container">
// // // // // // //           <div className="mobile-logo-container">
// // // // // // //             <div className="mobile-logo-icon-wrapper">
// // // // // // //               <ClipboardDocumentListIcon className="mobile-logo-icon" />
// // // // // // //             </div>
// // // // // // //             <h1 className="mobile-logo-text">ZTool</h1>
// // // // // // //           </div>
// // // // // // //           <div className="card-header">
// // // // // // //             <h2 className="form-heading">
// // // // // // //               {activeTab === 'login' ? 'Welcome Back' : 'Create an Account'}
// // // // // // //             </h2>
// // // // // // //             <p className="form-subheading">
// // // // // // //               {activeTab === 'login'
// // // // // // //                 ? 'Enter your credentials to access your account'
// // // // // // //                 : 'Enter your information to create an account'}
// // // // // // //             </p>
// // // // // // //           </div>

// // // // // // //           <MessageDisplay message={notification.message} type={notification.type} />

// // // // // // //           <div className="tabs-container">
// // // // // // //              <div className="tabs-list">
// // // // // // //               <button
// // // // // // //                 className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`}
// // // // // // //                 onClick={() => switchTab('login')}
// // // // // // //                 disabled={isLoginLoading || isRegisterLoading}
// // // // // // //               >
// // // // // // //                 Login
// // // // // // //               </button>
// // // // // // //               <button
// // // // // // //                 className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`}
// // // // // // //                 onClick={() => switchTab('register')}
// // // // // // //                 disabled={isLoginLoading || isRegisterLoading}
// // // // // // //               >
// // // // // // //                 Register
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //           </div>

// // // // // // //           {activeTab === 'login' && (
// // // // // // //             <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
// // // // // // //               <div className="form-item">
// // // // // // //                 <label htmlFor="login-identifier" className="input-label">Username or Email</label>
// // // // // // //                 <input
// // // // // // //                   id="login-identifier"
// // // // // // //                   type="text"
// // // // // // //                   value={loginIdentifier}
// // // // // // //                   onChange={(e) => handleInputChange(setLoginIdentifier, setLoginError, e.target.value)}
// // // // // // //                   placeholder="Enter your username or email"
// // // // // // //                   className={`form-input ${loginError ? 'input-error' : ''}`}
// // // // // // //                   autoComplete="username"
// // // // // // //                   disabled={isLoginLoading}
// // // // // // //                 />
// // // // // // //                 {loginError && (loginError.includes('username') || loginError.includes('email') || loginError.includes('characters')) && (
// // // // // // //                   <p className="error-message-field">{loginError}</p>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //               <div className="form-item password-wrapper">
// // // // // // //                 <label htmlFor="login-password" className="input-label">Password</label>
// // // // // // //                 <div className="password-input-container">
// // // // // // //                   <input
// // // // // // //                     id="login-password"
// // // // // // //                     type={showLoginPassword ? 'text' : 'password'} // Toggle between text and password
// // // // // // //                     value={loginPassword}
// // // // // // //                     onChange={(e) => handleInputChange(setLoginPassword, setLoginError, e.target.value)}
// // // // // // //                     placeholder="Enter your password"
// // // // // // //                     className={`form-input ${loginError && loginError.includes('Password') ? 'input-error' : ''}`}
// // // // // // //                     autoComplete="current-password"
// // // // // // //                     disabled={isLoginLoading}
// // // // // // //                   />
// // // // // // //                   <button
// // // // // // //                     type="button"
// // // // // // //                     onClick={() => setShowLoginPassword(!showLoginPassword)}
// // // // // // //                     className="password-toggle-btn"
// // // // // // //                     aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
// // // // // // //                     disabled={isLoginLoading}
// // // // // // //                   >
// // // // // // //                     {showLoginPassword ? (
// // // // // // //                       <EyeSlashIcon className="password-toggle-icon" />
// // // // // // //                     ) : (
// // // // // // //                       <EyeIcon className="password-toggle-icon" />
// // // // // // //                     )}
// // // // // // //                   </button>
// // // // // // //                 </div>
// // // // // // //                 {loginError && loginError.includes('Password') && (
// // // // // // //                   <p className="error-message-field">{loginError}</p>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //               <button type="submit" className="submit-button" disabled={isLoginLoading}>
// // // // // // //                 {isLoginLoading ? 'Logging in...' : 'Login'}
// // // // // // //               </button>
// // // // // // //             </form>
// // // // // // //           )}

// // // // // // //           {activeTab === 'register' && (
// // // // // // //             <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
// // // // // // //               <div className="form-item">
// // // // // // //                 <label htmlFor="register-fullname" className="input-label">Full Name</label>
// // // // // // //                 <input
// // // // // // //                   id="register-fullname"
// // // // // // //                   type="text"
// // // // // // //                   value={registerFullName}
// // // // // // //                   onChange={(e) => handleInputChange(setRegisterFullName, setRegisterError, e.target.value)}
// // // // // // //                   placeholder="Enter your full name"
// // // // // // //                   className={`form-input ${registerError && registerError.includes('Full name') ? 'input-error' : ''}`}
// // // // // // //                   autoComplete="name"
// // // // // // //                   disabled={isRegisterLoading}
// // // // // // //                 />
// // // // // // //                 {registerError && registerError.includes('Full name') && (
// // // // // // //                   <p className="error-message-field">{registerError}</p>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //               <div className="form-item">
// // // // // // //                 <label htmlFor="register-email" className="input-label">Email</label>
// // // // // // //                 <input
// // // // // // //                   id="register-email"
// // // // // // //                   type="email"
// // // // // // //                   value={registerEmail}
// // // // // // //                   onChange={(e) => handleInputChange(setRegisterEmail, setRegisterError, e.target.value)}
// // // // // // //                   placeholder="Enter your email"
// // // // // // //                   className={`form-input ${registerError && registerError.includes('email address') ? 'input-error' : ''}`}
// // // // // // //                   autoComplete="email"
// // // // // // //                   disabled={isRegisterLoading}
// // // // // // //                 />
// // // // // // //                  {registerError && registerError.includes('email address') && (
// // // // // // //                   <p className="error-message-field">{registerError}</p>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //               <div className="form-item password-wrapper">
// // // // // // //                 <label htmlFor="register-password" className="input-label">Password</label>
// // // // // // //                 <div className="password-input-container">
// // // // // // //                   <input
// // // // // // //                     id="register-password"
// // // // // // //                     type={showRegisterPassword ? 'text' : 'password'} // Toggle between text and password
// // // // // // //                     value={registerPassword}
// // // // // // //                     onChange={(e) => handleInputChange(setRegisterPassword, setRegisterError, e.target.value)}
// // // // // // //                     placeholder="Choose a password (min. 6 characters)"
// // // // // // //                     className={`form-input ${registerError && registerError.includes('Password') ? 'input-error' : ''}`}
// // // // // // //                     autoComplete="new-password"
// // // // // // //                     disabled={isRegisterLoading}
// // // // // // //                   />
// // // // // // //                   <button
// // // // // // //                     type="button"
// // // // // // //                     onClick={() => setShowRegisterPassword(!showRegisterPassword)}
// // // // // // //                     className="password-toggle-btn"
// // // // // // //                     aria-label={showRegisterPassword ? 'Hide password' : 'Show password'}
// // // // // // //                     disabled={isRegisterLoading}
// // // // // // //                   >
// // // // // // //                     {showRegisterPassword ? (
// // // // // // //                       <EyeSlashIcon className="password-toggle-icon" />
// // // // // // //                     ) : (
// // // // // // //                       <EyeIcon className="password-toggle-icon" />
// // // // // // //                     )}
// // // // // // //                   </button>
// // // // // // //                 </div>
// // // // // // //                 {registerError && registerError.includes('Password') && (
// // // // // // //                   <p className="error-message-field">{registerError}</p>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //               <button type="submit" className="submit-button" disabled={isRegisterLoading}>
// // // // // // //                 {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
// // // // // // //               </button>
// // // // // // //             </form>
// // // // // // //           )}

// // // // // // //           <div className="tab-switch-prompt">
// // // // // // //             <p>
// // // // // // //               {activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
// // // // // // //               <button
// // // // // // //                 className="tab-switch-link"
// // // // // // //                 onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')}
// // // // // // //                 disabled={isLoginLoading || isRegisterLoading}
// // // // // // //               >
// // // // // // //                 {activeTab === 'login' ? 'Sign up' : 'Login'}
// // // // // // //               </button>
// // // // // // //             </p>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Login;



// // // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // // import { useNavigate, useLocation } from 'react-router-dom';
// // // // // // import { 
// // // // // //     ClipboardDocumentListIcon, 
// // // // // //     CheckCircleIcon as SolidCheckCircleIcon,
// // // // // //     UsersIcon,
// // // // // //     ExclamationTriangleIcon,
// // // // // //     EyeIcon,
// // // // // //     EyeSlashIcon,
// // // // // //     KeyIcon // For OTP UI
// // // // // // } from '@heroicons/react/24/solid';

// // // // // // import './Login.css';

// // // // // // // Define API endpoints
// // // // // // const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://ztools.onrender.com/login';
// // // // // // const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://ztools.onrender.com/public/verify-otp';
// // // // // // const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://ztools.onrender.com/register';

// // // // // // const Login = () => {
// // // // // //   const location = useLocation();
// // // // // //   const navigate = useNavigate();

// // // // // //   const [activeTab, setActiveTab] = useState(
// // // // // //     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
// // // // // //   );

// // // // // //   // --- States ---
// // // // // //   const [loginIdentifier, setLoginIdentifier] = useState('');
// // // // // //   const [loginPassword, setLoginPassword] = useState('');
// // // // // //   const [isLoginLoading, setIsLoginLoading] = useState(false);
// // // // // //   const [showLoginPassword, setShowLoginPassword] = useState(false);
  
// // // // // //   const [loginStep, setLoginStep] = useState('credentials');
// // // // // //   const [otp, setOtp] = useState(new Array(6).fill(""));
// // // // // //   const [isOtpVerifying, setIsOtpVerifying] = useState(false);
// // // // // //   const [userEmailForOtp, setUserEmailForOtp] = useState('');
// // // // // //   const otpInputRefs = useRef([]);

// // // // // //   const [registerFullName, setRegisterFullName] = useState('');
// // // // // //   const [registerEmail, setRegisterEmail] = useState('');
// // // // // //   const [registerPassword, setRegisterPassword] = useState('');
// // // // // //   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
// // // // // //   const [showRegisterPassword, setShowRegisterPassword] = useState(false);

// // // // // //   const [notification, setNotification] = useState({ message: '', type: '' });

// // // // // //   // --- Effects ---
// // // // // //   useEffect(() => {
// // // // // //     if (localStorage.getItem('authToken')) navigate('/dashboard');
// // // // // //   }, [navigate]);

// // // // // //   useEffect(() => {
// // // // // //     const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
// // // // // //     if (newTab !== activeTab) setActiveTab(newTab);
// // // // // //     setNotification({ message: '', type: '' });
// // // // // //   }, [location.pathname, activeTab]);

// // // // // //   // --- Step 1: Validate Credentials & Trigger OTP ---
// // // // // //   const handleLoginSubmit = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     setNotification({ message: '', type: '' });
// // // // // //     setIsLoginLoading(true);

// // // // // //     try {
// // // // // //       const response = await fetch(LOGIN_API_ENDPOINT, {
// // // // // //         method: 'POST',
// // // // // //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// // // // // //         body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
// // // // // //       });

// // // // // //       if (response.ok) {
// // // // // //         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
// // // // // //             setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
// // // // // //             return;
// // // // // //         }
// // // // // //         setUserEmailForOtp(loginIdentifier);
// // // // // //         setLoginStep('otp');
// // // // // //         const data = await response.json();
// // // // // //         setNotification({ 
// // // // // //             message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
// // // // // //             type: 'success' 
// // // // // //         });
// // // // // //         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
// // // // // //       } else {
// // // // // //         const data = await response.json();
// // // // // //         const errorMessage = data?.message || "Invalid username or password.";
// // // // // //         setNotification({ message: errorMessage, type: 'error' });
// // // // // //       }
// // // // // //     } catch (error) {
// // // // // //       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
// // // // // //     } finally {
// // // // // //       setIsLoginLoading(false);
// // // // // //     }
// // // // // //   };
  
// // // // // //   // --- Step 2: Verify OTP & Get Final Token ---
// // // // // //   const handleOtpVerify = async (e) => {
// // // // // //     e.preventDefault();
// // // // // //     setIsOtpVerifying(true);
// // // // // //     setNotification({ message: '', type: '' });
// // // // // //     const enteredOtp = otp.join("");

// // // // // //     if (enteredOtp.length !== 6) {
// // // // // //         setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
// // // // // //         setIsOtpVerifying(false);
// // // // // //         return;
// // // // // //     }

// // // // // //     try {
// // // // // //         const url = new URL(VERIFY_OTP_API_ENDPOINT);
// // // // // //         url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
// // // // // //         const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
// // // // // //         const data = await response.json();

// // // // // //         if (response.ok) {
// // // // // //             // --- THE FINAL FIX IS HERE ---
// // // // // //             // Use the correct key from your Postman response: "token :" (no space at the end)
// // // // // //             const token = data["token :"]; 
// // // // // //             const user = data.user;

// // // // // //             if (!token || !user) {
// // // // // //                 setNotification({ message: "OTP verification failed: Server response is incomplete.", type: 'error'});
// // // // // //                 return;
// // // // // //             }

// // // // // //             setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
// // // // // //             localStorage.setItem('authToken', token);
// // // // // //             localStorage.setItem('loggedInUserDetails', JSON.stringify(user));
// // // // // //             window.loggedInUser = user;
// // // // // //             setTimeout(() => navigate('/dashboard'), 1500);
// // // // // //         } else {
// // // // // //             const errorMessage = data?.message || 'Invalid OTP. Please try again.';
// // // // // //             setNotification({ message: errorMessage, type: 'error' });
// // // // // //             setOtp(new Array(6).fill(""));
// // // // // //             otpInputRefs.current[0]?.focus();
// // // // // //         }
// // // // // //     } catch (error) {
// // // // // //         setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
// // // // // //     } finally {
// // // // // //         setIsOtpVerifying(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const handleRegisterSubmit = async (e) => { /* Your register logic */ };

// // // // // //   // --- UI Helper Functions ---
// // // // // //   const handleOtpChange = (element, index) => {
// // // // // //     if (isNaN(element.value)) return;
// // // // // //     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
// // // // // //     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
// // // // // //   };

// // // // // //   const handleOtpKeyDown = (e, index) => {
// // // // // //     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
// // // // // //   };

// // // // // //   const switchTab = (newTab) => {
// // // // // //     setActiveTab(newTab);
// // // // // //     setLoginStep('credentials');
// // // // // //     navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
// // // // // //   };
  
// // // // // //   const MessageDisplay = ({ message, type }) => {
// // // // // //     if (!message) return null;
// // // // // //     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
// // // // // //     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
// // // // // //     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';

// // // // // //     return (
// // // // // //         <div className={`message-box ${colors}`} role="alert">
// // // // // //             <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
// // // // // //             <div className="message-box-content"><p className="message-box-text">{message}</p></div>
// // // // // //         </div>
// // // // // //     );
// // // // // //   };
  
// // // // // //   return (
// // // // // //     <div className="auth-page-container">
// // // // // //       {/* --- Left Decorative Section --- */}
// // // // // //       <div className="auth-left-section">
// // // // // //          <div className="auth-left-content">
// // // // // //           <div className="logo-container">
// // // // // //             <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
// // // // // //             <h1 className="logo-text">ZTool</h1>
// // // // // //           </div>
// // // // // //           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
// // // // // //           <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
// // // // // //           <div className="feature-boxes-container">
// // // // // //             <div className="feature-box">
// // // // // //               <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
// // // // // //               <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
// // // // // //             </div>
// // // // // //             <div className="feature-box">
// // // // // //               <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
// // // // // //               <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* --- Right Form Section --- */}
// // // // // //       <div className="auth-right-section">
// // // // // //         <div className="auth-form-container">
// // // // // //           <div className="mobile-logo-container">
// // // // // //             <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
// // // // // //             <h1 className="mobile-logo-text">ZTool</h1>
// // // // // //           </div>
// // // // // //           <MessageDisplay message={notification.message} type={notification.type} />
          
// // // // // //           {activeTab === 'login' && loginStep === 'otp' ? (
// // // // // //             // --- VIEW 2: OTP VERIFICATION ---
// // // // // //             <div className="otp-container">
// // // // // //                 <div className="card-header">
// // // // // //                     <KeyIcon className="otp-heading-icon"/>
// // // // // //                     <h2 className="form-heading">Check Your Email</h2>
// // // // // //                     <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
// // // // // //                 </div>
// // // // // //                 <form onSubmit={handleOtpVerify} className="form-content" noValidate>
// // // // // //                     <div className="otp-input-group">
// // // // // //                         {otp.map((data, index) => (
// // // // // //                             <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
// // // // // //                         ))}
// // // // // //                     </div>
// // // // // //                     <button type="submit" className="submit-button" disabled={isOtpVerifying}>
// // // // // //                         {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
// // // // // //                     </button>
// // // // // //                 </form>
// // // // // //                 <div className="tab-switch-prompt">
// // // // // //                     <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
// // // // // //                          ← Go Back to Login
// // // // // //                     </button>
// // // // // //                 </div>
// // // // // //             </div>
// // // // // //           ) : (
// // // // // //             // --- VIEW 1: CREDENTIALS & REGISTRATION TABS ---
// // // // // //             <>
// // // // // //                 <div className="card-header">
// // // // // //                     <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
// // // // // //                     <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
// // // // // //                 </div>
// // // // // //                 <div className="tabs-container">
// // // // // //                      <div className="tabs-list">
// // // // // //                       <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
// // // // // //                       <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
// // // // // //                     </div>
// // // // // //                 </div>

// // // // // //                 {activeTab === 'login' && (
// // // // // //                     <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
// // // // // //                         <div className="form-item">
// // // // // //                             <label htmlFor="login-identifier" className="input-label">Username or Email</label>
// // // // // //                             <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
// // // // // //                         </div>
// // // // // //                         <div className="form-item password-wrapper">
// // // // // //                             <label htmlFor="login-password" className="input-label">Password</label>
// // // // // //                             <div className="password-input-container">
// // // // // //                                 <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
// // // // // //                                 <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
// // // // // //                                     {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // // // //                                 </button>
// // // // // //                             </div>
// // // // // //                         </div>
// // // // // //                         <button type="submit" className="submit-button" disabled={isLoginLoading}>
// // // // // //                           {isLoginLoading ? 'Sending OTP...' : 'Continue'}
// // // // // //                         </button>
// // // // // //                     </form>
// // // // // //                 )}
                
// // // // // //                 {activeTab === 'register' && (
// // // // // //                     <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
// // // // // //                         <div className="form-item">
// // // // // //                             <label htmlFor="register-fullname" className="input-label">Full Name</label>
// // // // // //                             <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} />
// // // // // //                         </div>
// // // // // //                         <div className="form-item">
// // // // // //                             <label htmlFor="register-email" className="input-label">Email</label>
// // // // // //                             <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} />
// // // // // //                         </div>
// // // // // //                         <div className="form-item password-wrapper">
// // // // // //                             <label htmlFor="register-password" className="input-label">Password</label>
// // // // // //                             <div className="password-input-container">
// // // // // //                                 <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} />
// // // // // //                                 <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // // // // //                                     {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // // // //                                 </button>
// // // // // //                             </div>
// // // // // //                         </div>
// // // // // //                         <button type="submit" className="submit-button" disabled={isRegisterLoading}>
// // // // // //                             {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
// // // // // //                         </button>
// // // // // //                     </form>
// // // // // //                 )}
                
// // // // // //                 <div className="tab-switch-prompt">
// // // // // //                     <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
// // // // // //                       <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
// // // // // //                         {activeTab === 'login' ? 'Sign up' : 'Login'}
// // // // // //                       </button>
// // // // // //                     </p>
// // // // // //                 </div>
// // // // // //             </>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Login;


// // // // // import React, { useState, useEffect, useRef } from 'react';
// // // // // import { useNavigate, useLocation } from 'react-router-dom';
// // // // // import { 
// // // // //     ClipboardDocumentListIcon, 
// // // // //     CheckCircleIcon as SolidCheckCircleIcon,
// // // // //     UsersIcon,
// // // // //     ExclamationTriangleIcon,
// // // // //     EyeIcon,
// // // // //     EyeSlashIcon,
// // // // //     KeyIcon // For OTP UI
// // // // // } from '@heroicons/react/24/solid';

// // // // // import './Login.css';

// // // // // // Define API endpoints
// // // // // const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://ztools.onrender.com/login';
// // // // // const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://ztools.onrender.com/public/verify-otp';
// // // // // const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://ztools.onrender.com/register';

// // // // // const Login = () => {
// // // // //   const location = useLocation();
// // // // //   const navigate = useNavigate();

// // // // //   const [activeTab, setActiveTab] = useState(
// // // // //     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
// // // // //   );

// // // // //   // --- States ---
// // // // //   const [loginIdentifier, setLoginIdentifier] = useState('');
// // // // //   const [loginPassword, setLoginPassword] = useState('');
// // // // //   const [isLoginLoading, setIsLoginLoading] = useState(false);
// // // // //   const [showLoginPassword, setShowLoginPassword] = useState(false);
  
// // // // //   const [loginStep, setLoginStep] = useState('credentials');
// // // // //   const [otp, setOtp] = useState(new Array(6).fill(""));
// // // // //   const [isOtpVerifying, setIsOtpVerifying] = useState(false);
// // // // //   const [userEmailForOtp, setUserEmailForOtp] = useState('');
// // // // //   const otpInputRefs = useRef([]);

// // // // //   const [registerFullName, setRegisterFullName] = useState('');
// // // // //   const [registerEmail, setRegisterEmail] = useState('');
// // // // //   const [registerPassword, setRegisterPassword] = useState('');
// // // // //   const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
// // // // //   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
// // // // //   const [showRegisterPassword, setShowRegisterPassword] = useState(false);
// // // // //   const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

// // // // //   const [notification, setNotification] = useState({ message: '', type: '' });

// // // // //   // --- Effects ---
// // // // //   useEffect(() => {
// // // // //     if (localStorage.getItem('authToken')) navigate('/dashboard');
// // // // //   }, [navigate]);

// // // // //   useEffect(() => {
// // // // //     const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
// // // // //     if (newTab !== activeTab) setActiveTab(newTab);
// // // // //     setNotification({ message: '', type: '' });
// // // // //   }, [location.pathname, activeTab]);

// // // // //   // --- Step 1: Validate Credentials & Trigger OTP ---
// // // // //   const handleLoginSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setNotification({ message: '', type: '' });
// // // // //     if (!loginIdentifier || !loginPassword) {
// // // // //         setNotification({ message: "Please enter both username/email and password.", type: 'error' });
// // // // //         return;
// // // // //     }
// // // // //     setIsLoginLoading(true);

// // // // //     try {
// // // // //       const response = await fetch(LOGIN_API_ENDPOINT, {
// // // // //         method: 'POST',
// // // // //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// // // // //         body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
// // // // //       });

// // // // //       if (response.ok) {
// // // // //         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
// // // // //             setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
// // // // //             setIsLoginLoading(false);
// // // // //             return;
// // // // //         }
// // // // //         setUserEmailForOtp(loginIdentifier);
// // // // //         setLoginStep('otp');
// // // // //         const data = await response.json();
// // // // //         setNotification({ 
// // // // //             message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
// // // // //             type: 'success' 
// // // // //         });
// // // // //         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
// // // // //       } else {
// // // // //         const data = await response.json();
// // // // //         const errorMessage = data?.message || "Invalid username or password.";
// // // // //         setNotification({ message: errorMessage, type: 'error' });
// // // // //       }
// // // // //     } catch (error) {
// // // // //       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
// // // // //     } finally {
// // // // //       setIsLoginLoading(false);
// // // // //     }
// // // // //   };
  
// // // // //   // --- Step 2: Verify OTP & Get Final Token ---
// // // // //   const handleOtpVerify = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setIsOtpVerifying(true);
// // // // //     setNotification({ message: '', type: '' });
// // // // //     const enteredOtp = otp.join("");

// // // // //     if (enteredOtp.length !== 6) {
// // // // //         setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
// // // // //         setIsOtpVerifying(false);
// // // // //         return;
// // // // //     }

// // // // //     try {
// // // // //         const url = new URL(VERIFY_OTP_API_ENDPOINT);
// // // // //         url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
// // // // //         const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
// // // // //         const data = await response.json();

// // // // //         if (response.ok) {
// // // // //             const token = data["token :"]; 
// // // // //             const user = data.user;

// // // // //             if (!token || !user) {
// // // // //                 setNotification({ message: "OTP verification failed: Server response is incomplete.", type: 'error'});
// // // // //                 return;
// // // // //             }

// // // // //             setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
// // // // //             localStorage.setItem('authToken', token);
// // // // //             localStorage.setItem('loggedInUserDetails', JSON.stringify(user));
// // // // //             window.loggedInUser = user;
// // // // //             setTimeout(() => navigate('/dashboard'), 1500);
// // // // //         } else {
// // // // //             const errorMessage = data?.message || 'Invalid OTP. Please try again.';
// // // // //             setNotification({ message: errorMessage, type: 'error' });
// // // // //             setOtp(new Array(6).fill(""));
// // // // //             otpInputRefs.current[0]?.focus();
// // // // //         }
// // // // //     } catch (error) {
// // // // //         setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
// // // // //     } finally {
// // // // //         setIsOtpVerifying(false);
// // // // //     }
// // // // //   };

// // // // //   const handleRegisterSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setNotification({ message: '', type: '' });

// // // // //     if (!registerFullName || !registerEmail || !registerPassword || !registerConfirmPassword) {
// // // // //       setNotification({ message: "Please fill in all fields to register.", type: 'error' });
// // // // //       return;
// // // // //     }

// // // // //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
// // // // //       setNotification({ message: "Please enter a valid email address.", type: 'error' });
// // // // //       return;
// // // // //     }

// // // // //     if (registerPassword !== registerConfirmPassword) {
// // // // //       setNotification({ message: "Passwords do not match. Please try again.", type: 'error' });
// // // // //       return;
// // // // //     }

// // // // //     setIsRegisterLoading(true);

// // // // //     const payload = {
// // // // //       name: registerFullName,
// // // // //       email: registerEmail,
// // // // //       password: registerPassword,
// // // // //       active: true
// // // // //     };

// // // // //     try {
// // // // //       const response = await fetch(REGISTER_API_ENDPOINT, {
// // // // //         method: 'POST',
// // // // //         headers: { 
// // // // //           'Content-Type': 'application/json',
// // // // //           'accept': 'application/json' 
// // // // //         },
// // // // //         body: JSON.stringify(payload)
// // // // //       });
      
// // // // //       const data = await response.json();

// // // // //       if (response.ok) {
// // // // //         setNotification({ message: 'Registration successful! Please log in.', type: 'success' });
// // // // //         setTimeout(() => {
// // // // //           switchTab('login');
// // // // //           setLoginIdentifier(registerEmail);
// // // // //           setRegisterFullName('');
// // // // //           setRegisterEmail('');
// // // // //           setRegisterPassword('');
// // // // //           setRegisterConfirmPassword('');
// // // // //         }, 2000);
// // // // //       } else {
// // // // //         const errorMessage = data?.message || "Registration failed. Please try again.";
// // // // //         setNotification({ message: errorMessage, type: 'error' });
// // // // //       }

// // // // //     } catch (error) {
// // // // //       setNotification({ message: 'A network error occurred during registration. Please check your connection.', type: 'error' });
// // // // //     } finally {
// // // // //       setIsRegisterLoading(false);
// // // // //     }
// // // // //   };

// // // // //   // --- UI Helper Functions ---
// // // // //   const handleOtpChange = (element, index) => {
// // // // //     if (isNaN(element.value)) return;
// // // // //     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
// // // // //     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
// // // // //   };

// // // // //   const handleOtpKeyDown = (e, index) => {
// // // // //     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
// // // // //   };

// // // // //   const switchTab = (newTab) => {
// // // // //     setActiveTab(newTab);
// // // // //     setLoginStep('credentials');
// // // // //     navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
// // // // //   };
  
// // // // //   const MessageDisplay = ({ message, type }) => {
// // // // //     if (!message) return null;
// // // // //     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
// // // // //     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
// // // // //     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';

// // // // //     return (
// // // // //         <div className={`message-box ${colors}`} role="alert">
// // // // //             <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
// // // // //             <div className="message-box-content"><p className="message-box-text">{message}</p></div>
// // // // //         </div>
// // // // //     );
// // // // //   };
  
// // // // //   return (
// // // // //     <div className="auth-page-container">
// // // // //       {/* --- Left Decorative Section --- */}
// // // // //       <div className="auth-left-section">
// // // // //          <div className="auth-left-content">
// // // // //           <div className="logo-container">
// // // // //             <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
// // // // //             <h1 className="logo-text">ZTool</h1>
// // // // //           </div>
// // // // //           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
// // // // //           <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
// // // // //           <div className="feature-boxes-container">
// // // // //             <div className="feature-box">
// // // // //               <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
// // // // //               <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
// // // // //             </div>
// // // // //             <div className="feature-box">
// // // // //               <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
// // // // //               <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* --- Right Form Section --- */}
// // // // //       <div className="auth-right-section">
// // // // //         <div className="auth-form-container">
// // // // //           <div className="mobile-logo-container">
// // // // //             <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
// // // // //             <h1 className="mobile-logo-text">ZTool</h1>
// // // // //           </div>
// // // // //           <MessageDisplay message={notification.message} type={notification.type} />
          
// // // // //           {activeTab === 'login' && loginStep === 'otp' ? (
// // // // //             // --- VIEW 2: OTP VERIFICATION ---
// // // // //             <div className="otp-container">
// // // // //                 <div className="card-header">
// // // // //                     <KeyIcon className="otp-heading-icon"/>
// // // // //                     <h2 className="form-heading">Check Your Email</h2>
// // // // //                     <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
// // // // //                 </div>
// // // // //                 <form onSubmit={handleOtpVerify} className="form-content" noValidate>
// // // // //                     <div className="otp-input-group">
// // // // //                         {otp.map((data, index) => (
// // // // //                             <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
// // // // //                         ))}
// // // // //                     </div>
// // // // //                     <button type="submit" className="submit-button" disabled={isOtpVerifying}>
// // // // //                         {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
// // // // //                     </button>
// // // // //                 </form>
// // // // //                 <div className="tab-switch-prompt">
// // // // //                     <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
// // // // //                          ← Go Back to Login
// // // // //                     </button>
// // // // //                 </div>
// // // // //             </div>
// // // // //           ) : (
// // // // //             // --- VIEW 1: CREDENTIALS & REGISTRATION TABS ---
// // // // //             <>
// // // // //                 <div className="card-header">
// // // // //                     <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
// // // // //                     <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
// // // // //                 </div>
// // // // //                 <div className="tabs-container">
// // // // //                      <div className="tabs-list">
// // // // //                       <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
// // // // //                       <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
// // // // //                     </div>
// // // // //                 </div>

// // // // //                 {activeTab === 'login' && (
// // // // //                     <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
// // // // //                         <div className="form-item">
// // // // //                             <label htmlFor="login-identifier" className="input-label">Username or Email</label>
// // // // //                             <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
// // // // //                         </div>
// // // // //                         <div className="form-item password-wrapper">
// // // // //                             <label htmlFor="login-password" className="input-label">Password</label>
// // // // //                             <div className="password-input-container">
// // // // //                                 <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
// // // // //                                 <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
// // // // //                                     {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </div>
// // // // //                         <button type="submit" className="submit-button" disabled={isLoginLoading}>
// // // // //                           {isLoginLoading ? 'Sending OTP...' : 'Continue'}
// // // // //                         </button>
// // // // //                     </form>
// // // // //                 )}
                
// // // // //                 {activeTab === 'register' && (
// // // // //                     <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
// // // // //                         <div className="form-item">
// // // // //                             <label htmlFor="register-fullname" className="input-label">Full Name</label>
// // // // //                             <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} required/>
// // // // //                         </div>
// // // // //                         <div className="form-item">
// // // // //                             <label htmlFor="register-email" className="input-label">Email</label>
// // // // //                             <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} required/>
// // // // //                         </div>
// // // // //                         <div className="form-item password-wrapper">
// // // // //                             <label htmlFor="register-password" className="input-label">Create Password</label>
// // // // //                             <div className="password-input-container">
// // // // //                                 <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// // // // //                                 <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // // // //                                     {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </div>
// // // // //                         <div className="form-item password-wrapper">
// // // // //                             <label htmlFor="register-confirm-password" className="input-label">Confirm Password</label>
// // // // //                             <div className="password-input-container">
// // // // //                                 <input id="register-confirm-password" type={showRegisterConfirmPassword ? 'text' : 'password'} value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} placeholder="Confirm your password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// // // // //                                 <button type="button" onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // // // //                                     {showRegisterConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // // //                                 </button>
// // // // //                             </div>
// // // // //                         </div>
// // // // //                         <button type="submit" className="submit-button" disabled={isRegisterLoading}>
// // // // //                             {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
// // // // //                         </button>
// // // // //                     </form>
// // // // //                 )}
                
// // // // //                 <div className="tab-switch-prompt">
// // // // //                     <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
// // // // //                       <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
// // // // //                         {activeTab === 'login' ? 'Sign up' : 'Login'}
// // // // //                       </button>
// // // // //                     </p>
// // // // //                 </div>
// // // // //             </>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Login;




// // // // import React, { useState, useEffect, useRef } from 'react';
// // // // import { useNavigate, useLocation } from 'react-router-dom';
// // // // import { 
// // // //     ClipboardDocumentListIcon, 
// // // //     CheckCircleIcon as SolidCheckCircleIcon,
// // // //     UsersIcon,
// // // //     ExclamationTriangleIcon,
// // // //     EyeIcon,
// // // //     EyeSlashIcon,
// // // //     KeyIcon
// // // // } from '@heroicons/react/24/solid';

// // // // import './Login.css';

// // // // // Define API endpoints and consistent keys
// // // // const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://swagger-dev.zasya.online/login';
// // // // const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/public/verify-otp';
// // // // const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://swagger-dev.zasya.onlin/register';
// // // // const AUTH_TOKEN_KEY = 'authToken';
// // // // const USER_DETAILS_KEY = 'loggedInUserDetails';

// // // // const Login = () => {
// // // //   const location = useLocation();
// // // //   const navigate = useNavigate();

// // // //   const [activeTab, setActiveTab] = useState(
// // // //     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
// // // //   );

// // // //   // States
// // // //   const [loginIdentifier, setLoginIdentifier] = useState('');
// // // //   const [loginPassword, setLoginPassword] = useState('');
// // // //   const [isLoginLoading, setIsLoginLoading] = useState(false);
// // // //   const [showLoginPassword, setShowLoginPassword] = useState(false);
  
// // // //   const [loginStep, setLoginStep] = useState('credentials');
// // // //   const [otp, setOtp] = useState(new Array(6).fill(""));
// // // //   const [isOtpVerifying, setIsOtpVerifying] = useState(false);
// // // //   const [userEmailForOtp, setUserEmailForOtp] = useState('');
// // // //   const otpInputRefs = useRef([]);

// // // //   const [registerFullName, setRegisterFullName] = useState('');
// // // //   const [registerEmail, setRegisterEmail] = useState('');
// // // //   const [registerPassword, setRegisterPassword] = useState('');
// // // //   const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
// // // //   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
// // // //   const [showRegisterPassword, setShowRegisterPassword] = useState(false);
// // // //   const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

// // // //   const [notification, setNotification] = useState({ message: '', type: '' });

// // // //   useEffect(() => {
// // // //     if (localStorage.getItem(AUTH_TOKEN_KEY)) navigate('/dashboard');
// // // //   }, [navigate]);

// // // //   useEffect(() => {
// // // //     const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
// // // //     if (newTab !== activeTab) setActiveTab(newTab);
// // // //     setNotification({ message: '', type: '' });
// // // //   }, [location.pathname, activeTab]);

// // // //   const handleLoginSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setNotification({ message: '', type: '' });
// // // //     if (!loginIdentifier || !loginPassword) {
// // // //         setNotification({ message: "Please enter both username/email and password.", type: 'error' });
// // // //         return;
// // // //     }
// // // //     setIsLoginLoading(true);

// // // //     try {
// // // //       const response = await fetch(LOGIN_API_ENDPOINT, {
// // // //         method: 'POST',
// // // //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// // // //         body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
// // // //       });

// // // //       const data = await response.json();

// // // //       if (response.ok) {
// // // //         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
// // // //             setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
// // // //             setIsLoginLoading(false);
// // // //             return;
// // // //         }
// // // //         setUserEmailForOtp(loginIdentifier);
// // // //         setLoginStep('otp');
// // // //         setNotification({ 
// // // //             message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
// // // //             type: 'success' 
// // // //         });
// // // //         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
// // // //       } else {
// // // //         let errorMessage = "An unknown error occurred during login.";
// // // //         if (response.status === 401) {
// // // //             errorMessage = data?.message || "Invalid credentials. Please check your username and password.";
// // // //         } else {
// // // //             errorMessage = data?.message || `Login failed with status: ${response.status}`;
// // // //         }
// // // //         setNotification({ message: errorMessage, type: 'error' });
// // // //       }
// // // //     } catch (error) {
// // // //       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
// // // //     } finally {
// // // //       setIsLoginLoading(false);
// // // //     }
// // // //   };
  
// // // //   const handleOtpVerify = async (e) => {
// // // //     e.preventDefault();
// // // //     setIsOtpVerifying(true);
// // // //     setNotification({ message: '', type: '' });
// // // //     const enteredOtp = otp.join("");

// // // //     if (enteredOtp.length !== 6) {
// // // //         setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
// // // //         setIsOtpVerifying(false);
// // // //         return;
// // // //     }

// // // //     try {
// // // //         const url = new URL(VERIFY_OTP_API_ENDPOINT);
// // // //         url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
// // // //         const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
// // // //         const data = await response.json().catch(() => ({}));

// // // //         // =================================================================
// // // //         // STEP 1: ADD THIS CONSOLE LOG TO SEE THE *REAL* RESPONSE
// // // //         // =================================================================
// // // //         console.log('Actual OTP Response Data from Server:', data);

// // // //         if (response.ok) {
// // // //             // =================================================================
// // // //             // STEP 2: MAKE THE TOKEN AND USER EXTRACTION MORE ROBUST
// // // //             // =================================================================
// // // //             // The API might return "token : ", "token :", or just "token". Check for all.
// // // //             const token = data["token : "] || data["token :"] || data.token; 
// // // //             const user = data.user;

// // // //             if (!token || !user) {
// // // //                 setNotification({ message: "OTP verification failed: Server response is incomplete or has an unexpected format.", type: 'error'});
// // // //                 return;
// // // //             }

// // // //             setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
// // // //             localStorage.setItem(AUTH_TOKEN_KEY, token);
// // // //             localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
// // // //             window.loggedInUser = user;
// // // //             setTimeout(() => navigate('/dashboard'), 1500);
// // // //         } else {
// // // //             let errorMessage = "An unknown error occurred.";
// // // //             switch (response.status) {
// // // //                 case 400: errorMessage = data?.message || "Failed to verify OTP. Please try again."; break;
// // // //                 case 403: errorMessage = data?.message || "Invalid OTP. Please check the code and try again."; break;
// // // //                 case 500: errorMessage = data?.message || "An internal server error occurred. Please contact support."; break;
// // // //                 default: errorMessage = data?.message || `OTP verification failed with status: ${response.status}`;
// // // //             }
// // // //             setNotification({ message: errorMessage, type: 'error' });
// // // //             setOtp(new Array(6).fill(""));
// // // //             otpInputRefs.current[0]?.focus();
// // // //         }
// // // //     } catch (error) {
// // // //         setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
// // // //     } finally {
// // // //         setIsOtpVerifying(false);
// // // //     }
// // // //   };

// // // //   const handleRegisterSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     setNotification({ message: '', type: '' });

// // // //     if (!registerFullName || !registerEmail || !registerPassword || !registerConfirmPassword) {
// // // //       setNotification({ message: "Please fill in all fields to register.", type: 'error' }); return;
// // // //     }
// // // //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
// // // //       setNotification({ message: "Please enter a valid email address.", type: 'error' }); return;
// // // //     }
// // // //     if (registerPassword !== registerConfirmPassword) {
// // // //       setNotification({ message: "Passwords do not match. Please try again.", type: 'error' }); return;
// // // //     }
// // // //     setIsRegisterLoading(true);
// // // //     const payload = { name: registerFullName, email: registerEmail, password: registerPassword, active: true };
// // // //     try {
// // // //       const response = await fetch(REGISTER_API_ENDPOINT, {
// // // //         method: 'POST',
// // // //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// // // //         body: JSON.stringify(payload)
// // // //       });
// // // //       const data = await response.json();
// // // //       if (response.ok) {
// // // //         setNotification({ message: 'Registration successful! Please log in.', type: 'success' });
// // // //         setTimeout(() => {
// // // //           switchTab('login');
// // // //           setLoginIdentifier(registerEmail);
// // // //           setRegisterFullName(''); setRegisterEmail(''); setRegisterPassword(''); setRegisterConfirmPassword('');
// // // //         }, 2000);
// // // //       } else {
// // // //         const errorMessage = data?.message || "Registration failed. Please try again.";
// // // //         setNotification({ message: errorMessage, type: 'error' });
// // // //       }
// // // //     } catch (error) {
// // // //       setNotification({ message: 'A network error occurred during registration.', type: 'error' });
// // // //     } finally {
// // // //       setIsRegisterLoading(false);
// // // //     }
// // // //   };

// // // //   const handleOtpChange = (element, index) => {
// // // //     if (isNaN(element.value)) return;
// // // //     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
// // // //     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
// // // //   };

// // // //   const handleOtpKeyDown = (e, index) => {
// // // //     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
// // // //   };

// // // //   const switchTab = (newTab) => {
// // // //     setActiveTab(newTab);
// // // //     setLoginStep('credentials');
// // // //     navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
// // // //   };
  
// // // //   const MessageDisplay = ({ message, type }) => {
// // // //     if (!message) return null;
// // // //     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
// // // //     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
// // // //     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';
// // // //     return (
// // // //         <div className={`message-box ${colors}`} role="alert">
// // // //             <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
// // // //             <div className="message-box-content"><p className="message-box-text">{message}</p></div>
// // // //         </div>
// // // //     );
// // // //   };
  
// // // //   return (
// // // //     <div className="auth-page-container">
// // // //       <div className="auth-left-section">
// // // //          <div className="auth-left-content">
// // // //           <div className="logo-container">
// // // //             <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
// // // //             <h1 className="logo-text">ZTool</h1>
// // // //           </div>
// // // //           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
// // // //           <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
// // // //           <div className="feature-boxes-container">
// // // //             <div className="feature-box">
// // // //               <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
// // // //               <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
// // // //             </div>
// // // //             <div className="feature-box">
// // // //               <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
// // // //               <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //       <div className="auth-right-section">
// // // //         <div className="auth-form-container">
// // // //           <div className="mobile-logo-container">
// // // //             <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
// // // //             <h1 className="mobile-logo-text">ZTool</h1>
// // // //           </div>
// // // //           <MessageDisplay message={notification.message} type={notification.type} />
// // // //           {activeTab === 'login' && loginStep === 'otp' ? (
// // // //             <div className="otp-container">
// // // //                 <div className="card-header">
// // // //                     <KeyIcon className="otp-heading-icon"/>
// // // //                     <h2 className="form-heading">Check Your Email</h2>
// // // //                     <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
// // // //                 </div>
// // // //                 <form onSubmit={handleOtpVerify} className="form-content" noValidate>
// // // //                     <div className="otp-input-group">
// // // //                         {otp.map((data, index) => (
// // // //                             <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
// // // //                         ))}
// // // //                     </div>
// // // //                     <button type="submit" className="submit-button" disabled={isOtpVerifying}>
// // // //                         {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
// // // //                     </button>
// // // //                 </form>
// // // //                 <div className="tab-switch-prompt">
// // // //                     <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
// // // //                          ← Go Back to Login
// // // //                     </button>
// // // //                 </div>
// // // //             </div>
// // // //           ) : (
// // // //             <>
// // // //                 <div className="card-header">
// // // //                     <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
// // // //                     <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
// // // //                 </div>
// // // //                 <div className="tabs-container">
// // // //                      <div className="tabs-list">
// // // //                       <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
// // // //                       <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
// // // //                     </div>
// // // //                 </div>
// // // //                 {activeTab === 'login' && (
// // // //                     <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
// // // //                         <div className="form-item">
// // // //                             <label htmlFor="login-identifier" className="input-label">Username or Email</label>
// // // //                             <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
// // // //                         </div>
// // // //                         <div className="form-item password-wrapper">
// // // //                             <label htmlFor="login-password" className="input-label">Password</label>
// // // //                             <div className="password-input-container">
// // // //                                 <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
// // // //                                 <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
// // // //                                     {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </div>
// // // //                         <button type="submit" className="submit-button" disabled={isLoginLoading}>
// // // //                           {isLoginLoading ? 'Sending OTP...' : 'Continue'}
// // // //                         </button>
// // // //                     </form>
// // // //                 )}
// // // //                 {activeTab === 'register' && (
// // // //                     <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
// // // //                         <div className="form-item">
// // // //                             <label htmlFor="register-fullname" className="input-label">Full Name</label>
// // // //                             <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} required/>
// // // //                         </div>
// // // //                         <div className="form-item">
// // // //                             <label htmlFor="register-email" className="input-label">Email</label>
// // // //                             <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} required/>
// // // //                         </div>
// // // //                         <div className="form-item password-wrapper">
// // // //                             <label htmlFor="register-password" className="input-label">Create Password</label>
// // // //                             <div className="password-input-container">
// // // //                                 <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// // // //                                 <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // // //                                     {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </div>
// // // //                         <div className="form-item password-wrapper">
// // // //                             <label htmlFor="register-confirm-password" className="input-label">Confirm Password</label>
// // // //                             <div className="password-input-container">
// // // //                                 <input id="register-confirm-password" type={showRegisterConfirmPassword ? 'text' : 'password'} value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} placeholder="Confirm your password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// // // //                                 <button type="button" onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // // //                                     {showRegisterConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // // //                                 </button>
// // // //                             </div>
// // // //                         </div>
// // // //                         <button type="submit" className="submit-button" disabled={isRegisterLoading}>
// // // //                             {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
// // // //                         </button>
// // // //                     </form>
// // // //                 )}
// // // //                 <div className="tab-switch-prompt">
// // // //                     <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
// // // //                       <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
// // // //                         {activeTab === 'login' ? 'Sign up' : 'Login'}
// // // //                       </button>
// // // //                     </p>
// // // //                 </div>
// // // //             </>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Login;



// // // import React, { useState, useEffect, useRef } from 'react';
// // // import { useNavigate, useLocation, Link } from 'react-router-dom';
// // // import { 
// // //     ClipboardDocumentListIcon, 
// // //     CheckCircleIcon as SolidCheckCircleIcon,
// // //     UsersIcon,
// // //     ExclamationTriangleIcon,
// // //     EyeIcon,
// // //     EyeSlashIcon,
// // //     KeyIcon
// // // } from '@heroicons/react/24/solid';

// // // import './Login.css';

// // // // Define API endpoints and consistent keys
// // // const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://swagger-dev.zasya.online/login';
// // // const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/public/verify-otp';
// // // const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://swagger-dev.zasya.online/register';
// // // const AUTH_TOKEN_KEY = 'authToken';
// // // const USER_DETAILS_KEY = 'loggedInUserDetails';

// // // const Login = () => {
// // //   const location = useLocation();
// // //   const navigate = useNavigate();

// // //   const [activeTab, setActiveTab] = useState(
// // //     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
// // //   );

// // //   // States
// // //   const [loginIdentifier, setLoginIdentifier] = useState('');
// // //   const [loginPassword, setLoginPassword] = useState('');
// // //   const [isLoginLoading, setIsLoginLoading] = useState(false);
// // //   const [showLoginPassword, setShowLoginPassword] = useState(false);
  
// // //   const [loginStep, setLoginStep] = useState('credentials');
// // //   const [otp, setOtp] = useState(new Array(6).fill(""));
// // //   const [isOtpVerifying, setIsOtpVerifying] = useState(false);
// // //   const [userEmailForOtp, setUserEmailForOtp] = useState('');
// // //   const otpInputRefs = useRef([]);

// // //   const [registerFullName, setRegisterFullName] = useState('');
// // //   const [registerEmail, setRegisterEmail] = useState('');
// // //   const [registerPassword, setRegisterPassword] = useState('');
// // //   const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
// // //   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
// // //   const [showRegisterPassword, setShowRegisterPassword] = useState(false);
// // //   const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

// // //   const [notification, setNotification] = useState({ message: '', type: '' });

// // //   // This effect checks if we were redirected from another page with a notification
// // //   useEffect(() => {
// // //     if (location.state?.notification) {
// // //       setNotification(location.state.notification);
// // //       // Clear the state from history so the message doesn't reappear on refresh
// // //       navigate(location.pathname, { replace: true, state: {} });
// // //     }
// // //   }, [location.state, navigate]);

// // //   useEffect(() => {
// // //     if (localStorage.getItem(AUTH_TOKEN_KEY)) navigate('/dashboard');
// // //   }, [navigate]);

// // //   useEffect(() => {
// // //     const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
// // //     if (newTab !== activeTab) {
// // //       setActiveTab(newTab);
// // //       // Clear notifications when switching tabs, unless it's a redirected message
// // //       if (!location.state?.notification) {
// // //         setNotification({ message: '', type: '' });
// // //       }
// // //     }
// // //   }, [location.pathname, activeTab, location.state]);

// // //   const handleLoginSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setNotification({ message: '', type: '' });
// // //     if (!loginIdentifier || !loginPassword) {
// // //         setNotification({ message: "Please enter both username/email and password.", type: 'error' });
// // //         return;
// // //     }
// // //     setIsLoginLoading(true);

// // //     try {
// // //       const response = await fetch(LOGIN_API_ENDPOINT, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// // //         body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
// // //       });

// // //       const data = await response.json();

// // //       if (response.ok) {
// // //         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
// // //             setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
// // //             setIsLoginLoading(false);
// // //             return;
// // //         }
// // //         setUserEmailForOtp(loginIdentifier);
// // //         setLoginStep('otp');
// // //         setNotification({ 
// // //             message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
// // //             type: 'success' 
// // //         });
// // //         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
// // //       } else {
// // //         let errorMessage = "An unknown error occurred during login.";
// // //         if (response.status === 401) {
// // //             errorMessage = data?.message || "Invalid credentials. Please check your username and password.";
// // //         } else {
// // //             errorMessage = data?.message || `Login failed with status: ${response.status}`;
// // //         }
// // //         setNotification({ message: errorMessage, type: 'error' });
// // //       }
// // //     } catch (error) {
// // //       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
// // //     } finally {
// // //       setIsLoginLoading(false);
// // //     }
// // //   };
  
// // //   const handleOtpVerify = async (e) => {
// // //     e.preventDefault();
// // //     setIsOtpVerifying(true);
// // //     setNotification({ message: '', type: '' });
// // //     const enteredOtp = otp.join("");

// // //     if (enteredOtp.length !== 6) {
// // //         setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
// // //         setIsOtpVerifying(false);
// // //         return;
// // //     }

// // //     try {
// // //         const url = new URL(VERIFY_OTP_API_ENDPOINT);
// // //         url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
// // //         const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
// // //         const data = await response.json().catch(() => ({}));

// // //         if (response.ok) {
// // //             const token = data["token : "] || data["token :"] || data.token; 
// // //             const user = data.user;

// // //             if (!token || !user) {
// // //                 setNotification({ message: "OTP verification failed: Server response is incomplete or has an unexpected format.", type: 'error'});
// // //                 return;
// // //             }

// // //             setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
// // //             localStorage.setItem(AUTH_TOKEN_KEY, token);
// // //             localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
// // //             window.loggedInUser = user;
// // //             setTimeout(() => navigate('/dashboard'), 1500);
// // //         } else {
// // //             let errorMessage = "An unknown error occurred.";
// // //             switch (response.status) {
// // //                 case 400: errorMessage = data?.message || "Failed to verify OTP. Please try again."; break;
// // //                 case 403: errorMessage = data?.message || "Invalid OTP. Please check the code and try again."; break;
// // //                 case 500: errorMessage = data?.message || "An internal server error occurred. Please contact support."; break;
// // //                 default: errorMessage = data?.message || `OTP verification failed with status: ${response.status}`;
// // //             }
// // //             setNotification({ message: errorMessage, type: 'error' });
// // //             setOtp(new Array(6).fill(""));
// // //             otpInputRefs.current[0]?.focus();
// // //         }
// // //     } catch (error) {
// // //         setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
// // //     } finally {
// // //         setIsOtpVerifying(false);
// // //     }
// // //   };

// // //   const handleRegisterSubmit = async (e) => {
// // //     e.preventDefault();
// // //     setNotification({ message: '', type: '' });

// // //     if (!registerFullName || !registerEmail || !registerPassword || !registerConfirmPassword) {
// // //       setNotification({ message: "Please fill in all fields to register.", type: 'error' }); return;
// // //     }
// // //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
// // //       setNotification({ message: "Please enter a valid email address.", type: 'error' }); return;
// // //     }
// // //     if (registerPassword !== registerConfirmPassword) {
// // //       setNotification({ message: "Passwords do not match. Please try again.", type: 'error' }); return;
// // //     }
// // //     setIsRegisterLoading(true);
// // //     const payload = { name: registerFullName, email: registerEmail, password: registerPassword, active: true };
// // //     try {
// // //       const response = await fetch(REGISTER_API_ENDPOINT, {
// // //         method: 'POST',
// // //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// // //         body: JSON.stringify(payload)
// // //       });
// // //       const data = await response.json();

// // //       if (response.ok) {
// // //         const { user, token } = data;

// // //         if (!token || !user) {
// // //             setNotification({ message: "Registration succeeded, but auto-login failed. Please log in manually.", type: 'error'});
// // //             switchTab('login');
// // //             return;
// // //         }

// // //         setNotification({ message: 'Registration successful! Logging you in...', type: 'success' });
// // //         localStorage.setItem(AUTH_TOKEN_KEY, token);
// // //         localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
// // //         window.loggedInUser = user;
// // //         setTimeout(() => navigate('/dashboard'), 1500);

// // //       } else {
// // //         const errorMessage = data?.message || "Registration failed. This email may already be in use.";
// // //         setNotification({ message: errorMessage, type: 'error' });
// // //       }
// // //     } catch (error) {
// // //       setNotification({ message: 'A network error occurred during registration.', type: 'error' });
// // //     } finally {
// // //       setIsRegisterLoading(false);
// // //     }
// // //   };

// // //   const handleOtpChange = (element, index) => {
// // //     if (isNaN(element.value)) return;
// // //     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
// // //     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
// // //   };

// // //   const handleOtpKeyDown = (e, index) => {
// // //     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
// // //   };

// // //   const switchTab = (newTab) => {
// // //     setActiveTab(newTab);
// // //     setLoginStep('credentials');
// // //     navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
// // //   };
  
// // //   const MessageDisplay = ({ message, type }) => {
// // //     if (!message) return null;
// // //     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
// // //     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
// // //     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';
// // //     return (
// // //         <div className={`message-box ${colors}`} role="alert">
// // //             <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
// // //             <div className="message-box-content"><p className="message-box-text">{message}</p></div>
// // //         </div>
// // //     );
// // //   };
  
// // //   // --- ADDED: Constant to check if the link should be disabled ---
// // //   const isForgotPasswordDisabled = !loginIdentifier.trim();

// // //   return (
// // //     <div className="auth-page-container">
// // //       <div className="auth-left-section">
// // //          <div className="auth-left-content">
// // //           <div className="logo-container">
// // //             <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
// // //             <h1 className="logo-text">ZTool</h1>
// // //           </div>
// // //           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
// // //           <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
// // //           <div className="feature-boxes-container">
// // //             <div className="feature-box">
// // //               <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
// // //               <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
// // //             </div>
// // //             <div className="feature-box">
// // //               <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
// // //               <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //       <div className="auth-right-section">
// // //         <div className="auth-form-container">
// // //           <div className="mobile-logo-container">
// // //             <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
// // //             <h1 className="mobile-logo-text">ZTool</h1>
// // //           </div>
// // //           <MessageDisplay message={notification.message} type={notification.type} />
// // //           {activeTab === 'login' && loginStep === 'otp' ? (
// // //             <div className="otp-container">
// // //                 <div className="card-header">
// // //                     <KeyIcon className="otp-heading-icon"/>
// // //                     <h2 className="form-heading">Check Your Email</h2>
// // //                     <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
// // //                 </div>
// // //                 <form onSubmit={handleOtpVerify} className="form-content" noValidate>
// // //                     <div className="otp-input-group">
// // //                         {otp.map((data, index) => (
// // //                             <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
// // //                         ))}
// // //                     </div>
// // //                     <button type="submit" className="submit-button" disabled={isOtpVerifying}>
// // //                         {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
// // //                     </button>
// // //                 </form>
// // //                 <div className="tab-switch-prompt">
// // //                     <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
// // //                          ← Go Back to Login
// // //                     </button>
// // //                 </div>
// // //             </div>
// // //           ) : (
// // //             <>
// // //                 <div className="card-header">
// // //                     <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
// // //                     <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
// // //                 </div>
// // //                 <div className="tabs-container">
// // //                      <div className="tabs-list">
// // //                       <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
// // //                       <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
// // //                     </div>
// // //                 </div>
// // //                 {activeTab === 'login' && (
// // //                     <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
// // //                         <div className="form-item">
// // //                             <label htmlFor="login-identifier" className="input-label">Username or Email</label>
// // //                             <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
// // //                         </div>
// // //                         <div className="form-item password-wrapper">
// // //                             <div className="label-row">
// // //                                 <label htmlFor="login-password" className="input-label">Password</label>
// // //                                 <Link 
// // //                                     to="/reset-password" 
// // //                                     state={{ email: loginIdentifier }} 
// // //                                     className={`forgot-password-link ${isForgotPasswordDisabled ? 'disabled' : ''}`}
// // //                                     onClick={(e) => { if(isForgotPasswordDisabled) e.preventDefault(); }}
// // //                                     title={isForgotPasswordDisabled ? "Please enter an email to reset password" : "Reset your password"}
// // //                                 >
// // //                                     Forgot Password?
// // //                                 </Link>
// // //                             </div>
// // //                             <div className="password-input-container">
// // //                                 <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
// // //                                 <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
// // //                                     {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // //                                 </button>
// // //                             </div>
// // //                         </div>
// // //                         <button type="submit" className="submit-button" disabled={isLoginLoading}>
// // //                           {isLoginLoading ? 'Sending OTP...' : 'Continue'}
// // //                         </button>
// // //                     </form>
// // //                 )}
// // //                 {activeTab === 'register' && (
// // //                     <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
// // //                         <div className="form-item">
// // //                             <label htmlFor="register-fullname" className="input-label">Full Name</label>
// // //                             <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} required/>
// // //                         </div>
// // //                         <div className="form-item">
// // //                             <label htmlFor="register-email" className="input-label">Email</label>
// // //                             <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} required/>
// // //                         </div>
// // //                         <div className="form-item password-wrapper">
// // //                             <label htmlFor="register-password" className="input-label">Create Password</label>
// // //                             <div className="password-input-container">
// // //                                 <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// // //                                 <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // //                                     {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // //                                 </button>
// // //                             </div>
// // //                         </div>
// // //                         <div className="form-item password-wrapper">
// // //                             <label htmlFor="register-confirm-password" className="input-label">Confirm Password</label>
// // //                             <div className="password-input-container">
// // //                                 <input id="register-confirm-password" type={showRegisterConfirmPassword ? 'text' : 'password'} value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} placeholder="Confirm your password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// // //                                 <button type="button" onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// // //                                     {showRegisterConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// // //                                 </button>
// // //                             </div>
// // //                         </div>
// // //                         <button type="submit" className="submit-button" disabled={isRegisterLoading}>
// // //                             {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
// // //                         </button>
// // //                     </form>
// // //                 )}
// // //                 <div className="tab-switch-prompt">
// // //                     <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
// // //                       <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
// // //                         {activeTab === 'login' ? 'Sign up' : 'Login'}
// // //                       </button>
// // //                     </p>
// // //                 </div>
// // //             </>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Login;



// // import React, { useState, useEffect, useRef } from 'react';
// // import { useNavigate, useLocation, Link } from 'react-router-dom';
// // import { 
// //     ClipboardDocumentListIcon, 
// //     CheckCircleIcon as SolidCheckCircleIcon,
// //     UsersIcon,
// //     ExclamationTriangleIcon,
// //     EyeIcon,
// //     EyeSlashIcon,
// //     KeyIcon
// // } from '@heroicons/react/24/solid';

// // import './Login.css';

// // // Define API endpoints and consistent keys
// // const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://swagger-dev.zasya.online/login';
// // const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/public/verify-otp';
// // const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://swagger-dev.zasya.online/register';
// // const AUTH_TOKEN_KEY = 'authToken';
// // const USER_DETAILS_KEY = 'loggedInUserDetails';

// // const Login = () => {
// //   const location = useLocation();
// //   const navigate = useNavigate();

// //   const [activeTab, setActiveTab] = useState(
// //     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
// //   );

// //   // States
// //   const [loginIdentifier, setLoginIdentifier] = useState('');
// //   const [loginPassword, setLoginPassword] = useState('');
// //   const [isLoginLoading, setIsLoginLoading] = useState(false);
// //   const [showLoginPassword, setShowLoginPassword] = useState(false);
  
// //   const [loginStep, setLoginStep] = useState('credentials');
// //   const [otp, setOtp] = useState(new Array(6).fill(""));
// //   const [isOtpVerifying, setIsOtpVerifying] = useState(false);
// //   const [userEmailForOtp, setUserEmailForOtp] = useState('');
// //   const otpInputRefs = useRef([]);

// //   const [registerFullName, setRegisterFullName] = useState('');
// //   const [registerEmail, setRegisterEmail] = useState('');
// //   const [registerPassword, setRegisterPassword] = useState('');
// //   const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
// //   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
// //   const [showRegisterPassword, setShowRegisterPassword] = useState(false);
// //   const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

// //   const [notification, setNotification] = useState({ message: '', type: '' });

// //   // This effect checks if we were redirected from another page with a notification
// //   useEffect(() => {
// //     if (location.state?.notification) {
// //       setNotification(location.state.notification);
// //       // Clear the state from history so the message doesn't reappear on refresh
// //       navigate(location.pathname, { replace: true, state: {} });
// //     }
// //   }, [location.state, navigate]);

// //   useEffect(() => {
// //     if (localStorage.getItem(AUTH_TOKEN_KEY)) navigate('/dashboard');
// //   }, [navigate]);

// //   useEffect(() => {
// //     const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
// //     if (newTab !== activeTab) {
// //       setActiveTab(newTab);
// //       if (!location.state?.notification) {
// //         setNotification({ message: '', type: '' });
// //       }
// //     }
// //   }, [location.pathname, activeTab, location.state]);

// //   const handleLoginSubmit = async (e) => {
// //     e.preventDefault();
// //     setNotification({ message: '', type: '' });
// //     if (!loginIdentifier || !loginPassword) {
// //         setNotification({ message: "Please enter both username/email and password.", type: 'error' });
// //         return;
// //     }
// //     setIsLoginLoading(true);

// //     try {
// //       const response = await fetch(LOGIN_API_ENDPOINT, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// //         body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
// //       });

// //       const data = await response.json();

// //       if (response.ok) {
// //         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
// //             setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
// //             setIsLoginLoading(false);
// //             return;
// //         }
// //         setUserEmailForOtp(loginIdentifier);
// //         setLoginStep('otp');
// //         setNotification({ 
// //             message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
// //             type: 'success' 
// //         });
// //         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
// //       } else {
// //         let errorMessage = "An unknown error occurred during login.";
// //         if (response.status === 401) {
// //             errorMessage = data?.message || "Invalid credentials. Please check your username and password.";
// //         } else {
// //             errorMessage = data?.message || `Login failed with status: ${response.status}`;
// //         }
// //         setNotification({ message: errorMessage, type: 'error' });
// //       }
// //     } catch (error) {
// //       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
// //     } finally {
// //       setIsLoginLoading(false);
// //     }
// //   };
  
// //   const handleOtpVerify = async (e) => {
// //     e.preventDefault();
// //     setIsOtpVerifying(true);
// //     setNotification({ message: '', type: '' });
// //     const enteredOtp = otp.join("");

// //     if (enteredOtp.length !== 6) {
// //         setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
// //         setIsOtpVerifying(false);
// //         return;
// //     }

// //     try {
// //         const url = new URL(VERIFY_OTP_API_ENDPOINT);
// //         url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
// //         const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
// //         const data = await response.json().catch(() => ({}));

// //         if (response.ok) {
// //             const token = data["token : "] || data["token :"] || data.token; 
// //             const user = data.user;

// //             if (!token || !user) {
// //                 setNotification({ message: "OTP verification failed: Server response is incomplete or has an unexpected format.", type: 'error'});
// //                 return;
// //             }

// //             setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
// //             localStorage.setItem(AUTH_TOKEN_KEY, token);
// //             localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
// //             window.loggedInUser = user;
// //             setTimeout(() => navigate('/dashboard'), 1500);
// //         } else {
// //             let errorMessage = "An unknown error occurred.";
// //             switch (response.status) {
// //                 case 400: errorMessage = data?.message || "Failed to verify OTP. Please try again."; break;
// //                 case 403: errorMessage = data?.message || "Invalid OTP. Please check the code and try again."; break;
// //                 case 500: errorMessage = data?.message || "An internal server error occurred. Please contact support."; break;
// //                 default: errorMessage = data?.message || `OTP verification failed with status: ${response.status}`;
// //             }
// //             setNotification({ message: errorMessage, type: 'error' });
// //             setOtp(new Array(6).fill(""));
// //             otpInputRefs.current[0]?.focus();
// //         }
// //     } catch (error) {
// //         setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
// //     } finally {
// //         setIsOtpVerifying(false);
// //     }
// //   };

// //   const handleRegisterSubmit = async (e) => {
// //     e.preventDefault();
// //     setNotification({ message: '', type: '' });

// //     if (!registerFullName || !registerEmail || !registerPassword || !registerConfirmPassword) {
// //       setNotification({ message: "Please fill in all fields to register.", type: 'error' }); return;
// //     }
// //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
// //       setNotification({ message: "Please enter a valid email address.", type: 'error' }); return;
// //     }
// //     if (registerPassword !== registerConfirmPassword) {
// //       setNotification({ message: "Passwords do not match. Please try again.", type: 'error' }); return;
// //     }
// //     setIsRegisterLoading(true);
// //     const payload = { name: registerFullName, email: registerEmail, password: registerPassword, active: true };
// //     try {
// //       const response = await fetch(REGISTER_API_ENDPOINT, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
// //         body: JSON.stringify(payload)
// //       });
// //       const data = await response.json();

// //       if (response.ok) {
// //         const { user, token } = data;

// //         if (!token || !user) {
// //             setNotification({ message: "Registration succeeded, but auto-login failed. Please log in manually.", type: 'error'});
// //             switchTab('login');
// //             return;
// //         }

// //         setNotification({ message: 'Registration successful! Logging you in...', type: 'success' });
// //         localStorage.setItem(AUTH_TOKEN_KEY, token);
// //         localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
// //         window.loggedInUser = user;
// //         setTimeout(() => navigate('/dashboard'), 1500);

// //       } else {
// //         const errorMessage = data?.message || "Registration failed. This email may already be in use.";
// //         setNotification({ message: errorMessage, type: 'error' });
// //       }
// //     } catch (error) {
// //       setNotification({ message: 'A network error occurred during registration.', type: 'error' });
// //     } finally {
// //       setIsRegisterLoading(false);
// //     }
// //   };

// //   const handleOtpChange = (element, index) => {
// //     if (isNaN(element.value)) return;
// //     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
// //     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
// //   };

// //   const handleOtpKeyDown = (e, index) => {
// //     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
// //   };

// //   const switchTab = (newTab) => {
// //     setActiveTab(newTab);
// //     setLoginStep('credentials');
// //     navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
// //   };
  
// //   const MessageDisplay = ({ message, type }) => {
// //     if (!message) return null;
// //     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
// //     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
// //     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';
// //     return (
// //         <div className={`message-box ${colors}`} role="alert">
// //             <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
// //             <div className="message-box-content"><p className="message-box-text">{message}</p></div>
// //         </div>
// //     );
// //   };
  
// //   const isForgotPasswordDisabled = !loginIdentifier.trim();

// //   return (
// //     <div className="auth-page-container">
// //       <div className="auth-left-section">
// //          <div className="auth-left-content">
// //           <div className="logo-container">
// //             <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
// //             <h1 className="logo-text">ZTool</h1>
// //           </div>
// //           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
// //           <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
// //           <div className="feature-boxes-container">
// //             <div className="feature-box">
// //               <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
// //               <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
// //             </div>
// //             <div className="feature-box">
// //               <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
// //               <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //       <div className="auth-right-section">
// //         <div className="auth-form-container">
// //           <div className="mobile-logo-container">
// //             <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
// //             <h1 className="mobile-logo-text">ZTool</h1>
// //           </div>
// //           <MessageDisplay message={notification.message} type={notification.type} />
// //           {activeTab === 'login' && loginStep === 'otp' ? (
// //             <div className="otp-container">
// //                 <div className="card-header">
// //                     <KeyIcon className="otp-heading-icon"/>
// //                     <h2 className="form-heading">Check Your Email</h2>
// //                     <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
// //                 </div>
// //                 <form onSubmit={handleOtpVerify} className="form-content" noValidate>
// //                     <div className="otp-input-group">
// //                         {otp.map((data, index) => (
// //                             <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
// //                         ))}
// //                     </div>
// //                     <button type="submit" className="submit-button" disabled={isOtpVerifying}>
// //                         {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
// //                     </button>
// //                 </form>
// //                 <div className="tab-switch-prompt">
// //                     <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
// //                          ← Go Back to Login
// //                     </button>
// //                 </div>
// //             </div>
// //           ) : (
// //             <>
// //                 <div className="card-header">
// //                     <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
// //                     <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
// //                 </div>
// //                 <div className="tabs-container">
// //                      <div className="tabs-list">
// //                       <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
// //                       <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
// //                     </div>
// //                 </div>
// //                 {activeTab === 'login' && (
// //                     <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
// //                         <div className="form-item">
// //                             <label htmlFor="login-identifier" className="input-label">Username or Email</label>
// //                             <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
// //                         </div>
// //                         <div className="form-item password-wrapper">
// //                             <div className="label-row">
// //                                 <label htmlFor="login-password" className="input-label">Password</label>
// //                                 <Link 
// //                                     to="/reset-password" 
// //                                     state={{ email: loginIdentifier }} 
// //                                     className={`forgot-password-link ${isForgotPasswordDisabled ? 'disabled' : ''}`}
// //                                     onClick={(e) => { if(isForgotPasswordDisabled) e.preventDefault(); }}
// //                                     title={isForgotPasswordDisabled ? "Please enter an email to reset password" : "Reset your password"}
// //                                 >
// //                                     Forgot Password?
// //                                 </Link>
// //                             </div>
// //                             <div className="password-input-container">
// //                                 <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
// //                                 <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
// //                                     {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// //                                 </button>
// //                             </div>
// //                         </div>
// //                         <button type="submit" className="submit-button" disabled={isLoginLoading}>
// //                           {isLoginLoading ? 'Sending OTP...' : 'Continue'}
// //                         </button>
// //                     </form>
// //                 )}
// //                 {activeTab === 'register' && (
// //                     <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
// //                         <div className="form-item">
// //                             <label htmlFor="register-fullname" className="input-label">Full Name</label>
// //                             <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} required/>
// //                         </div>
// //                         <div className="form-item">
// //                             <label htmlFor="register-email" className="input-label">Email</label>
// //                             <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} required/>
// //                         </div>
// //                         <div className="form-item password-wrapper">
// //                             <label htmlFor="register-password" className="input-label">Create Password</label>
// //                             <div className="password-input-container">
// //                                 <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// //                                 <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// //                                     {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// //                                 </button>
// //                             </div>
// //                         </div>
// //                         <div className="form-item password-wrapper">
// //                             <label htmlFor="register-confirm-password" className="input-label">Confirm Password</label>
// //                             <div className="password-input-container">
// //                                 <input id="register-confirm-password" type={showRegisterConfirmPassword ? 'text' : 'password'} value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} placeholder="Confirm your password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
// //                                 <button type="button" onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
// //                                     {showRegisterConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
// //                                 </button>
// //                             </div>
// //                         </div>
// //                         <button type="submit" className="submit-button" disabled={isRegisterLoading}>
// //                             {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
// //                         </button>
// //                     </form>
// //                 )}
// //                 <div className="tab-switch-prompt">
// //                     <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
// //                       <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
// //                         {activeTab === 'login' ? 'Sign up' : 'Login'}
// //                       </button>
// //                     </p>
// //                 </div>
// //             </>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;



// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate, useLocation, Link } from 'react-router-dom';
// import { 
//     ClipboardDocumentListIcon, 
//     CheckCircleIcon as SolidCheckCircleIcon,
//     UsersIcon,
//     ExclamationTriangleIcon,
//     EyeIcon,
//     EyeSlashIcon,
//     KeyIcon
// } from '@heroicons/react/24/solid';

// import './Login.css';

// // Define API endpoints and consistent keys
// const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://swagger-dev.zasya.online/login';
// const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/public/verify-otp';
// const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://swagger-dev.zasya.online/register';
// const AUTH_TOKEN_KEY = 'authToken';
// const USER_DETAILS_KEY = 'loggedInUserDetails';

// const Login = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [activeTab, setActiveTab] = useState(
//     location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
//   );

//   // States
//   const [loginIdentifier, setLoginIdentifier] = useState('');
//   const [loginPassword, setLoginPassword] = useState('');
//   const [isLoginLoading, setIsLoginLoading] = useState(false);
//   const [showLoginPassword, setShowLoginPassword] = useState(false);
  
//   const [loginStep, setLoginStep] = useState('credentials');
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [isOtpVerifying, setIsOtpVerifying] = useState(false);
//   const [userEmailForOtp, setUserEmailForOtp] = useState('');
//   const otpInputRefs = useRef([]);

//   const [registerFullName, setRegisterFullName] = useState('');
//   const [registerEmail, setRegisterEmail] = useState('');
//   const [registerPassword, setRegisterPassword] = useState('');
//   const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
//   const [isRegisterLoading, setIsRegisterLoading] = useState(false);
//   const [showRegisterPassword, setShowRegisterPassword] = useState(false);
//   const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

//   const [notification, setNotification] = useState({ message: '', type: '' });

//   // This effect checks if we were redirected from another page with a notification
//   useEffect(() => {
//     if (location.state?.notification) {
//       setNotification(location.state.notification);
//       // Clear the state from history so the message doesn't reappear on refresh
//       navigate(location.pathname, { replace: true, state: {} });
//     }
//   }, [location.state, navigate]);

//   useEffect(() => {
//     if (localStorage.getItem(AUTH_TOKEN_KEY)) navigate('/dashboard');
//   }, [navigate]);

//   useEffect(() => {
//     const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
//     if (newTab !== activeTab) {
//       setActiveTab(newTab);
//       if (!location.state?.notification) {
//         setNotification({ message: '', type: '' });
//       }
//     }
//   }, [location.pathname, activeTab, location.state]);

//   const handleLoginSubmit = async (e) => {
//     e.preventDefault();
//     setNotification({ message: '', type: '' });
//     if (!loginIdentifier || !loginPassword) {
//         setNotification({ message: "Please enter both username/email and password.", type: 'error' });
//         return;
//     }
//     setIsLoginLoading(true);

//     try {
//       const response = await fetch(LOGIN_API_ENDPOINT, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
//         body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
//             setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
//             setIsLoginLoading(false);
//             return;
//         }
//         setUserEmailForOtp(loginIdentifier);
//         setLoginStep('otp');
//         setNotification({ 
//             message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
//             type: 'success' 
//         });
//         setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
//       } else {
//         let errorMessage = "An unknown error occurred during login.";
//         if (response.status === 401) {
//             errorMessage = data?.message || "Invalid credentials. Please check your username and password.";
//         } else {
//             errorMessage = data?.message || `Login failed with status: ${response.status}`;
//         }
//         setNotification({ message: errorMessage, type: 'error' });
//       }
//     } catch (error) {
//       setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
//     } finally {
//       setIsLoginLoading(false);
//     }
//   };
  
//   const handleOtpVerify = async (e) => {
//     e.preventDefault();
//     setIsOtpVerifying(true);
//     setNotification({ message: '', type: '' });
//     const enteredOtp = otp.join("");

//     if (enteredOtp.length !== 6) {
//         setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
//         setIsOtpVerifying(false);
//         return;
//     }

//     try {
//         const url = new URL(VERIFY_OTP_API_ENDPOINT);
//         url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
//         const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
//         const data = await response.json().catch(() => ({}));

//         if (response.ok) {
//             const token = data["token : "] || data["token :"] || data.token; 
//             const user = data.user;

//             if (!token || !user) {
//                 setNotification({ message: "OTP verification failed: Server response is incomplete or has an unexpected format.", type: 'error'});
//                 return;
//             }

//             setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
//             localStorage.setItem(AUTH_TOKEN_KEY, token);
//             localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
//             window.loggedInUser = user;
//             setTimeout(() => navigate('/dashboard'), 1500);
//         } else {
//             let errorMessage = "An unknown error occurred.";
//             switch (response.status) {
//                 case 400: errorMessage = data?.message || "Failed to verify OTP. Please try again."; break;
//                 case 403: errorMessage = data?.message || "Invalid OTP. Please check the code and try again."; break;
//                 case 500: errorMessage = data?.message || "An internal server error occurred. Please contact support."; break;
//                 default: errorMessage = data?.message || `OTP verification failed with status: ${response.status}`;
//             }
//             setNotification({ message: errorMessage, type: 'error' });
//             setOtp(new Array(6).fill(""));
//             otpInputRefs.current[0]?.focus();
//         }
//     } catch (error) {
//         setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
//     } finally {
//         setIsOtpVerifying(false);
//     }
//   };

//   const handleRegisterSubmit = async (e) => {
//     e.preventDefault();
//     setNotification({ message: '', type: '' });

//     if (!registerFullName || !registerEmail || !registerPassword || !registerConfirmPassword) {
//       setNotification({ message: "Please fill in all fields to register.", type: 'error' }); return;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
//       setNotification({ message: "Please enter a valid email address.", type: 'error' }); return;
//     }
//     if (registerPassword !== registerConfirmPassword) {
//       setNotification({ message: "Passwords do not match. Please try again.", type: 'error' }); return;
//     }
//     setIsRegisterLoading(true);
//     const payload = { name: registerFullName, email: registerEmail, password: registerPassword, active: true };
//     try {
//       const response = await fetch(REGISTER_API_ENDPOINT, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
//         body: JSON.stringify(payload)
//       });
//       const data = await response.json();

//       if (response.ok) {
//         const { user, token } = data;

//         if (!token || !user) {
//             setNotification({ message: "Registration succeeded, but auto-login failed. Please log in manually.", type: 'error'});
//             switchTab('login');
//             return;
//         }

//         setNotification({ message: 'Registration successful! Logging you in...', type: 'success' });
//         localStorage.setItem(AUTH_TOKEN_KEY, token);
//         localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
//         window.loggedInUser = user;
//         setTimeout(() => navigate('/dashboard'), 1500);

//       } else {
//         const errorMessage = data?.message || "Registration failed. This email may already be in use.";
//         setNotification({ message: errorMessage, type: 'error' });
//       }
//     } catch (error) {
//       setNotification({ message: 'A network error occurred during registration.', type: 'error' });
//     } finally {
//       setIsRegisterLoading(false);
//     }
//   };

//   const handleOtpChange = (element, index) => {
//     if (isNaN(element.value)) return;
//     setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
//     if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
//   };

//   const handleOtpKeyDown = (e, index) => {
//     if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
//   };

//   const switchTab = (newTab) => {
//     setActiveTab(newTab);
//     setLoginStep('credentials');
//     navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
//   };
  
//   const MessageDisplay = ({ message, type }) => {
//     if (!message) return null;
//     const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
//     const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
//     const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';
//     return (
//         <div className={`message-box ${colors}`} role="alert">
//             <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
//             <div className="message-box-content"><p className="message-box-text">{message}</p></div>
//         </div>
//     );
//   };
  
//   const isForgotPasswordDisabled = !loginIdentifier.trim();

//   return (
//     <div className="auth-page-container">
//       <div className="auth-left-section">
//          <div className="auth-left-content">
//           <div className="logo-container">
//             <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
//             <h1 className="logo-text">ZTool</h1>
//           </div>
//           <h2 className="left-heading">Your Gateway to ZTool Services</h2>
//           <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
//           <div className="feature-boxes-container">
//             <div className="feature-box">
//               <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
//               <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
//             </div>
//             <div className="feature-box">
//               <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
//               <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="auth-right-section">
//         <div className="auth-form-container">
//           <div className="mobile-logo-container">
//             <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
//             <h1 className="mobile-logo-text">ZTool</h1>
//           </div>
//           <MessageDisplay message={notification.message} type={notification.type} />
//           {activeTab === 'login' && loginStep === 'otp' ? (
//             <div className="otp-container">
//                 <div className="card-header">
//                     <KeyIcon className="otp-heading-icon"/>
//                     <h2 className="form-heading">Check Your Email</h2>
//                     <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
//                 </div>
//                 <form onSubmit={handleOtpVerify} className="form-content" noValidate>
//                     <div className="otp-input-group">
//                         {otp.map((data, index) => (
//                             <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
//                         ))}
//                     </div>
//                     <button type="submit" className="submit-button" disabled={isOtpVerifying}>
//                         {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
//                     </button>
//                 </form>
//                 <div className="tab-switch-prompt">
//                     <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
//                          ← Go Back to Login
//                     </button>
//                 </div>
//             </div>
//           ) : (
//             <>
//                 <div className="card-header">
//                     <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
//                     <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
//                 </div>
//                 <div className="tabs-container">
//                      <div className="tabs-list">
//                       <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
//                       <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
//                     </div>
//                 </div>
//                 {activeTab === 'login' && (
//                     <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
//                         <div className="form-item">
//                             <label htmlFor="login-identifier" className="input-label">Username or Email</label>
//                             <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
//                         </div>
//                         <div className="form-item password-wrapper">
//                             <div className="label-row">
//                                 <label htmlFor="login-password" className="input-label">Password</label>
//                                 <Link 
//                                     to="/reset-password" 
//                                     state={{ email: loginIdentifier }} 
//                                     className={`forgot-password-link ${isForgotPasswordDisabled ? 'disabled' : ''}`}
//                                     onClick={(e) => { if(isForgotPasswordDisabled) e.preventDefault(); }}
//                                     title={isForgotPasswordDisabled ? "Please enter an email to reset password" : "Reset your password"}
//                                 >
//                                     Forgot Password?
//                                 </Link>
//                             </div>
//                             <div className="password-input-container">
//                                 <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
//                                 <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
//                                     {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
//                                 </button>
//                             </div>
//                         </div>
//                         <button type="submit" className="submit-button" disabled={isLoginLoading}>
//                           {isLoginLoading ? 'Sending OTP...' : 'Continue'}
//                         </button>
//                     </form>
//                 )}
//                 {activeTab === 'register' && (
//                     <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
//                         <div className="form-item">
//                             <label htmlFor="register-fullname" className="input-label">Full Name</label>
//                             <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} required/>
//                         </div>
//                         <div className="form-item">
//                             <label htmlFor="register-email" className="input-label">Email</label>
//                             <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} required/>
//                         </div>
//                         <div className="form-item password-wrapper">
//                             <label htmlFor="register-password" className="input-label">Create Password</label>
//                             <div className="password-input-container">
//                                 <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
//                                 <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
//                                     {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
//                                 </button>
//                             </div>
//                         </div>
//                         <div className="form-item password-wrapper">
//                             <label htmlFor="register-confirm-password" className="input-label">Confirm Password</label>
//                             <div className="password-input-container">
//                                 <input id="register-confirm-password" type={showRegisterConfirmPassword ? 'text' : 'password'} value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} placeholder="Confirm your password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
//                                 <button type="button" onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
//                                     {showRegisterConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
//                                 </button>
//                             </div>
//                         </div>
//                         <button type="submit" className="submit-button" disabled={isRegisterLoading}>
//                             {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
//                         </button>
//                     </form>
//                 )}
//                 <div className="tab-switch-prompt">
//                     <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
//                       <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
//                         {activeTab === 'login' ? 'Sign up' : 'Login'}
//                       </button>
//                     </p>
//                 </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;




import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
    ClipboardDocumentListIcon, 
    CheckCircleIcon as SolidCheckCircleIcon,
    UsersIcon,
    ExclamationTriangleIcon,
    EyeIcon,
    EyeSlashIcon,
    KeyIcon
} from '@heroicons/react/24/solid';

import './Login.css';

// Define API endpoints and consistent keys
const LOGIN_API_ENDPOINT = process.env.REACT_APP_LOGIN_API_ENDPOINT || 'https://swagger-dev.zasya.online/login';
const VERIFY_OTP_API_ENDPOINT = process.env.REACT_APP_VERIFY_OTP_API_ENDPOINT || 'https://swagger-dev.zasya.online/public/verify-otp';
const REGISTER_API_ENDPOINT = process.env.REACT_APP_REGISTER_API_ENDPOINT || 'https://swagger-dev.zasya.online/register';
const AUTH_TOKEN_KEY = 'authToken';
const USER_DETAILS_KEY = 'loggedInUserDetails';

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(
    location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login'
  );

  // States
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  const [loginStep, setLoginStep] = useState('credentials');
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [isOtpVerifying, setIsOtpVerifying] = useState(false);
  const [userEmailForOtp, setUserEmailForOtp] = useState('');
  const otpInputRefs = useRef([]);

  const [registerFullName, setRegisterFullName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

  const [notification, setNotification] = useState({ message: '', type: '' });

  // This effect checks if we were redirected from another page with a notification
  useEffect(() => {
    if (location.state?.notification) {
      setNotification(location.state.notification);
      // Clear the state from history so the message doesn't reappear on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  useEffect(() => {
    if (localStorage.getItem(AUTH_TOKEN_KEY)) navigate('/dashboard');
  }, [navigate]);

  useEffect(() => {
    const newTab = location.pathname.toLowerCase().includes('/signup') ? 'register' : 'login';
    if (newTab !== activeTab) {
      setActiveTab(newTab);
      if (!location.state?.notification) {
        setNotification({ message: '', type: '' });
      }
    }
  }, [location.pathname, activeTab, location.state]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setNotification({ message: '', type: '' });
    if (!loginIdentifier || !loginPassword) {
        setNotification({ message: "Please enter both username/email and password.", type: 'error' });
        return;
    }
    setIsLoginLoading(true);

    try {
      const response = await fetch(LOGIN_API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
        body: JSON.stringify({ username: loginIdentifier, password: loginPassword }),
      });
      
      if (response.ok) {
        const data = await response.json();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginIdentifier)) {
            setNotification({ message: "To receive an OTP, you must log in with your email address.", type: 'error' });
            setIsLoginLoading(false);
            return;
        }
        setUserEmailForOtp(loginIdentifier);
        setLoginStep('otp');
        setNotification({ 
            message: data.message || `An OTP has been sent to ${loginIdentifier}`, 
            type: 'success' 
        });
        setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
      } else {
        let errorMessage = "An unknown error occurred during login.";
        if (response.status === 401) {
            try {
                const errorData = await response.json();
                errorMessage = errorData.message || "Invalid username or password. Please try again.";
            } catch (jsonError) {
                errorMessage = "Invalid username or password. Please try again.";
            }
        } else {
            errorMessage = `Login failed. The server responded with status ${response.status}.`;
        }
        setNotification({ message: errorMessage, type: 'error' });
      }
    } catch (error) {
      setNotification({ message: 'A network error occurred. Please check your connection.', type: 'error' });
    } finally {
      setIsLoginLoading(false);
    }
  };
  
  const handleOtpVerify = async (e) => {
    e.preventDefault();
    setIsOtpVerifying(true);
    setNotification({ message: '', type: '' });
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
        setNotification({ message: "Please enter the complete 6-digit OTP.", type: 'error' });
        setIsOtpVerifying(false);
        return;
    }

    try {
        const url = new URL(VERIFY_OTP_API_ENDPOINT);
        url.search = new URLSearchParams({ email: userEmailForOtp, otp: enteredOtp }).toString();
        const response = await fetch(url, { method: 'POST', headers: {'accept': 'application/json'} });
        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            const token = data["token : "] || data["token :"] || data.token; 
            const user = data.user;

            if (!token || !user) {
                setNotification({ message: "OTP verification failed: Server response is incomplete or has an unexpected format.", type: 'error'});
                return;
            }

            setNotification({ message: 'Verification successful! Logging you in...', type: 'success' });
            localStorage.setItem(AUTH_TOKEN_KEY, token);
            localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
            window.loggedInUser = user;
            setTimeout(() => navigate('/dashboard'), 1500);
        } else {
            let errorMessage = "An unknown error occurred.";
            switch (response.status) {
                case 400: errorMessage = data?.message || "Failed to verify OTP. Please try again."; break;
                case 403: errorMessage = data?.message || "Invalid OTP. Please check the code and try again."; break;
                case 500: errorMessage = data?.message || "An internal server error occurred. Please contact support."; break;
                default: errorMessage = data?.message || `OTP verification failed with status: ${response.status}`;
            }
            setNotification({ message: errorMessage, type: 'error' });
            setOtp(new Array(6).fill(""));
            otpInputRefs.current[0]?.focus();
        }
    } catch (error) {
        setNotification({ message: 'A network error occurred during OTP verification.', type: 'error' });
    } finally {
        setIsOtpVerifying(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setNotification({ message: '', type: '' });

    if (!registerFullName || !registerEmail || !registerPassword || !registerConfirmPassword) {
      setNotification({ message: "Please fill in all fields to register.", type: 'error' }); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerEmail)) {
      setNotification({ message: "Please enter a valid email address.", type: 'error' }); return;
    }
    if (registerPassword !== registerConfirmPassword) {
      setNotification({ message: "Passwords do not match. Please try again.", type: 'error' }); return;
    }
    setIsRegisterLoading(true);
    const payload = { name: registerFullName, email: registerEmail, password: registerPassword, active: true };
    try {
      const response = await fetch(REGISTER_API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (response.ok) {
        // --- Success Path ---
        const data = await response.json();
        const { user, token } = data;

        if (!token || !user) {
            setNotification({ message: "Registration succeeded, but auto-login failed. Please log in manually.", type: 'error'});
            switchTab('login');
            return;
        }

        setNotification({ message: 'Registration successful! Logging you in...', type: 'success' });
        localStorage.setItem(AUTH_TOKEN_KEY, token);
        localStorage.setItem(USER_DETAILS_KEY, JSON.stringify(user));
        window.loggedInUser = user;
        setTimeout(() => navigate('/dashboard'), 1500);

      } else {
        // --- UPDATED ERROR HANDLING LOGIC ---
        let errorMessage = "An unknown error occurred during registration.";
        try {
            const errorData = await response.json();
            if (response.status === 400) {
                // Specific message for "User already exists"
                errorMessage = errorData.message || "This email is already registered. Please try logging in.";
            } else if (response.status === 401) {
                // Specific message for auto-login failure
                errorMessage = errorData.message || "Registration was successful, but auto-login failed. Please log in.";
            } else {
                errorMessage = errorData.message || `Registration failed with status: ${response.status}`;
            }
        } catch(jsonError) {
             // Fallback if the error response isn't valid JSON
             if (response.status === 400) {
                errorMessage = "This email is already registered. Please try logging in.";
             } else {
                errorMessage = `Registration failed with status: ${response.status}`;
             }
        }
        setNotification({ message: errorMessage, type: 'error' });
      }
    } catch (error) {
      setNotification({ message: 'A network error occurred during registration.', type: 'error' });
    } finally {
      setIsRegisterLoading(false);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) otpInputRefs.current[index - 1]?.focus();
  };

  const switchTab = (newTab) => {
    setActiveTab(newTab);
    setLoginStep('credentials');
    navigate(newTab === 'register' ? '/signup' : '/login', { replace: true });
  };
  
  const MessageDisplay = ({ message, type }) => {
    if (!message) return null;
    const Icon = type === 'success' ? SolidCheckCircleIcon : ExclamationTriangleIcon;
    const colors = type === 'success' ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700';
    const iconColor = type === 'success' ? 'text-green-500' : 'text-red-500';
    return (
        <div className={`message-box ${colors}`} role="alert">
            <div className="message-box-icon-wrapper"><Icon className={`message-box-icon ${iconColor}`} /></div>
            <div className="message-box-content"><p className="message-box-text">{message}</p></div>
        </div>
    );
  };
  
  const isForgotPasswordDisabled = !loginIdentifier.trim();

  return (
    <div className="auth-page-container">
      <div className="auth-left-section">
         <div className="auth-left-content">
          <div className="logo-container">
            <div className="logo-icon-wrapper"><ClipboardDocumentListIcon className="logo-icon" /></div>
            <h1 className="logo-text">ZTool</h1>
          </div>
          <h2 className="left-heading">Your Gateway to ZTool Services</h2>
          <p className="left-description">Securely log in or create an account to access our integrated suite of ZTool applications and platforms. One account, many possibilities.</p>
          <div className="feature-boxes-container">
            <div className="feature-box">
              <div className="feature-box-header"><SolidCheckCircleIcon className="feature-icon" /><h3 className="feature-title">Unified Access</h3></div>
              <p className="feature-description">Access all your ZTool services with a single set of credentials. Streamlined, simple, and secure.</p>
            </div>
            <div className="feature-box">
              <div className="feature-box-header"><UsersIcon className="feature-icon" /><h3 className="feature-title">Centralized Hub</h3></div>
              <p className="feature-description">This is your central point for managing your account and accessing various tools designed to empower your workflow.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="auth-right-section">
        <div className="auth-form-container">
          <div className="mobile-logo-container">
            <div className="mobile-logo-icon-wrapper"><ClipboardDocumentListIcon className="mobile-logo-icon" /></div>
            <h1 className="mobile-logo-text">ZTool</h1>
          </div>
          <MessageDisplay message={notification.message} type={notification.type} />
          {activeTab === 'login' && loginStep === 'otp' ? (
            <div className="otp-container">
                <div className="card-header">
                    <KeyIcon className="otp-heading-icon"/>
                    <h2 className="form-heading">Check Your Email</h2>
                    <p className="form-subheading">We've sent a 6-digit code to <strong className="user-email-emphasis">{userEmailForOtp}</strong>. Please enter it below.</p>
                </div>
                <form onSubmit={handleOtpVerify} className="form-content" noValidate>
                    <div className="otp-input-group">
                        {otp.map((data, index) => (
                            <input key={index} type="text" className="otp-input" maxLength="1" value={data} onChange={e => handleOtpChange(e.target, index)} onKeyDown={e => handleOtpKeyDown(e, index)} onFocus={e => e.target.select()} ref={el => otpInputRefs.current[index] = el} disabled={isOtpVerifying} autoComplete="one-time-code" />
                        ))}
                    </div>
                    <button type="submit" className="submit-button" disabled={isOtpVerifying}>
                        {isOtpVerifying ? 'Verifying...' : 'Verify & Sign In'}
                    </button>
                </form>
                <div className="tab-switch-prompt">
                    <button className="tab-switch-link" onClick={() => { setLoginStep('credentials'); setNotification({message:'', type:''}) }} disabled={isOtpVerifying}>
                         ← Go Back to Login
                    </button>
                </div>
            </div>
          ) : (
            <>
                <div className="card-header">
                    <h2 className="form-heading">{activeTab === 'login' ? 'Sign In to ZTool' : 'Create an Account'}</h2>
                    <p className="form-subheading">{activeTab === 'login' ? 'Enter your credentials to continue' : 'Enter your information to get started'}</p>
                </div>
                <div className="tabs-container">
                     <div className="tabs-list">
                      <button className={`tab-trigger ${activeTab === 'login' ? 'active-tab' : ''}`} onClick={() => switchTab('login')} disabled={isLoginLoading || isRegisterLoading}>Login</button>
                      <button className={`tab-trigger ${activeTab === 'register' ? 'active-tab' : ''}`} onClick={() => switchTab('register')} disabled={isLoginLoading || isRegisterLoading}>Register</button>
                    </div>
                </div>
                {activeTab === 'login' && (
                    <form onSubmit={handleLoginSubmit} className="form-content" noValidate>
                        <div className="form-item">
                            <label htmlFor="login-identifier" className="input-label">Username or Email</label>
                            <input id="login-identifier" type="text" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} placeholder="e.g., your.email@example.com" className="form-input" autoComplete="username" disabled={isLoginLoading}/>
                        </div>
                        <div className="form-item password-wrapper">
                            <div className="label-row">
                                <label htmlFor="login-password" className="input-label">Password</label>
                                <Link 
                                    to="/reset-password" 
                                    state={{ email: loginIdentifier }} 
                                    className={`forgot-password-link ${isForgotPasswordDisabled ? 'disabled' : ''}`}
                                    onClick={(e) => { if(isForgotPasswordDisabled) e.preventDefault(); }}
                                    title={isForgotPasswordDisabled ? "Please enter an email to reset password" : "Reset your password"}
                                >
                                    Forgot Password?
                                </Link>
                            </div>
                            <div className="password-input-container">
                                <input id="login-password" type={showLoginPassword ? 'text' : 'password'} value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Your secure password" className="form-input" autoComplete="current-password" disabled={isLoginLoading}/>
                                <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="password-toggle-btn" disabled={isLoginLoading}>
                                    {showLoginPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" className="submit-button" disabled={isLoginLoading}>
                          {isLoginLoading ? 'Sending OTP...' : 'Continue'}
                        </button>
                    </form>
                )}
                {activeTab === 'register' && (
                    <form onSubmit={handleRegisterSubmit} className="form-content" noValidate>
                        <div className="form-item">
                            <label htmlFor="register-fullname" className="input-label">Full Name</label>
                            <input id="register-fullname" type="text" value={registerFullName} onChange={(e) => setRegisterFullName(e.target.value)} placeholder="Enter your full name" className="form-input" autoComplete="name" disabled={isRegisterLoading} required/>
                        </div>
                        <div className="form-item">
                            <label htmlFor="register-email" className="input-label">Email</label>
                            <input id="register-email" type="email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} placeholder="Enter your email" className="form-input" autoComplete="email" disabled={isRegisterLoading} required/>
                        </div>
                        <div className="form-item password-wrapper">
                            <label htmlFor="register-password" className="input-label">Create Password</label>
                            <div className="password-input-container">
                                <input id="register-password" type={showRegisterPassword ? 'text' : 'password'} value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} placeholder="Choose a secure password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
                                <button type="button" onClick={() => setShowRegisterPassword(!showRegisterPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
                                    {showRegisterPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
                                </button>
                            </div>
                        </div>
                        <div className="form-item password-wrapper">
                            <label htmlFor="register-confirm-password" className="input-label">Confirm Password</label>
                            <div className="password-input-container">
                                <input id="register-confirm-password" type={showRegisterConfirmPassword ? 'text' : 'password'} value={registerConfirmPassword} onChange={(e) => setRegisterConfirmPassword(e.target.value)} placeholder="Confirm your password" className="form-input" autoComplete="new-password" disabled={isRegisterLoading} required/>
                                <button type="button" onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)} className="password-toggle-btn" disabled={isRegisterLoading}>
                                    {showRegisterConfirmPassword ? <EyeSlashIcon className="password-toggle-icon" /> : <EyeIcon className="password-toggle-icon" />}
                                </button>
                            </div>
                        </div>
                        <button type="submit" className="submit-button" disabled={isRegisterLoading}>
                            {isRegisterLoading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>
                )}
                <div className="tab-switch-prompt">
                    <p>{activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
                      <button className="tab-switch-link" onClick={() => switchTab(activeTab === 'login' ? 'register' : 'login')} disabled={isLoginLoading || isRegisterLoading}>
                        {activeTab === 'login' ? 'Sign up' : 'Login'}
                      </button>
                    </p>
                </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;