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

// // Define all available applications
// const ALL_AVAILABLE_APPS = [
//     { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'http://localhost:3001', externalPath: '/' },
//     // { name: 'ZTask', apiKey: 'ZTASK', description: 'Manage tasks efficiently with real-time collaboration.', icon: <CubeIcon className="w-8 h-8" />, isExternal: true, baseUrl: 'https:ztask-dev.zasya.online', externalPath: '/' },
//     { name: 'ZDesk', apiKey: 'ZDESK', description: 'Generate and track support tickets seamlessly.', icon: <TicketIcon className="w-8 h-8" />, isExternal: false, route: '/zdesk' },
//     { name: 'IT Ticket System', apiKey: 'IT_TICKET_SYSTEM', description: 'Track purchase orders and vendor details.', icon: <ChartBarIcon className="w-8 h-8" />, isExternal: false, route: '/it-ticket-system' },
//     { name: 'ZAnalytics', apiKey: 'ZANALYTICS', description: 'Visualize your business data and insights.', icon: <BuildingStorefrontIcon className="w-8 h-8" />, isExternal: false, route: '/zanalytics' },
// ];
 
// // --- NEW: Skeleton Loader Component ---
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
//         // We set loading to true at the start of the effect
//         setIsLoading(true);

//         const token = localStorage.getItem(AUTH_TOKEN_KEY);
//         const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
//         let parsedUserDetails = null;

//         if (storedUserDetailsString) {
//             try {
//                 parsedUserDetails = JSON.parse(storedUserDetailsString);
//             } catch (e) {
//                 console.error("Dashboard: Error parsing user details:", e);
//                 // Clear corrupted session and redirect
//                 localStorage.clear();
//                 window.loggedInUser = null;
//                 navigate('/login');
//                 return; // Stop execution
//             }
//         }

//         if (!parsedUserDetails || !token) {
//             navigate('/login');
//             return; // Stop execution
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
        
//         // Simulate a network delay to make the shimmer effect visible
//         // In a real app with API calls, this would not be needed.
//         setTimeout(() => {
//             setIsLoading(false);
//         }, 500); // 0.5 second delay

//     }, [navigate]);

//     const handleLogout = () => {
//         window.loggedInUser = null;
//         localStorage.removeItem(AUTH_TOKEN_KEY);
//         localStorage.removeItem(USER_DETAILS_KEY);
//         navigate('/login');
//     };

//     const handleAppAccess = (app) => {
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
//                 alert("Session expired. Please log in again.");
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

//             {/* --- NEW: Conditional Rendering Logic --- */}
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

// --- NEW: API Configuration ---
// The endpoint for fetching all available applications in the system.
const GET_ALL_APPS_URL = 'https://swagger-dev.zasya.online/api/get-app';

// --- NEW: UI Details Map ---
// This map enriches the basic app data from the API with UI-specific details like
// descriptions, icons, and routing information. The key should match the `appName` from the API (case-insensitive).
const APP_UI_DETAILS = {
    'ZTASK': {
        name: 'ZTask',
        description: 'Manage tasks efficiently with real-time collaboration.',
        iconName: 'CubeIcon',
        isExternal: true,
        // baseUrl: 'http://localhost:3001', // Your local dev URL for ZTask
        baseUrl: 'https:ztask-dev.zasya.online', // Your prod/dev URL
        externalPath: '/'
    },
    'ORDER PROCESSING': { // Assuming the API returns "Order processing"
        name: 'Order Processing',
        description: 'Manage tasks efficiently with real-time collaboration.',
        iconName: 'CubeIcon',
        isExternal: true,
        // baseUrl: 'https:ztask-dev.zasya.online', // Your prod/dev URL
        externalPath: '/'
    },
    'IT_TICKET_SYSTEM': { // Placeholder key - adjust to match your API's appName
        name: 'IT Ticket System',
        description: 'Track purchase orders and vendor details.',
        iconName: 'ChartBarIcon',
        isExternal: false,
        route: '/it-ticket-system'
    },
    'ZANALYTICS': { // Placeholder key - adjust to match your API's appName
        name: 'ZAnalytics',
        description: 'Visualize your business data and insights.',
        iconName: 'BuildingStorefrontIcon',
        isExternal: false,
        route: '/zanalytics'
    }
};

// --- NEW: Icon Mapper ---
// This maps the string 'iconName' from our UI details map to the actual React component.
const iconMap = {
    CubeIcon: <CubeIcon className="w-8 h-8" />,
    TicketIcon: <TicketIcon className="w-8 h-8" />,
    ChartBarIcon: <ChartBarIcon className="w-8 h-8" />,
    BuildingStorefrontIcon: <BuildingStorefrontIcon className="w-8 h-8" />,
    DefaultIcon: <CubeIcon className="w-8 h-8" /> // A fallback icon
};

// Skeleton Loader Component (Unchanged)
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
    const [error, setError] = useState(null);

    useEffect(() => {
        const initializeDashboard = async () => {
            setIsLoading(true);
            setError(null);

            const token = localStorage.getItem(AUTH_TOKEN_KEY);
            const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);

            if (!token || !storedUserDetailsString) {
                navigate('/login');
                return;
            }

            let parsedUserDetails;
            try {
                parsedUserDetails = JSON.parse(storedUserDetailsString);
            } catch (e) {
                console.error("Dashboard: Error parsing user details:", e);
                localStorage.clear();
                window.loggedInUser = null;
                navigate('/login');
                return;
            }
            
            setCurrentUser(parsedUserDetails);
            window.loggedInUser = parsedUserDetails;
            
            if (parsedUserDetails.role?.name?.toUpperCase() === 'SUPER_ADMIN') {
                setIsSuperAdmin(true);
            }

            try {
                // --- MODIFIED: Fetching logic is now inside the component ---
                const response = await fetch(GET_ALL_APPS_URL, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error(`API request failed with status ${response.status}`);
                }
                
                const allAvailableApps = await response.json(); // e.g., [{ appId: 1, appName: "ZTASK" }]
                
                // Get the set of app names the current user is permitted to access
                const permittedAppNames = new Set(
                    (parsedUserDetails.apps || []).map(app => app?.appName?.toUpperCase())
                );
                
                // 1. Filter the system-wide apps to only those the user has permission for.
                // 2. Enrich the filtered apps with our local UI details.
                const permittedAndEnrichedApps = allAvailableApps
                    .filter(systemApp => permittedAppNames.has(systemApp.appName.toUpperCase()))
                    .map(systemApp => {
                        const uiDetails = APP_UI_DETAILS[systemApp.appName.toUpperCase()];
                        if (!uiDetails) {
                            console.warn(`No UI details found for app: ${systemApp.appName}`);
                            return null; // or return a default representation
                        }
                        
                        return {
                            ...uiDetails, // description, route, etc.
                            apiKey: systemApp.appName, // Use appName from API as the key
                            icon: iconMap[uiDetails.iconName] || iconMap.DefaultIcon,
                        };
                    })
                    .filter(Boolean); // Remove any nulls from apps without UI details

                setUserApps(permittedAndEnrichedApps);

            } catch (apiError) {
                console.error("Failed to load application data:", apiError);
                setError("Could not load your applications. Please try refreshing the page.");
            } finally {
                setIsLoading(false);
            }
        };

        initializeDashboard();
    }, [navigate]);

    // The rest of your component (handleLogout, handleAppAccess, and the JSX return)
    // remains exactly the same as it's already designed to work with the `userApps` state.
    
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
    
    // This helper function cleans up the main return block
    const renderMainContent = () => {
        if (isLoading) {
            return <DashboardSkeleton />;
        }
        
        if (error) {
            return (
                <div className="no-apps-container">
                    <ExclamationTriangleIcon className="no-apps-icon error-icon" />
                    <h2 className="no-apps-title">An Error Occurred</h2>
                    <p className="no-apps-message">{error}</p>
                     <button onClick={() => window.location.reload()} className="retry-button" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <ArrowPathIcon className="w-5 h-5" /> Retry
                    </button>
                </div>
            );
        }

        if (userApps.length > 0) {
            return (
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
            );
        }

        return (
            <div className="no-apps-container">
                <ExclamationTriangleIcon className="no-apps-icon" />
                <h2 className="no-apps-title">No Applications Assigned</h2>
                <p className="no-apps-message">You currently do not have access to any applications. If you believe this is an error, please contact your administrator.</p>
            </div>
        );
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

            <main className="dashboard-main-area">
                {!isLoading && (
                    <header className="page-header">
                        <h1 className="page-title">Your ZTool Applications</h1>
                        <p className="page-subtitle">Access your tools to streamline tasks, tickets, and orders efficiently.</p>
                    </header>
                )}
                {renderMainContent()}
            </main>

            <footer className="dashboard-page-footer">
                © {new Date().getFullYear()} ZTool Inc. All rights reserved.
            </footer>
        </div>
    );
};

export default Dashboard;