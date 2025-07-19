// // import React, { useEffect, useState } from 'react';
// // import { useNavigate, Link } from 'react-router-dom';
// // import {
// //     CubeIcon, TicketIcon, ChartBarIcon, ArrowPathIcon,
// //     ExclamationTriangleIcon, BuildingStorefrontIcon, Cog6ToothIcon
// // } from '@heroicons/react/24/outline';
// // import './Dashboard.css';

// // // Define ZTool's localStorage keys
// // const AUTH_TOKEN_KEY = 'authToken';
// // const USER_DETAILS_KEY = 'loggedInUserDetails';

// // // --- NEW: Token Expiration Helper Function ---
// // /**
// //  * Decodes a JWT and checks if its 'exp' (expiration) claim is in the past.
// //  * @param {string | null} token The JWT token string.
// //  * @returns {boolean} True if the token is missing, malformed, or expired.
// //  */
// // const isTokenExpired = (token) => {
// //     if (!token) {
// //         return true; // No token is treated as an expired session.
// //     }
// //     try {
// //         // JWTs are in three parts: header.payload.signature
// //         const payloadBase64 = token.split('.')[1];
// //         if (!payloadBase64) {
// //             return true; // Invalid token format.
// //         }
// //         // Decode the base64 payload
// //         const decodedPayload = JSON.parse(atob(payloadBase64));
// //         // 'exp' is the expiration time in seconds since the epoch.
// //         const expirationTimeInMs = decodedPayload.exp * 1000;
// //         // Check if the current time is past the expiration time.
// //         return Date.now() >= expirationTimeInMs;
// //     } catch (error) {
// //         console.error("Error decoding or checking token expiration:", error);
// //         return true; // Treat any error as a reason to consider the token invalid.
// //     }
// // };


// // // Define all available applications
// // const ALL_AVAILABLE_APPS = [
// //     // { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'http://localhost:3001', externalPath: '/' },
// //     { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'https://ztask-dev.zasya.online', externalPath: '/' },
// //     { name: 'Order Processing', apiKey: 'ZORDER', description: 'Manage, track, and fulfill customer orders efficiently.', icon: <CubeIcon className="w-8 h-8" />, isExternal: false, route: '/zorder' },    
// //     { name: 'IT Ticket System', apiKey: 'IT_TICKET_SYSTEM', description: 'Track purchase orders and vendor details.', icon: <ChartBarIcon className="w-8 h-8" />, isExternal: false, route: '/it-ticket-system' },
// //     { name: 'ZAnalytics', apiKey: 'ZANALYTICS', description: 'Visualize your business data and insights.', icon: <BuildingStorefrontIcon className="w-8 h-8" />, isExternal: false, route: '/zanalytics' },
// // ];
 
// // // --- Skeleton Loader Component ---
// // const DashboardSkeleton = () => (
// //     <main className="dashboard-main-area">
// //         <header className="page-header skeleton-header">
// //             <div className="skeleton-line title-skeleton"></div>
// //             <div className="skeleton-line subtitle-skeleton"></div>
// //         </header>
// //         <div className="applications-grid">
// //             {Array.from({ length: 4 }).map((_, index) => (
// //                 <div key={index} className="app-card skeleton-card">
// //                     <div className="skeleton-block icon-skeleton"></div>
// //                     <div className="app-card-content">
// //                         <div className="skeleton-line heading-skeleton"></div>
// //                         <div className="skeleton-line"></div>
// //                         <div className="skeleton-line short-skeleton"></div>
// //                     </div>
// //                     <div className="app-card-footer">
// //                         <div className="skeleton-line link-skeleton"></div>
// //                     </div>
// //                 </div>
// //             ))}
// //         </div>
// //     </main>
// // );

// // const Dashboard = () => {
// //     const navigate = useNavigate();
// //     const [currentUser, setCurrentUser] = useState(null);
// //     const [userApps, setUserApps] = useState([]);
// //     const [isLoading, setIsLoading] = useState(true);
// //     const [isSuperAdmin, setIsSuperAdmin] = useState(false);

// //     useEffect(() => {
// //         setIsLoading(true);

// //         const token = localStorage.getItem(AUTH_TOKEN_KEY);

// //         // --- UPDATED: Validate token before proceeding ---
// //         if (isTokenExpired(token)) {
// //             // Display the requested alert message
// //             alert("Session is expired. Please log in again.");
            
// //             // Clean up the expired session from storage and global state
// //             window.loggedInUser = null;
// //             localStorage.removeItem(AUTH_TOKEN_KEY);
// //             localStorage.removeItem(USER_DETAILS_KEY);

// //             // Redirect to the login page
// //             navigate('/login');
// //             return; // Stop the effect from running further
// //         }

// //         // If token is valid, proceed with loading user details
// //         const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
// //         let parsedUserDetails = null;

// //         if (storedUserDetailsString) {
// //             try {
// //                 parsedUserDetails = JSON.parse(storedUserDetailsString);
// //             } catch (e) {
// //                 console.error("Dashboard: Error parsing user details:", e);
// //                 localStorage.clear();
// //                 window.loggedInUser = null;
// //                 navigate('/login');
// //                 return;
// //             }
// //         }

// //         setCurrentUser(parsedUserDetails);
// //         window.loggedInUser = parsedUserDetails;

// //         if (parsedUserDetails.role?.name?.toUpperCase() === 'SUPER_ADMIN') {
// //             setIsSuperAdmin(true);
// //         }

// //         const permittedAppKeys = (parsedUserDetails.apps || [])
// //             .map(app => app?.appName?.toUpperCase())
// //             .filter(Boolean);

// //         const permittedApps = ALL_AVAILABLE_APPS.filter(systemApp =>
// //             permittedAppKeys.includes(systemApp.apiKey.toUpperCase())
// //         );

// //         setUserApps(permittedApps);
        
// //         setTimeout(() => {
// //             setIsLoading(false);
// //         }, 500);

// //     }, [navigate]);

// //     const handleLogout = () => {
// //         window.loggedInUser = null;
// //         localStorage.removeItem(AUTH_TOKEN_KEY);
// //         localStorage.removeItem(USER_DETAILS_KEY);
// //         navigate('/login');
// //     };

// //     const handleAppAccess = (app) => {
// //         // First, re-check token expiration before accessing an external app
// //         if (isTokenExpired(localStorage.getItem(AUTH_TOKEN_KEY))) {
// //              alert("Session is expired. Please log in again.");
// //              handleLogout();
// //              return;
// //         }

// //         if (app.isExternal) {
// //             const token = localStorage.getItem(AUTH_TOKEN_KEY);
// //             const userDetailsString = localStorage.getItem(USER_DETAILS_KEY);

// //             if (token && userDetailsString) {
// //                 try {
// //                     const userDetailsForExternal = JSON.parse(userDetailsString);
// //                     const safeUserDetails = {
// //                         id: userDetailsForExternal.id, name: userDetailsForExternal.name, email: userDetailsForExternal.email,
// //                         active: userDetailsForExternal.active, apps: userDetailsForExternal.apps, role: userDetailsForExternal.role,
// //                     };
// //                     const encodedUserDetails = encodeURIComponent(JSON.stringify(safeUserDetails));
// //                     let targetUrl = `${app.baseUrl}${app.externalPath || ''}?token=${encodeURIComponent(token)}&userDetails=${encodedUserDetails}`;
                    
// //                     window.open(targetUrl, '_blank', 'noopener,noreferrer');
// //                 } catch (e) {
// //                     alert("There was an issue preparing your information for the external application.");
// //                 }
// //             } else {
// //                 handleLogout();
// //             }
// //         } else if (app.route) {
// //             navigate(app.route);
// //         }
// //     };

// //     return (
// //         <div className="dashboard-page-container">
// //             <nav className="dashboard-navbar">
// //                 <Link to="/dashboard" className="navbar-logo">ZTool</Link>
// //                 <div className="navbar-user-section">
// //                     {isSuperAdmin && (
// //                         <Link to="/assign-apps" className="admin-action-link" title="Manage User Applications">
// //                             <Cog6ToothIcon className="w-5 h-5" />
// //                             <span>Assign Apps</span>
// //                         </Link>
// //                     )}
// //                     {currentUser && (
// //                          <span className="user-greeting">
// //                             <div className="user-avatar">{currentUser.name?.[0]?.toUpperCase() || 'U'}</div>
// //                             <div className="user-info-text">
// //                                 Hello, <strong>{currentUser.name || 'User'}</strong>
// //                                 {currentUser.role && <span className="user-role-display">({currentUser.role.name || 'Role N/A'})</span>}
// //                             </div>
// //                         </span>
// //                     )}
// //                     <button onClick={handleLogout} className="logout-action-button">Logout</button>
// //                 </div>
// //             </nav>

// //             {isLoading ? (
// //                 <DashboardSkeleton />
// //             ) : (
// //                 <main className="dashboard-main-area">
// //                     <header className="page-header">
// //                         <h1 className="page-title">Your ZTool Applications</h1>
// //                         <p className="page-subtitle">Access your tools to streamline tasks, tickets, and orders efficiently.</p>
// //                     </header>

// //                     {userApps.length > 0 ? (
// //                         <div className="applications-grid">
// //                             {userApps.map((app) => (
// //                                 <div key={app.apiKey} className="app-card" onClick={() => handleAppAccess(app)} role="button" tabIndex={0} onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleAppAccess(app); }}>
// //                                     <div className="app-card-icon-wrapper">{app.icon}</div>
// //                                     <div className="app-card-content">
// //                                         <h2 className="app-card-title">{app.name}</h2>
// //                                         <p className="app-card-description">{app.description}</p>
// //                                     </div>
// //                                     <div className="app-card-footer">
// //                                         <span className="app-access-text">Open {app.name} →</span>
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                     ) : (
// //                         <div className="no-apps-container">
// //                             <ExclamationTriangleIcon className="no-apps-icon" />
// //                             <h2 className="no-apps-title">No Applications Assigned</h2>
// //                             <p className="no-apps-message">You currently do not have access to any applications. If you believe this is an error, please contact your administrator.</p>
// //                         </div>
// //                     )}
// //                 </main>
// //             )}

// //             <footer className="dashboard-page-footer">
// //                 © {new Date().getFullYear()} ZTool Inc. All rights reserved.
// //             </footer>
// //         </div>
// //     );
// // };

// // export default Dashboard;



// // // import React, { useEffect, useState } from 'react';
// // // import { useNavigate, Link } from 'react-router-dom';
// // // import {
// // //     CubeIcon, TicketIcon, ChartBarIcon, ArrowPathIcon,
// // //     ExclamationTriangleIcon, BuildingStorefrontIcon, Cog6ToothIcon
// // // } from '@heroicons/react/24/outline';
// // // import './Dashboard.css';

// // // // Define ZTool's localStorage keys
// // // const AUTH_TOKEN_KEY = 'authToken';
// // // const USER_DETAILS_KEY = 'loggedInUserDetails';

// // // // --- Token Expiration Helper Function ---
// // // /**
// // //  * Decodes a JWT and checks if its 'exp' (expiration) claim is in the past.
// // //  * @param {string | null} token The JWT token string.
// // //  * @returns {boolean} True if the token is missing, malformed, or expired.
// // //  */
// // // const isTokenExpired = (token) => {
// // //     if (!token) {
// // //         return true;
// // //     }
// // //     try {
// // //         const payloadBase64 = token.split('.')[1];
// // //         if (!payloadBase64) {
// // //             return true;
// // //         }
// // //         const decodedPayload = JSON.parse(atob(payloadBase64));
// // //         const expirationTimeInMs = decodedPayload.exp * 1000;
// // //         return Date.now() >= expirationTimeInMs;
// // //     } catch (error) {
// // //         console.error("Error decoding or checking token expiration:", error);
// // //         return true;
// // //     }
// // // };

// // // // Define all available applications
// // // const ALL_AVAILABLE_APPS = [
// // //     // { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'http://localhost:3001', externalPath: '/' },
// // //     { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'https://ztask-dev.zasya.online', externalPath: '/' },
// // //     { name: 'Order Processing', apiKey: 'ZORDER', description: 'Manage, track, and fulfill customer orders efficiently.', icon: <CubeIcon className="w-8 h-8" />, isExternal: false, route: '/zorder' },    
// // //     { name: 'IT Ticket System', apiKey: 'IT_TICKET_SYSTEM', description: 'Track purchase orders and vendor details.', icon: <ChartBarIcon className="w-8 h-8" />, isExternal: false, route: '/it-ticket-system' },
// // //     { name: 'ZAnalytics', apiKey: 'ZANALYTICS', description: 'Visualize your business data and insights.', icon: <BuildingStorefrontIcon className="w-8 h-8" />, isExternal: false, route: '/zanalytics' },
// // // ];
 
// // // // --- Skeleton Loader Component ---
// // // const DashboardSkeleton = () => (
// // //     <main className="dashboard-main-area">
// // //         <header className="page-header skeleton-header">
// // //             <div className="skeleton-line title-skeleton"></div>
// // //             <div className="skeleton-line subtitle-skeleton"></div>
// // //         </header>
// // //         <div className="applications-grid">
// // //             {Array.from({ length: 4 }).map((_, index) => (
// // //                 <div key={index} className="app-card skeleton-card">
// // //                     <div className="skeleton-block icon-skeleton"></div>
// // //                     <div className="app-card-content">
// // //                         <div className="skeleton-line heading-skeleton"></div>
// // //                         <div className="skeleton-line"></div>
// // //                         <div className="skeleton-line short-skeleton"></div>
// // //                     </div>
// // //                     <div className="app-card-footer">
// // //                         <div className="skeleton-line link-skeleton"></div>
// // //                     </div>
// // //                 </div>
// // //             ))}
// // //         </div>
// // //     </main>
// // // );

// // // const Dashboard = () => {
// // //     const navigate = useNavigate();
// // //     const [currentUser, setCurrentUser] = useState(null);
// // //     const [userApps, setUserApps] = useState([]);
// // //     const [isLoading, setIsLoading] = useState(true);
// // //     const [isSuperAdmin, setIsSuperAdmin] = useState(false);

// // //     useEffect(() => {
// // //         setIsLoading(true);

// // //         const token = localStorage.getItem(AUTH_TOKEN_KEY);

// // //         // --- UPDATED: Validate token and redirect to external URL if expired ---
// // //         if (isTokenExpired(token)) {
// // //             // Optional: Alert the user about the session expiration and redirection.
// // //             // For a fully silent redirect, you can remove this alert.
// // //             alert("Your session has expired. You will now be redirected.");
            
// // //             // Clean up the expired session from storage
// // //             window.loggedInUser = null;
// // //             localStorage.removeItem(AUTH_TOKEN_KEY);
// // //             localStorage.removeItem(USER_DETAILS_KEY);

// // //             // --- CHANGE: Redirect to the external URL ---
// // //             window.location.href = 'https://ztools-dev.zasya.online';
            
// // //             return; // Stop the effect from running further
// // //         }

// // //         // If token is valid, proceed with loading user details
// // //         const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
// // //         let parsedUserDetails = null;

// // //         if (storedUserDetailsString) {
// // //             try {
// // //                 parsedUserDetails = JSON.parse(storedUserDetailsString);
// // //             } catch (e) {
// // //                 console.error("Dashboard: Error parsing user details:", e);
// // //                 // If details are corrupted, treat as a logout scenario
// // //                 handleLogout();
// // //                 return;
// // //             }
// // //         }

// // //         setCurrentUser(parsedUserDetails);
// // //         window.loggedInUser = parsedUserDetails;

// // //         if (parsedUserDetails.role?.name?.toUpperCase() === 'SUPER_ADMIN') {
// // //             setIsSuperAdmin(true);
// // //         }

// // //         const permittedAppKeys = (parsedUserDetails.apps || [])
// // //             .map(app => app?.appName?.toUpperCase())
// // //             .filter(Boolean);

// // //         const permittedApps = ALL_AVAILABLE_APPS.filter(systemApp =>
// // //             permittedAppKeys.includes(systemApp.apiKey.toUpperCase())
// // //         );

// // //         setUserApps(permittedApps);
        
// // //         setTimeout(() => {
// // //             setIsLoading(false);
// // //         }, 500);

// // //     }, [navigate]); // navigate is kept as a dependency, though not used in the expiration path

// // //     // --- UPDATED: handleLogout now redirects to the external URL ---
// // //     const handleLogout = () => {
// // //         window.loggedInUser = null;
// // //         localStorage.removeItem(AUTH_TOKEN_KEY);
// // //         localStorage.removeItem(USER_DETAILS_KEY);
        
// // //         // --- CHANGE: Redirect to the external URL ---
// // //         window.location.href = 'https://ztools-dev.zasya.online';
// // //     };

// // //     const handleAppAccess = (app) => {
// // //         // Re-check token expiration before accessing any app
// // //         if (isTokenExpired(localStorage.getItem(AUTH_TOKEN_KEY))) {
// // //              alert("Your session has expired. Please log in again.");
// // //              handleLogout(); // This will now trigger the external redirect
// // //              return;
// // //         }

// // //         if (app.isExternal) {
// // //             const token = localStorage.getItem(AUTH_TOKEN_KEY);
// // //             const userDetailsString = localStorage.getItem(USER_DETAILS_KEY);

// // //             if (token && userDetailsString) {
// // //                 try {
// // //                     const userDetailsForExternal = JSON.parse(userDetailsString);
// // //                     const safeUserDetails = {
// // //                         id: userDetailsForExternal.id, name: userDetailsForExternal.name, email: userDetailsForExternal.email,
// // //                         active: userDetailsForExternal.active, apps: userDetailsForExternal.apps, role: userDetailsForExternal.role,
// // //                     };
// // //                     const encodedUserDetails = encodeURIComponent(JSON.stringify(safeUserDetails));
// // //                     let targetUrl = `${app.baseUrl}${app.externalPath || ''}?token=${encodeURIComponent(token)}&userDetails=${encodedUserDetails}`;
                    
// // //                     window.open(targetUrl, '_blank', 'noopener,noreferrer');
// // //                 } catch (e) {
// // //                     alert("There was an issue preparing your information for the external application.");
// // //                 }
// // //             } else {
// // //                 handleLogout(); // This will now trigger the external redirect
// // //             }
// // //         } else if (app.route) {
// // //             navigate(app.route);
// // //         }
// // //     };

// // //     return (
// // //         <div className="dashboard-page-container">
// // //             <nav className="dashboard-navbar">
// // //                 <Link to="/dashboard" className="navbar-logo">ZTool</Link>
// // //                 <div className="navbar-user-section">
// // //                     {isSuperAdmin && (
// // //                         <Link to="/assign-apps" className="admin-action-link" title="Manage User Applications">
// // //                             <Cog6ToothIcon className="w-5 h-5" />
// // //                             <span>Assign Apps</span>
// // //                         </Link>
// // //                     )}
// // //                     {currentUser && (
// // //                          <span className="user-greeting">
// // //                             <div className="user-avatar">{currentUser.name?.[0]?.toUpperCase() || 'U'}</div>
// // //                             <div className="user-info-text">
// // //                                 Hello, <strong>{currentUser.name || 'User'}</strong>
// // //                                 {currentUser.role && <span className="user-role-display">({currentUser.role.name || 'Role N/A'})</span>}
// // //                             </div>
// // //                         </span>
// // //                     )}
// // //                     <button onClick={handleLogout} className="logout-action-button">Logout</button>
// // //                 </div>
// // //             </nav>

// // //             {isLoading ? (
// // //                 <DashboardSkeleton />
// // //             ) : (
// // //                 <main className="dashboard-main-area">
// // //                     <header className="page-header">
// // //                         <h1 className="page-title">Your ZTool Applications</h1>
// // //                         <p className="page-subtitle">Access your tools to streamline tasks, tickets, and orders efficiently.</p>
// // //                     </header>

// // //                     {userApps.length > 0 ? (
// // //                         <div className="applications-grid">
// // //                             {userApps.map((app) => (
// // //                                 <div key={app.apiKey} className="app-card" onClick={() => handleAppAccess(app)} role="button" tabIndex={0} onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleAppAccess(app); }}>
// // //                                     <div className="app-card-icon-wrapper">{app.icon}</div>
// // //                                     <div className="app-card-content">
// // //                                         <h2 className="app-card-title">{app.name}</h2>
// // //                                         <p className="app-card-description">{app.description}</p>
// // //                                     </div>
// // //                                     <div className="app-card-footer">
// // //                                         <span className="app-access-text">Open {app.name} →</span>
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </div>
// // //                     ) : (
// // //                         <div className="no-apps-container">
// // //                             <ExclamationTriangleIcon className="no-apps-icon" />
// // //                             <h2 className="no-apps-title">No Applications Assigned</h2>
// // //                             <p className="no-apps-message">You currently do not have access to any applications. If you believe this is an error, please contact your administrator.</p>
// // //                         </div>
// // //                     )}
// // //                 </main>
// // //             )}

// // //             <footer className="dashboard-page-footer">
// // //                 © {new Date().getFullYear()} ZTool Inc. All rights reserved.
// // //             </footer>
// // //         </div>
// // //     );
// // // };

// // // export default Dashboard;




// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import {
//     CubeIcon, TicketIcon, ChartBarIcon, ArrowPathIcon,
//     ExclamationTriangleIcon, BuildingStorefrontIcon, Cog6ToothIcon
// } from '@heroicons/react/24/outline';
// import './Dashboard.css';

// // Define ZTool's localStorage keys
// const AUTH_TOKEN_KEY = 'authToken';
// const USER_DETAILS_KEY = 'loggedInUserDetails';


// // --- NEW: Robust Token Expiration Helper Function ---
// /**
//  * Safely decodes a JWT and checks if its 'exp' (expiration) claim is in the past.
//  * @param {string | null} token The JWT token string.
//  * @returns {boolean} True if the token is missing, malformed, or expired.
//  */
// const isTokenExpired = (token) => {
//     if (!token) {
//         return true;
//     }

//     try {
//         // Get the payload part of the token
//         const payloadBase64 = token.split('.')[1];
//         if (!payloadBase64) {
//             console.error("Invalid JWT format: Missing payload.");
//             return true;
//         }

//         // Decode the Base64Url string
//         // Replace URL-specific characters and decode
//         const decodedJsonPayload = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
        
//         // Parse the JSON payload
//         const decodedPayload = JSON.parse(decodedJsonPayload);

//         // Check the 'exp' claim
//         if (typeof decodedPayload.exp !== 'number') {
//             console.error("Invalid JWT payload: 'exp' claim is missing or not a number.");
//             return true;
//         }
        
//         // 'exp' is in seconds, convert to milliseconds for comparison
//         const expirationTimeInMs = decodedPayload.exp * 1000;
        
//         // Return true if expired, false otherwise
//         return Date.now() >= expirationTimeInMs;

//     } catch (error) {
//         // This will catch errors from atob (invalid base64) or JSON.parse (invalid JSON)
//         console.error("Error decoding or checking token expiration:", error);
//         return true; // Treat any error as an expired token
//     }
// };


// // Define all available applications
// const ALL_AVAILABLE_APPS = [
//     { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'http://localhost:3001', externalPath: '/' },
//     // { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'https://ztask-dev.zasya.online', externalPath: '/' },
//     { name: 'Order Processing', apiKey: 'ZORDER', description: 'Manage, track, and fulfill customer orders efficiently.', icon: <CubeIcon className="w-8 h-8" />, isExternal: false, route: '/zorder' },    
//     { name: 'IT Ticket System', apiKey: 'IT_TICKET_SYSTEM', description: 'Track purchase orders and vendor details.', icon: <ChartBarIcon className="w-8 h-8" />, isExternal: false, route: '/it-ticket-system' },
//     { name: 'ZAnalytics', apiKey: 'ZANALYTICS', description: 'Visualize your business data and insights.', icon: <BuildingStorefrontIcon className="w-8 h-8" />, isExternal: false, route: '/zanalytics' },
// ];
 
// // --- Skeleton Loader Component ---
// const DashboardSkeleton = () => (
//     <main className="dashboard-main-area">
//         <header className="page-header skeleton-header">
//             <div className="skeleton-line title-skeleton"></div>
//             <div className="skeleton-line subtitle-skeleton"></div>
//         </header>
//         <div className="applications-grid">
//             {Array.from({ length: 4 }).map((_, index) => (
//                 <div key={index} className="app-card skeleton-card">
//                     <div className="skeleton-block icon-skeleton"></div>
//                     <div className="app-card-content">
//                         <div className="skeleton-line heading-skeleton"></div>
//                         <div className="skeleton-line"></div>
//                         <div className="skeleton-line short-skeleton"></div>
//                     </div>
//                     <div className="app-card-footer">
//                         <div className="skeleton-line link-skeleton"></div>
//                     </div>
//                 </div>
//             ))}
//         </div>
//     </main>
// );

// const Dashboard = () => {
//     const navigate = useNavigate();
//     const [currentUser, setCurrentUser] = useState(null);
//     const [userApps, setUserApps] = useState([]);
//     const [isLoading, setIsLoading] = useState(true);
//     const [isSuperAdmin, setIsSuperAdmin] = useState(false);

//     useEffect(() => {
//         setIsLoading(true);

//         const token = localStorage.getItem(AUTH_TOKEN_KEY);

//         // --- UPDATED: Validate token before proceeding ---
//         if (isTokenExpired(token)) {
//             // Display the requested alert message
//             alert("Session is expired. Please log in again.");
            
//             // Clean up the expired session from storage and global state
//             window.loggedInUser = null;
//             localStorage.removeItem(AUTH_TOKEN_KEY);
//             localStorage.removeItem(USER_DETAILS_KEY);

//             // Redirect to the login page
//             navigate('/login');
//             return; // Stop the effect from running further
//         }

//         // If token is valid, proceed with loading user details
//         const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
//         let parsedUserDetails = null;

//         if (storedUserDetailsString) {
//             try {
//                 parsedUserDetails = JSON.parse(storedUserDetailsString);
//             } catch (e) {
//                 console.error("Dashboard: Error parsing user details:", e);
//                 localStorage.clear();
//                 window.loggedInUser = null;
//                 navigate('/login');
//                 return;
//             }
//         }

//         setCurrentUser(parsedUserDetails);
//         window.loggedInUser = parsedUserDetails;

//         if (parsedUserDetails.role?.name?.toUpperCase() === 'SUPER_ADMIN') {
//             setIsSuperAdmin(true);
//         }

//         const permittedAppKeys = (parsedUserDetails.apps || [])
//             .map(app => app?.appName?.toUpperCase())
//             .filter(Boolean);

//         const permittedApps = ALL_AVAILABLE_APPS.filter(systemApp =>
//             permittedAppKeys.includes(systemApp.apiKey.toUpperCase())
//         );

//         setUserApps(permittedApps);
        
//         setTimeout(() => {
//             setIsLoading(false);
//         }, 500);

//     }, [navigate]);

//     const handleLogout = () => {
//         window.loggedInUser = null;
//         localStorage.removeItem(AUTH_TOKEN_KEY);
//         localStorage.removeItem(USER_DETAILS_KEY);
//         navigate('/login');
//     };

//     const handleAppAccess = (app) => {
//         // First, re-check token expiration before accessing an external app
//         if (isTokenExpired(localStorage.getItem(AUTH_TOKEN_KEY))) {
//              alert("Session is expired. Please log in again.");
//              handleLogout();
//              return;
//         }

//         if (app.isExternal) {
//             const token = localStorage.getItem(AUTH_TOKEN_KEY);
//             const userDetailsString = localStorage.getItem(USER_DETAILS_KEY);

//             if (token && userDetailsString) {
//                 try {
//                     const userDetailsForExternal = JSON.parse(userDetailsString);
//                     const safeUserDetails = {
//                         id: userDetailsForExternal.id, name: userDetailsForExternal.name, email: userDetailsForExternal.email,
//                         active: userDetailsForExternal.active, apps: userDetailsForExternal.apps, role: userDetailsForExternal.role,
//                     };
//                     const encodedUserDetails = encodeURIComponent(JSON.stringify(safeUserDetails));
//                     let targetUrl = `${app.baseUrl}${app.externalPath || ''}?token=${encodeURIComponent(token)}&userDetails=${encodedUserDetails}`;
                    
//                     window.open(targetUrl, '_blank', 'noopener,noreferrer');
//                 } catch (e) {
//                     alert("There was an issue preparing your information for the external application.");
//                 }
//             } else {
//                 handleLogout();
//             }
//         } else if (app.route) {
//             navigate(app.route);
//         }
//     };

//     return (
//         <div className="dashboard-page-container">
//             <nav className="dashboard-navbar">
//                 <Link to="/dashboard" className="navbar-logo">ZTool</Link>
//                 <div className="navbar-user-section">
//                     {isSuperAdmin && (
//                         <Link to="/assign-apps" className="admin-action-link" title="Manage User Applications">
//                             <Cog6ToothIcon className="w-5 h-5" />
//                             <span>Assign Apps</span>
//                         </Link>
//                     )}
//                     {currentUser && (
//                          <span className="user-greeting">
//                             <div className="user-avatar">{currentUser.name?.[0]?.toUpperCase() || 'U'}</div>
//                             <div className="user-info-text">
//                                 Hello, <strong>{currentUser.name || 'User'}</strong>
//                                 {currentUser.role && <span className="user-role-display">({currentUser.role.name || 'Role N/A'})</span>}
//                             </div>
//                         </span>
//                     )}
//                     <button onClick={handleLogout} className="logout-action-button">Logout</button>
//                 </div>
//             </nav>

//             {isLoading ? (
//                 <DashboardSkeleton />
//             ) : (
//                 <main className="dashboard-main-area">
//                     <header className="page-header">
//                         <h1 className="page-title">Your ZTool Applications</h1>
//                         <p className="page-subtitle">Access your tools to streamline tasks, tickets, and orders efficiently.</p>
//                     </header>

//                     {userApps.length > 0 ? (
//                         <div className="applications-grid">
//                             {userApps.map((app) => (
//                                 <div key={app.apiKey} className="app-card" onClick={() => handleAppAccess(app)} role="button" tabIndex={0} onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleAppAccess(app); }}>
//                                     <div className="app-card-icon-wrapper">{app.icon}</div>
//                                     <div className="app-card-content">
//                                         <h2 className="app-card-title">{app.name}</h2>
//                                         <p className="app-card-description">{app.description}</p>
//                                     </div>
//                                     <div className="app-card-footer">
//                                         <span className="app-access-text">Open {app.name} →</span>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     ) : (
//                         <div className="no-apps-container">
//                             <ExclamationTriangleIcon className="no-apps-icon" />
//                             <h2 className="no-apps-title">No Applications Assigned</h2>
//                             <p className="no-apps-message">You currently do not have access to any applications. If you believe this is an error, please contact your administrator.</p>
//                         </div>
//                     )}
//                 </main>
//             )}

//             <footer className="dashboard-page-footer">
//                 © {new Date().getFullYear()} ZTool Inc. All rights reserved.
//             </footer>
//         </div>
//     );
// };

// export default Dashboard;




import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    CubeIcon, TicketIcon, ChartBarIcon, ArrowPathIcon,
    ExclamationTriangleIcon, BuildingStorefrontIcon, Cog6ToothIcon
} from '@heroicons/react/24/outline';
import './Dashboard.css';

// Define ZTool's localStorage keys
const AUTH_TOKEN_KEY = 'authToken';
const USER_DETAILS_KEY = 'loggedInUserDetails';


// --- NEW: Robust Token Expiration Helper Function ---
/**
 * Safely decodes a JWT and checks if its 'exp' (expiration) claim is in the past.
 * @param {string | null} token The JWT token string.
 * @returns {boolean} True if the token is missing, malformed, or expired.
 */
const isTokenExpired = (token) => {
    if (!token) {
        return true;
    }

    try {
        // Get the payload part of the token
        const payloadBase64 = token.split('.')[1];
        if (!payloadBase64) {
            console.error("Invalid JWT format: Missing payload.");
            return true;
        }

        // Decode the Base64Url string
        // Replace URL-specific characters and decode
        const decodedJsonPayload = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
        
        // Parse the JSON payload
        const decodedPayload = JSON.parse(decodedJsonPayload);

        // Check the 'exp' claim
        if (typeof decodedPayload.exp !== 'number') {
            console.error("Invalid JWT payload: 'exp' claim is missing or not a number.");
            return true;
        }
        
        // 'exp' is in seconds, convert to milliseconds for comparison
        const expirationTimeInMs = decodedPayload.exp * 1000;
        
        // Return true if expired, false otherwise
        return Date.now() >= expirationTimeInMs;

    } catch (error) {
        // This will catch errors from atob (invalid base64) or JSON.parse (invalid JSON)
        console.error("Error decoding or checking token expiration:", error);
        return true; // Treat any error as an expired token
    }
};


// Define all available applications
const ALL_AVAILABLE_APPS = [
    // MODIFIED: ZTask baseUrl is now read from environment variables for better configuration management.
    { 
        name: 'ZTask', 
        apiKey: 'ZTASK', 
        description: 'Manage tasks efficiently with real-time collaboration.', 
        icon: <CubeIcon className="w-8 h-8" />, 
        isExternal: true, 
        baseUrl: process.env.REACT_APP_ZTASK_BASE_URL, 
        externalPath: '/' 
    },


    { 
        name: 'Order Processing', 
        apiKey: 'ZORDER', 
        description: 'Manage, track, and fulfill customer orders efficiently.', 
        icon: <CubeIcon className="w-8 h-8" />, 
        isExternal: true, 
        baseUrl: process.env.REACT_APP_API_BASE_URL_FOR_ZORDER, 
        externalPath: '/' 
    },
    // { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'https://ztask-dev.zasya.online', externalPath: '/' },
    // { name: 'Order Processing', apiKey: 'ZORDER', description: 'Manage, track, and fulfill customer orders efficiently.', icon: <CubeIcon className="w-8 h-8" />, isExternal: false, route: '/zorder' },    
    { name: 'IT Ticket System', apiKey: 'IT_TICKET_SYSTEM', description: 'Track purchase orders and vendor details.', icon: <ChartBarIcon className="w-8 h-8" />, isExternal: false, route: '/it-ticket-system' },
    { name: 'ZAnalytics', apiKey: 'ZANALYTICS', description: 'Visualize your business data and insights.', icon: <BuildingStorefrontIcon className="w-8 h-8" />, isExternal: false, route: '/zanalytics' },
];
 
// --- Skeleton Loader Component ---
const DashboardSkeleton = () => (
    <main className="dashboard-main-area">
        <header className="page-header skeleton-header">
            <div className="skeleton-line title-skeleton"></div>
            <div className="skeleton-line subtitle-skeleton"></div>
        </header>
        <div className="applications-grid">
            {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="app-card skeleton-card">
                    <div className="skeleton-block icon-skeleton"></div>
                    <div className="app-card-content">
                        <div className="skeleton-line heading-skeleton"></div>
                        <div className="skeleton-line"></div>
                        <div className="skeleton-line short-skeleton"></div>
                    </div>
                    <div className="app-card-footer">
                        <div className="skeleton-line link-skeleton"></div>
                    </div>
                </div>
            ))}
        </div>
    </main>
);

const Dashboard = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [userApps, setUserApps] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSuperAdmin, setIsSuperAdmin] = useState(false);

    useEffect(() => {
        setIsLoading(true);

        const token = localStorage.getItem(AUTH_TOKEN_KEY);

        // --- UPDATED: Validate token before proceeding ---
        if (isTokenExpired(token)) {
            // Display the requested alert message
            alert("Session is expired. Please log in again.");
            
            // Clean up the expired session from storage and global state
            window.loggedInUser = null;
            localStorage.removeItem(AUTH_TOKEN_KEY);
            localStorage.removeItem(USER_DETAILS_KEY);

            // Redirect to the login page
            navigate('/login');
            return; // Stop the effect from running further
        }

        // If token is valid, proceed with loading user details
        const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
        let parsedUserDetails = null;

        if (storedUserDetailsString) {
            try {
                parsedUserDetails = JSON.parse(storedUserDetailsString);
            } catch (e) {
                console.error("Dashboard: Error parsing user details:", e);
                localStorage.clear();
                window.loggedInUser = null;
                navigate('/login');
                return;
            }
        }

        setCurrentUser(parsedUserDetails);
        window.loggedInUser = parsedUserDetails;

        if (parsedUserDetails.role?.name?.toUpperCase() === 'SUPER_ADMIN') {
            setIsSuperAdmin(true);
        }

        const permittedAppKeys = (parsedUserDetails.apps || [])
            .map(app => app?.appName?.toUpperCase())
            .filter(Boolean);

        const permittedApps = ALL_AVAILABLE_APPS.filter(systemApp =>
            permittedAppKeys.includes(systemApp.apiKey.toUpperCase())
        );

        setUserApps(permittedApps);
        
        setTimeout(() => {
            setIsLoading(false);
        }, 500);

    }, [navigate]);

    const handleLogout = () => {
        window.loggedInUser = null;
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(USER_DETAILS_KEY);
        navigate('/login');
    };

    const handleAppAccess = (app) => {
        // First, re-check token expiration before accessing an external app
        if (isTokenExpired(localStorage.getItem(AUTH_TOKEN_KEY))) {
             alert("Session is expired. Please log in again.");
             handleLogout();
             return;
        }

        if (app.isExternal) {
            const token = localStorage.getItem(AUTH_TOKEN_KEY);
            const userDetailsString = localStorage.getItem(USER_DETAILS_KEY);

            if (token && userDetailsString) {
                try {
                    const userDetailsForExternal = JSON.parse(userDetailsString);
                    const safeUserDetails = {
                        id: userDetailsForExternal.id, name: userDetailsForExternal.name, email: userDetailsForExternal.email,
                        active: userDetailsForExternal.active, apps: userDetailsForExternal.apps, role: userDetailsForExternal.role,
                    };
                    const encodedUserDetails = encodeURIComponent(JSON.stringify(safeUserDetails));
                    let targetUrl = `${app.baseUrl}${app.externalPath || ''}?token=${encodeURIComponent(token)}&userDetails=${encodedUserDetails}`;
                    
                    window.open(targetUrl, '_blank', 'noopener,noreferrer');
                } catch (e) {
                    alert("There was an issue preparing your information for the external application.");
                }
            } else {
                handleLogout();
            }
        } else if (app.route) {
            navigate(app.route);
        }
    };

    return (
        <div className="dashboard-page-container">
            <nav className="dashboard-navbar">
                <Link to="/dashboard" className="navbar-logo">ZTool</Link>
                <div className="navbar-user-section">
                    {isSuperAdmin && (
                        <Link to="/assign-apps" className="admin-action-link" title="Manage User Applications">
                            <Cog6ToothIcon className="w-5 h-5" />
                            <span>Assign Apps</span>
                        </Link>
                    )}
                    {currentUser && (
                         <span className="user-greeting">
                            <div className="user-avatar">{currentUser.name?.[0]?.toUpperCase() || 'U'}</div>
                            <div className="user-info-text">
                                Hello, <strong>{currentUser.name || 'User'}</strong>
                                {currentUser.role && <span className="user-role-display">({currentUser.role.name || 'Role N/A'})</span>}
                            </div>
                        </span>
                    )}
                    <button onClick={handleLogout} className="logout-action-button">Logout</button>
                </div>
            </nav>

            {isLoading ? (
                <DashboardSkeleton />
            ) : (
                <main className="dashboard-main-area">
                    <header className="page-header">
                        <h1 className="page-title">Your ZTool Applications</h1>
                        <p className="page-subtitle">Access your tools to streamline tasks, tickets, and orders efficiently.</p>
                    </header>

                    {userApps.length > 0 ? (
                        <div className="applications-grid">
                            {userApps.map((app) => (
                                <div key={app.apiKey} className="app-card" onClick={() => handleAppAccess(app)} role="button" tabIndex={0} onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleAppAccess(app); }}>
                                    <div className="app-card-icon-wrapper">{app.icon}</div>
                                    <div className="app-card-content">
                                        <h2 className="app-card-title">{app.name}</h2>
                                        <p className="app-card-description">{app.description}</p>
                                    </div>
                                    <div className="app-card-footer">
                                        <span className="app-access-text">Open {app.name} →</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-apps-container">
                            <ExclamationTriangleIcon className="no-apps-icon" />
                            <h2 className="no-apps-title">No Applications Assigned</h2>
                            <p className="no-apps-message">You currently do not have access to any applications. If you believe this is an error, please contact your administrator.</p>
                        </div>
                    )}
                </main>
            )}

            <footer className="dashboard-page-footer">
                © {new Date().getFullYear()} ZTool Inc. All rights reserved.
            </footer>
        </div>
    );
};

export default Dashboard;