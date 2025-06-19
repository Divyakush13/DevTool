// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import {
//     CubeIcon, TicketIcon, ChartBarIcon, ArrowPathIcon,
//     ExclamationTriangleIcon, BuildingStorefrontIcon, Cog6ToothIcon // Added Cog6ToothIcon
// } from '@heroicons/react/24/outline'; // Using outline for consistency, solid is also fine
// import './Dashboard.css'; // Ensure this CSS file exists and is styled

// // Define ZTool's localStorage keys
// const AUTH_TOKEN_KEY = 'authToken';
// const USER_DETAILS_KEY = 'loggedInUserDetails';

// // Define all available applications in the ZTool system
// // This should ideally come from an API or a shared config if it changes often
// const ALL_AVAILABLE_APPS = [
//     {
//         name: 'ZTask',
//         apiKey: 'ZTASK',
//         description: 'Manage tasks efficiently with real-time collaboration.',
//         icon: <CubeIcon className="w-8 h-8" />,
//         isExternal: true,
//         // baseUrl: 'https://ztask-react-frontend.onrender.com', // Full URL with protocol
//         baseUrl: 'http://localhost:3001', // Full URL with protocol

//         externalPath: '/'
//     },
//     {
//         name: 'ZDesk',
//         apiKey: 'ZDESK',
//         description: 'Generate and track support tickets seamlessly.',
//         icon: <TicketIcon className="w-8 h-8" />,
//         isExternal: false,
//         route: '/zdesk'
//     },
//     {
//         name: 'IT Ticket System',
//         apiKey: 'IT_TICKET_SYSTEM',
//         description: 'Track purchase orders and vendor details.',
//         icon: <ChartBarIcon className="w-8 h-8" />,
//         isExternal: false,
//         route: '/it-ticket-system'
//     },
//     {
//         name: 'ZAnalytics',
//         apiKey: 'ZANALYTICS',
//         description: 'Visualize your business data and insights.',
//         icon: <BuildingStorefrontIcon className="w-8 h-8" />,
//         isExternal: false,
//         route: '/zanalytics'
//     },
// ];

// const Dashboard = () => {
//     const navigate = useNavigate();
//     const [currentUser, setCurrentUser] = useState(null);
//     const [userApps, setUserApps] = useState([]);
//     const [isLoading, setIsLoading] = useState(true);
//     const [isSuperAdmin, setIsSuperAdmin] = useState(false); // State to track if user is SUPER_ADMIN

//     useEffect(() => {
//         setIsLoading(true);

//         const token = localStorage.getItem(AUTH_TOKEN_KEY);
//         const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
//         let parsedUserDetails = null;

//         if (storedUserDetailsString) {
//             try {
//                 parsedUserDetails = JSON.parse(storedUserDetailsString);
//             } catch (e) {
//                 console.error("Dashboard: Error parsing stored user details:", e);
//                 // Corrupted details, clear session and redirect
//                 localStorage.removeItem(AUTH_TOKEN_KEY);
//                 localStorage.removeItem(USER_DETAILS_KEY);
//                 window.loggedInUser = null; // Clear global if you use it
//                 navigate('/login');
//                 setIsLoading(false);
//                 return;
//             }
//         }

//         if (!parsedUserDetails || !token) {
//             // console.log("Dashboard: No user details or token found. Redirecting to login.");
//             localStorage.removeItem(AUTH_TOKEN_KEY);
//             localStorage.removeItem(USER_DETAILS_KEY);
//             window.loggedInUser = null;
//             navigate('/login');
//             setIsLoading(false);
//             return;
//         }

//         setCurrentUser(parsedUserDetails);
//         window.loggedInUser = parsedUserDetails; // Ensure window object is synced

//         // --- Role Check for SUPER_ADMIN ---
//         if (parsedUserDetails.role && parsedUserDetails.role.name && parsedUserDetails.role.name.toUpperCase() === 'SUPER_ADMIN') {
//             setIsSuperAdmin(true);
//             // console.log("Dashboard: User is SUPER_ADMIN.");
//         } else {
//             setIsSuperAdmin(false);
//             // console.log("Dashboard: User is not SUPER_ADMIN. Role:", parsedUserDetails.role);
//         }

//         // --- App Filtering Logic ---
//         let permittedAppKeys = [];
//         if (parsedUserDetails.apps && Array.isArray(parsedUserDetails.apps)) {
//             permittedAppKeys = parsedUserDetails.apps
//                 .map(app => (app && typeof app === 'object' && app.appName) ? app.appName.toUpperCase() : null)
//                 .filter(appName => appName !== null);
//         } else {
//             console.warn("Dashboard: userDetails.apps is missing or not an array.");
//         }
//         // console.log("Dashboard: User permitted app keys:", permittedAppKeys);

//         const permittedApps = ALL_AVAILABLE_APPS.filter(systemApp =>
//             permittedAppKeys.includes(systemApp.apiKey.toUpperCase())
//         );
//         // console.log("Dashboard: Filtered permitted apps for display:", permittedApps);
//         setUserApps(permittedApps);
//         setIsLoading(false);

//     }, [navigate]);

//     const handleLogout = () => {
//         window.loggedInUser = null;
//         localStorage.removeItem(AUTH_TOKEN_KEY);
//         localStorage.removeItem(USER_DETAILS_KEY);
//         navigate('/login');
//     };

// const handleAppAccess = (app) => {
//     if (app.isExternal) {
//         const token = localStorage.getItem(AUTH_TOKEN_KEY);
//         const userDetailsString = localStorage.getItem(USER_DETAILS_KEY);

//         if (token && userDetailsString) {
//             try {
//                 const userDetailsForExternal = JSON.parse(userDetailsString);

//                 const safeUserDetails = {
//                     id: userDetailsForExternal.id,
//                     name: userDetailsForExternal.name,
//                     email: userDetailsForExternal.email,
//                     active: userDetailsForExternal.active,
//                     apps: userDetailsForExternal.apps,
//                     role: userDetailsForExternal.role,
//                 };

//                 const encodedUserDetails = encodeURIComponent(JSON.stringify(safeUserDetails));
//                 let targetUrl = `${app.baseUrl}${app.externalPath || ''}`;
//                 targetUrl += (targetUrl.includes('?') ? '&' : '?') +
//                              `token=${encodeURIComponent(token)}&userDetails=${encodedUserDetails}`;
                
//                 console.log(`Dashboard: Redirecting to external app: ${targetUrl}`);
//                 window.open(targetUrl, '_blank', 'noopener,noreferrer');
//             } catch (e) {
//                 console.error("Dashboard: Error preparing userDetails for external app redirect:", e);
//                 alert("There was an issue preparing your information for the external application.");
//             }
//         } else {
//             alert("Session expired. Please log in again.");
//             handleLogout();
//         }
//     } else {
//         if (app.route) {
//             navigate(app.route);
//         } else {
//             console.warn(`Dashboard: No internal route defined for app: ${app.name}.`);
//         }
//     }
// };

//     if (isLoading) {
//         return (
//             <div className="dashboard-page-container loading-state-container">
//                 <ArrowPathIcon className="loading-spinner w-16 h-16" />
//                 <p className="loading-text">Loading your ZTool Dashboard...</p>
//             </div>
//         );
//     }

//     if (!currentUser) { // Should be caught by loading redirect, but as a fallback
//         return (
//             <div className="dashboard-page-container loading-state-container">
//                 <p>User data is unavailable. Please try logging in again.</p>
//                 <button onClick={() => navigate('/login')} className="logout-action-button" style={{ marginTop: '1rem' }}>Go to Login</button>
//             </div>
//         );
//     }

//     return (
//         <div className="dashboard-page-container">
//             <nav className="dashboard-navbar">
//                 <Link to="/dashboard" className="navbar-logo">ZTool</Link>
//                 <div className="navbar-user-section">
//                     {/* Conditionally render Super Admin link */}
//                     {isSuperAdmin && (
//                         <Link to="/assign-apps" className="admin-action-link" title="Manage User Applications">
//                             <Cog6ToothIcon className="w-5 h-5" /> {/* Icon for the admin link */}
//                             <span>Assign Apps</span>
//                         </Link>
//                     )}

//                     <span className="user-greeting">
//                         <div className="user-avatar">{(currentUser.name || 'U')[0].toUpperCase()}</div>
//                         <div className="user-info-text">
//                             Hello, <strong>{currentUser.name || 'User'}</strong>
//                             {currentUser.role && (
//                                 <span className="user-role-display">
//                                     ({typeof currentUser.role === 'object' ? (currentUser.role.name || 'Role N/A') : currentUser.role})
//                                 </span>
//                             )}
//                         </div>
//                     </span>
//                     <button onClick={handleLogout} className="logout-action-button">
//                         Logout
//                     </button>
//                 </div>
//             </nav>

//             <main className="dashboard-main-area">
//                 <header className="page-header">
//                     <h1 className="page-title">Your ZTool Applications</h1>
//                     <p className="page-subtitle">Access your tools to streamline tasks, tickets, and orders efficiently.</p>
//                 </header>

//                 {userApps.length > 0 ? (
//                     <div className="applications-grid">
//                         {userApps.map((app) => (
//                             <div
//                                 key={app.apiKey}
//                                 className="app-card"
//                                 onClick={() => handleAppAccess(app)}
//                                 role="button"
//                                 tabIndex={0}
//                                 onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') handleAppAccess(app); }}
//                             >
//                                 <div className="app-card-icon-wrapper">
//                                     {app.icon || <BuildingStorefrontIcon className="w-8 h-8 text-gray-500" />}
//                                 </div>
//                                 <div className="app-card-content">
//                                     <h2 className="app-card-title">{app.name}</h2>
//                                     <p className="app-card-description">{app.description}</p>
//                                 </div>
//                                 <div className="app-card-footer">
//                                     <span className="app-access-text">Open {app.name} →</span>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 ) : (
//                     <div className="no-apps-container">
//                         <ExclamationTriangleIcon className="no-apps-icon" />
//                         <h2 className="no-apps-title">No Applications Assigned</h2>
//                         <p className="no-apps-message">
//                             You currently do not have access to any applications.
//                             If you believe this is an error, please contact your administrator.
//                         </p>
//                         {/* <button onClick={() => alert('Contacting support...')} className="contact-support-button">
//                             Contact Support
//                         </button> */}
//                     </div>
//                 )}
//             </main>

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

// Define all available applications
const ALL_AVAILABLE_APPS = [
    // { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'http://localhost:3001', externalPath: '/' },
    { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'ztask-dev.zasya.online', externalPath: '/' },
    { name: 'ZDesk', apiKey: 'ZDESK', description: 'Generate and track support tickets seamlessly.', icon: <TicketIcon className="w-8 h-8" />, isExternal: false, route: '/zdesk' },
    { name: 'IT Ticket System', apiKey: 'IT_TICKET_SYSTEM', description: 'Track purchase orders and vendor details.', icon: <ChartBarIcon className="w-8 h-8" />, isExternal: false, route: '/it-ticket-system' },
    { name: 'ZAnalytics', apiKey: 'ZANALYTICS', description: 'Visualize your business data and insights.', icon: <BuildingStorefrontIcon className="w-8 h-8" />, isExternal: false, route: '/zanalytics' },
];
 
// --- NEW: Skeleton Loader Component ---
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
        // We set loading to true at the start of the effect
        setIsLoading(true);

        const token = localStorage.getItem(AUTH_TOKEN_KEY);
        const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
        let parsedUserDetails = null;

        if (storedUserDetailsString) {
            try {
                parsedUserDetails = JSON.parse(storedUserDetailsString);
            } catch (e) {
                console.error("Dashboard: Error parsing user details:", e);
                // Clear corrupted session and redirect
                localStorage.clear();
                window.loggedInUser = null;
                navigate('/login');
                return; // Stop execution
            }
        }

        if (!parsedUserDetails || !token) {
            navigate('/login');
            return; // Stop execution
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
        
        // Simulate a network delay to make the shimmer effect visible
        // In a real app with API calls, this would not be needed.
        setTimeout(() => {
            setIsLoading(false);
        }, 500); // 0.5 second delay

    }, [navigate]);

    const handleLogout = () => {
        window.loggedInUser = null;
        localStorage.removeItem(AUTH_TOKEN_KEY);
        localStorage.removeItem(USER_DETAILS_KEY);
        navigate('/login');
    };

    const handleAppAccess = (app) => {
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
                alert("Session expired. Please log in again.");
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

            {/* --- NEW: Conditional Rendering Logic --- */}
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