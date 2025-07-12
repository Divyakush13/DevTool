// // // // src/Admin/AssignAppsPage.js
// // // import React, { useState, useEffect, useCallback } from 'react';
// // // import { useNavigate, Link } from 'react-router-dom';
// // // import {
// // //     ArrowLeftIcon, UserGroupIcon, SquaresPlusIcon, CheckCircleIcon,
// // //     ExclamationTriangleIcon, ArrowPathIcon // Added ArrowPathIcon for loading spinner
// // // } from '@heroicons/react/24/outline'; // Using outline for UI consistency
// // // import './AssignAppsPage.css';

// // // const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://ztools.onrender.com';
// // // const AUTH_TOKEN_KEY = 'authToken';
// // // const USER_DETAILS_KEY = 'loggedInUserDetails';

// // // const AssignAppsPage = () => {
// // //     const navigate = useNavigate();
// // //     const [currentUser, setCurrentUser] = useState(null);
// // //     const [isLoadingPage, setIsLoadingPage] = useState(true); // For initial role check and data load
// // //     const [error, setError] = useState('');

// // //     const [allUsers, setAllUsers] = useState([]);
// // //     const [availableApps, setAvailableApps] = useState([]);

// // //     const [selectedUserId, setSelectedUserId] = useState('');
// // //     const [selectedAppIds, setSelectedAppIds] = useState([]);

// // //     const [isSubmitting, setIsSubmitting] = useState(false);
// // //     const [successMessage, setSuccessMessage] = useState('');
// // //     const [submitError, setSubmitError] = useState('');

// // //     // Role Check and Initial Data Fetch
// // //     useEffect(() => {
// // //         const verifyAndFetch = async () => {
// // //             setIsLoadingPage(true);
// // //             setError('');
// // //             const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
// // //             const token = localStorage.getItem(AUTH_TOKEN_KEY);

// // //             if (!storedUserDetailsString || !token) {
// // //                 navigate('/login');
// // //                 return;
// // //             }

// // //             try {
// // //                 const userDetails = JSON.parse(storedUserDetailsString);
// // //                 setCurrentUser(userDetails);

// // //                 if (!userDetails.role || userDetails.role.name !== 'SUPER_ADMIN') {
// // //                     navigate('/dashboard'); // Redirect if not super admin
// // //                     return;
// // //                 }

// // //                 // Fetch users and apps if SUPER_ADMIN
// // //                 const usersResponse = await fetch(`${API_BASE_URL}/api/get-users`, {
// // //                     headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
// // //                 });
// // //                 if (!usersResponse.ok) throw new Error(`Failed to fetch users: ${usersResponse.status}`);
// // //                 const usersData = await usersResponse.json();
// // //                 setAllUsers(usersData.userData || []);

// // //                 const appsResponse = await fetch(`${API_BASE_URL}/super-admin/get-app`, {
// // //                     headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
// // //                 });
// // //                 if (!appsResponse.ok) throw new Error(`Failed to fetch apps: ${appsResponse.status}`);
// // //                 const appsData = await appsResponse.json();
// // //                 setAvailableApps(appsData || []);

// // //             } catch (err) {
// // //                 console.error("Error in verifyAndFetch:", err);
// // //                 setError(err.message || "An error occurred.");
// // //                 if (err.message.includes("token") || err.message.includes("401") || err.message.includes("403")) {
// // //                     navigate('/login'); // Redirect if auth related error
// // //                 }
// // //             } finally {
// // //                 setIsLoadingPage(false);
// // //             }
// // //         };
// // //         verifyAndFetch();
// // //     }, [navigate]);


// // //     const handleAppSelectionChange = (appId) => {
// // //         setSelectedAppIds(prevSelectedAppIds =>
// // //             prevSelectedAppIds.includes(appId)
// // //                 ? prevSelectedAppIds.filter(id => id !== appId)
// // //                 : [...prevSelectedAppIds, appId]
// // //         );
// // //         setSubmitError(''); setSuccessMessage(''); // Clear messages on change
// // //     };

// // //     const handleSubmitAssignment = async (e) => {
// // //         e.preventDefault();
// // //         if (!selectedUserId) {
// // //             setSubmitError("Please select a user.");
// // //             return;
// // //         }
// // //         if (selectedAppIds.length === 0) {
// // //             setSubmitError("Please select at least one app to assign.");
// // //             return;
// // //         }

// // //         setIsSubmitting(true);
// // //         setSuccessMessage('');
// // //         setSubmitError('');
// // //         const token = localStorage.getItem(AUTH_TOKEN_KEY);

// // //         const payload = {
// // //             userId: parseInt(selectedUserId, 10),
// // //             appIds: selectedAppIds
// // //         };

// // //         try {
// // //             const response = await fetch(`${API_BASE_URL}/super-admin/assign-apps`, {
// // //                 method: 'PUT',
// // //                 headers: {
// // //                     'Authorization': `Bearer ${token}`,
// // //                     'Content-Type': 'application/json',
// // //                     'Accept': 'application/json'
// // //                 },
// // //                 body: JSON.stringify(payload)
// // //             });

// // //             if (response.ok) {
// // //                 setSuccessMessage("Apps assigned successfully!");
// // //                 // Optionally reset selections after a delay or keep them for further modification
// // //                 // setSelectedUserId('');
// // //                 // setSelectedAppIds([]);
// // //             } else {
// // //                 let errorMsg = `Failed. Status: ${response.status}`;
// // //                 try { const errorData = await response.json(); errorMsg = errorData.message || errorData.error || errorMsg; }
// // //                 catch (parseError) { const textError = await response.text(); errorMsg = textError || errorMsg; }
// // //                 throw new Error(errorMsg);
// // //             }
// // //         } catch (err) {
// // //             console.error("Error assigning apps:", err);
// // //             setSubmitError(err.message || "An unknown error occurred.");
// // //         } finally {
// // //             setIsSubmitting(false);
// // //         }
// // //     };
    
// // //     useEffect(() => { // Auto-clear success message
// // //         let timer;
// // //         if (successMessage) timer = setTimeout(() => setSuccessMessage(''), 3000);
// // //         return () => clearTimeout(timer);
// // //     }, [successMessage]);

// // //     useEffect(() => { // Auto-clear error message
// // //         let timer;
// // //         if (submitError) timer = setTimeout(() => setSubmitError(''), 5000);
// // //         return () => clearTimeout(timer);
// // //     }, [submitError]);


// // //     if (isLoadingPage) {
// // //         return (
// // //             <div className="assign-apps-page-loading-container">
// // //                 <ArrowPathIcon className="loading-spinner-icon" />
// // //                 <p>Loading Admin Portal...</p>
// // //             </div>
// // //         );
// // //     }
    
// // //     // This error is for major loading issues (role check, initial user/app fetch)
// // //     if (error && !isLoadingPage) {
// // //         return (
// // //             <div className="assign-apps-page error-container">
// // //                 <ExclamationTriangleIcon className="error-icon-large" />
// // //                 <h2>Error Loading Page</h2>
// // //                 <p>{error}</p>
// // //                 <Link to="/dashboard" className="button-primary-alt">Back to Dashboard</Link>
// // //             </div>
// // //         );
// // //     }


// // //     return (
// // //         <div className="assign-apps-page-container">
// // //             <header className="assign-apps-header">
// // //                 <Link to="/dashboard" className="back-to-dashboard-link">
// // //                     <ArrowLeftIcon className="icon" />
// // //                     <span>Back to Dashboard</span>
// // //                 </Link>
// // //                 <div className="header-title-group">
// // //                     <h1>Assign Applications</h1>
// // //                     <p>Manage user access by assigning specific applications.</p>
// // //                 </div>
// // //             </header>

// // //             <div className="assign-apps-content-area">
// // //                 <form onSubmit={handleSubmitAssignment} className="assign-apps-form-card">
// // //                     {/* User Selection Section */}
// // //                     <div className="form-section user-selection-section">
// // //                         <div className="section-header">
// // //                             <UserGroupIcon className="section-icon" />
// // //                             <h2>Select User</h2>
// // //                         </div>
// // //                         <div className="form-group">
// // //                             <label htmlFor="user-select" className="sr-only">User</label> {/* sr-only for accessibility if label is implied */}
// // //                             <select
// // //                                 id="user-select"
// // //                                 value={selectedUserId}
// // //                                 onChange={(e) => { setSelectedUserId(e.target.value); setSubmitError(''); setSuccessMessage('');}}
// // //                                 disabled={isSubmitting || allUsers.length === 0}
// // //                                 required
// // //                                 className="form-select"
// // //                             >
// // //                                 <option value="" disabled>
// // //                                     {allUsers.length === 0 && !isLoadingPage ? "No users available" : "-- Select a User --"}
// // //                                 </option>
// // //                                 {allUsers.map(user => (
// // //                                     <option key={user.id} value={user.id}>
// // //                                         {user.name} ({user.email})
// // //                                     </option>
// // //                                 ))}
// // //                             </select>
// // //                         </div>
// // //                     </div>

// // //                     {/* App Selection Section */}
// // //                     <div className="form-section app-selection-section">
// // //                         <div className="section-header">
// // //                             <SquaresPlusIcon className="section-icon" />
// // //                             <h2>Select Applications</h2>
// // //                         </div>
// // //                         {availableApps.length === 0 && !isLoadingPage && <p className="info-text-alt">No applications found in the system.</p>}
// // //                         <div className="apps-grid">
// // //                             {availableApps.map(app => (
// // //                                 <label key={app.appId} htmlFor={`app-${app.appId}`} className={`app-tile ${selectedAppIds.includes(app.appId) ? 'selected' : ''}`}>
// // //                                     <input
// // //                                         type="checkbox"
// // //                                         id={`app-${app.appId}`}
// // //                                         value={app.appId}
// // //                                         checked={selectedAppIds.includes(app.appId)}
// // //                                         onChange={() => handleAppSelectionChange(app.appId)}
// // //                                         disabled={isSubmitting || !selectedUserId}
// // //                                         className="sr-only" // Hide default checkbox, style the label
// // //                                     />
// // //                                     <div className="app-tile-icon">
// // //                                         {/* Placeholder for app icons if available, otherwise use a generic one */}
// // //                                         {/* Example: app.icon || <SquaresPlusIcon className="generic-app-icon"/> */}
// // //                                         <SquaresPlusIcon className="generic-app-icon"/>
// // //                                     </div>
// // //                                     <span className="app-tile-name">{app.appName}</span>
// // //                                     {selectedAppIds.includes(app.appId) && <CheckCircleIcon className="selected-checkmark"/>}
// // //                                 </label>
// // //                             ))}
// // //                         </div>
// // //                     </div>
                    
// // //                     {/* Messages and Submit Button */}
// // //                     <div className="form-footer">
// // //                         {successMessage && (
// // //                             <div className="form-message-inline success">
// // //                                 <CheckCircleIcon className="message-icon"/> {successMessage}
// // //                             </div>
// // //                         )}
// // //                         {submitError && (
// // //                             <div className="form-message-inline error">
// // //                                 <ExclamationTriangleIcon className="message-icon"/> {submitError}
// // //                             </div>
// // //                         )}
// // //                         <button
// // //                             type="submit"
// // //                             className="submit-assign-button"
// // //                             disabled={isSubmitting || !selectedUserId || selectedAppIds.length === 0}
// // //                         >
// // //                             {isSubmitting ? (
// // //                                 <>
// // //                                     <ArrowPathIcon className="button-spinner-icon" />
// // //                                     Assigning...
// // //                                 </>
// // //                             ) : 'Assign Selected Apps'}
// // //                         </button>
// // //                     </div>
// // //                 </form>
// // //             </div>
// // //         </div>
// // //     );
// // // };

// // // export default AssignAppsPage;


// // // src/Admin/AssignAppsPage.js
// // import React, { useState, useEffect, useCallback } from 'react';
// // import { useNavigate, Link } from 'react-router-dom';
// // import {
// //     ArrowLeftIcon, UserGroupIcon, SquaresPlusIcon, CheckCircleIcon,
// //     ExclamationTriangleIcon, ArrowPathIcon
// // } from '@heroicons/react/24/outline';
// // import './AssignAppsPage.css';

// // const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://swagger-dev.zasya.online';
// // const AUTH_TOKEN_KEY = 'authToken'; // Assuming this is for ZTool, not zTask
// // const USER_DETAILS_KEY = 'loggedInUserDetails'; // Assuming this is for ZTool

// // const AssignAppsPage = () => {
// //     const navigate = useNavigate();
// //     const [currentUser, setCurrentUser] = useState(null);
// //     const [isLoadingPage, setIsLoadingPage] = useState(true);
// //     const [error, setError] = useState('');

// //     const [allUsers, setAllUsers] = useState([]);
// //     const [availableApps, setAvailableApps] = useState([]);

// //     const [selectedUserId, setSelectedUserId] = useState(''); // Will store string UUID
// //     const [selectedAppIds, setSelectedAppIds] = useState([]); // Will store array of string UUIDs

// //     const [isSubmitting, setIsSubmitting] = useState(false);
// //     const [successMessage, setSuccessMessage] = useState('');
// //     const [submitError, setSubmitError] = useState('');

// //     useEffect(() => {
// //         const verifyAndFetch = async () => {
// //             setIsLoadingPage(true);
// //             setError('');
// //             const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
// //             const token = localStorage.getItem(AUTH_TOKEN_KEY);

// //             if (!storedUserDetailsString || !token) {
// //                 navigate('/login'); // Or your ZTool login page
// //                 return;
// //             }

// //             try {
// //                 const userDetails = JSON.parse(storedUserDetailsString);
// //                 setCurrentUser(userDetails);

// //                 // Ensure role and role.name exist before checking
// //                 if (!userDetails.role || !userDetails.role.name || userDetails.role.name.toUpperCase() !== 'SUPER_ADMIN') {
// //                     navigate('/dashboard'); // Redirect if not super admin
// //                     return;
// //                 }

// //                 const usersResponse = await fetch(`${API_BASE_URL}/api/get-users`, {
// //                     headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
// //                 });
// //                 if (!usersResponse.ok) {
// //                     const errText = await usersResponse.text();
// //                     throw new Error(`Failed to fetch users: ${usersResponse.status} - ${errText}`);
// //                 }
// //                 const usersData = await usersResponse.json();
// //                 setAllUsers(usersData.userData || []);

// //                 const appsResponse = await fetch(`${API_BASE_URL}/api/get-app`, {
// //                     headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
// //                 });
// //                 if (!appsResponse.ok) {
// //                     const errText = await appsResponse.text();
// //                     throw new Error(`Failed to fetch apps: ${appsResponse.status} - ${errText}`);
// //                 }
// //                 const appsData = await appsResponse.json();
// //                 // Assuming appsData is the array directly or has a property like 'applications'
// //                 setAvailableApps(Array.isArray(appsData) ? appsData : (appsData.applications || appsData.apps || []));


// //             } catch (err) {
// //                 console.error("Error in verifyAndFetch:", err);
// //                 setError(err.message || "An error occurred while loading page data.");
// //                 if (err.message.includes("token") || err.message.includes("401") || err.message.includes("403")) {
// //                     localStorage.removeItem(AUTH_TOKEN_KEY);
// //                     localStorage.removeItem(USER_DETAILS_KEY);
// //                     navigate('/login');
// //                 }
// //             } finally {
// //                 setIsLoadingPage(false);
// //             }
// //         };
// //         verifyAndFetch();
// //     }, [navigate]);


// //     const handleAppSelectionChange = (appId) => { // appId is now a string (UUID)
// //         setSelectedAppIds(prevSelectedAppIds =>
// //             prevSelectedAppIds.includes(appId)
// //                 ? prevSelectedAppIds.filter(id => id !== appId)
// //                 : [...prevSelectedAppIds, appId]
// //         );
// //         setSubmitError(''); setSuccessMessage('');
// //     };

// //     const handleSubmitAssignment = async (e) => {
// //         e.preventDefault();
// //         if (!selectedUserId) {
// //             setSubmitError("Please select a user.");
// //             return;
// //         }
// //         if (selectedAppIds.length === 0) {
// //             setSubmitError("Please select at least one app to assign.");
// //             return;
// //         }

// //         setIsSubmitting(true);
// //         setSuccessMessage('');
// //         setSubmitError('');
// //         const token = localStorage.getItem(AUTH_TOKEN_KEY);

// //         const payload = {
// //             userId: selectedUserId, // Send as string UUID
// //             appIds: selectedAppIds  // Array of string UUIDs
// //         };

// //         try {
// //             const response = await fetch(`${API_BASE_URL}/api/assign-apps`, {
// //                 method: 'PUT',
// //                 headers: {
// //                     'Authorization': `Bearer ${token}`,
// //                     'Content-Type': 'application/json',
// //                     'Accept': 'application/json'
// //                 },
// //                 body: JSON.stringify(payload)
// //             });

// //             if (response.ok) {
// //                 // Attempt to parse JSON for success message, fallback to text
// //                 let successMsgText = "Apps assigned successfully!";
// //                 try {
// //                     const successData = await response.json();
// //                     successMsgText = successData.message || successData.status || successMsgText;
// //                 } catch (jsonParseError) {
// //                     // If response is not JSON or empty, use default success message
// //                     // Or you can try response.text() if expecting plain text success
// //                 }
// //                 setSuccessMessage(successMsgText);
// //                 // Reset selections for a fresh assignment (optional)
// //                 // setSelectedUserId('');
// //                 // setSelectedAppIds([]);
// //             } else {
// //                 let errorMsg = `Failed. Status: ${response.status}`;
// //                 try {
// //                     const errorData = await response.json();
// //                     errorMsg = errorData.message || errorData.error || errorData.detail || errorMsg;
// //                 }
// //                 catch (parseError) {
// //                     const textError = await response.text();
// //                     errorMsg = textError || errorMsg;
// //                 }
// //                 throw new Error(errorMsg);
// //             }
// //         } catch (err) {
// //             console.error("Error assigning apps:", err);
// //             setSubmitError(err.message || "An unknown error occurred during assignment.");
// //         } finally {
// //             setIsSubmitting(false);
// //         }
// //     };

// //     useEffect(() => {
// //         let timer;
// //         if (successMessage) timer = setTimeout(() => setSuccessMessage(''), 3000);
// //         return () => clearTimeout(timer);
// //     }, [successMessage]);

// //     useEffect(() => {
// //         let timer;
// //         if (submitError) timer = setTimeout(() => setSubmitError(''), 5000);
// //         return () => clearTimeout(timer);
// //     }, [submitError]);


// //     if (isLoadingPage) {
// //         return (
// //             <div className="assign-apps-page-loading-container">
// //                 <ArrowPathIcon className="loading-spinner-icon" />
// //                 <p>Loading Admin Portal...</p>
// //             </div>
// //         );
// //     }

// //     if (error && !isLoadingPage) {
// //         return (
// //             <div className="assign-apps-page error-container">
// //                 <ExclamationTriangleIcon className="error-icon-large" />
// //                 <h2>Error Loading Page</h2>
// //                 <p>{error}</p>
// //                 <Link to="/dashboard" className="button-primary-alt">Back to Dashboard</Link>
// //             </div>
// //         );
// //     }


// //     return (
// //         <div className="assign-apps-page-container">
// //             <header className="assign-apps-header">
// //                 <Link to="/dashboard" className="back-to-dashboard-link">
// //                     <ArrowLeftIcon className="icon" />
// //                     <span>Back to Dashboard</span>
// //                 </Link>
// //                 <div className="header-title-group">
// //                     <h1>Assign Applications</h1>
// //                     <p>Manage user access by assigning specific applications.</p>
// //                 </div>
// //             </header>

// //             <div className="assign-apps-content-area">
// //                 <form onSubmit={handleSubmitAssignment} className="assign-apps-form-card">
// //                     <div className="form-section user-selection-section">
// //                         <div className="section-header">
// //                             <UserGroupIcon className="section-icon" />
// //                             <h2>Select User</h2>
// //                         </div>
// //                         <div className="form-group">
// //                             <label htmlFor="user-select" className="sr-only">User</label>
// //                             <select
// //                                 id="user-select"
// //                                 value={selectedUserId}
// //                                 onChange={(e) => { setSelectedUserId(e.target.value); setSubmitError(''); setSuccessMessage(''); }}
// //                                 disabled={isSubmitting || allUsers.length === 0}
// //                                 required
// //                                 className="form-select"
// //                             >
// //                                 <option value="" disabled>
// //                                     {allUsers.length === 0 && !isLoadingPage ? "No users available" : "-- Select a User --"}
// //                                 </option>
// //                                 {allUsers.map(user => (
// //                                     // user.id is already a string UUID
// //                                     <option key={user.id} value={user.id}>
// //                                         {user.name} ({user.email})
// //                                     </option>
// //                                 ))}
// //                             </select>
// //                         </div>
// //                     </div>

// //                     <div className="form-section app-selection-section">
// //                         <div className="section-header">
// //                             <SquaresPlusIcon className="section-icon" />
// //                             <h2>Select Applications</h2>
// //                         </div>
// //                         {availableApps.length === 0 && !isLoadingPage && <p className="info-text-alt">No applications found in the system.</p>}
// //                         <div className="apps-grid">
// //                             {availableApps.map(app => (
// //                                 // app.appId is also a string UUID
// //                                 <label key={app.appId} htmlFor={`app-${app.appId}`} className={`app-tile ${selectedAppIds.includes(app.appId) ? 'selected' : ''}`}>
// //                                     <input
// //                                         type="checkbox"
// //                                         id={`app-${app.appId}`}
// //                                         value={app.appId}
// //                                         checked={selectedAppIds.includes(app.appId)}
// //                                         onChange={() => handleAppSelectionChange(app.appId)}
// //                                         disabled={isSubmitting || !selectedUserId}
// //                                         className="sr-only"
// //                                     />
// //                                     <div className="app-tile-icon">
// //                                         <SquaresPlusIcon className="generic-app-icon" />
// //                                     </div>
// //                                     <span className="app-tile-name">{app.appName}</span>
// //                                     {selectedAppIds.includes(app.appId) && <CheckCircleIcon className="selected-checkmark" />}
// //                                 </label>
// //                             ))}
// //                         </div>
// //                     </div>

// //                     <div className="form-footer">
// //                         {successMessage && (
// //                             <div className="form-message-inline success">
// //                                 <CheckCircleIcon className="message-icon" /> {successMessage}
// //                             </div>
// //                         )}
// //                         {submitError && (
// //                             <div className="form-message-inline error">
// //                                 <ExclamationTriangleIcon className="message-icon" /> {submitError}
// //                             </div>
// //                         )}
// //                         <button
// //                             type="submit"
// //                             className="submit-assign-button"
// //                             disabled={isSubmitting || !selectedUserId || selectedAppIds.length === 0}
// //                         >
// //                             {isSubmitting ? (
// //                                 <>
// //                                     <ArrowPathIcon className="button-spinner-icon" />
// //                                     Assigning...
// //                                 </>
// //                             ) : 'Assign Selected Apps'}
// //                         </button>
// //                     </div>
// //                 </form>
// //             </div>
// //         </div>
// //     );
// // };

// // export default AssignAppsPage;



// import React, { useState, useEffect, useMemo, useRef } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import {
//     ArrowLeftIcon, UserGroupIcon, SquaresPlusIcon, CheckCircleIcon,
//     ExclamationTriangleIcon, ArrowPathIcon, MagnifyingGlassIcon
// } from '@heroicons/react/24/outline';
// import './AssignAppsPage.css';

// const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://swagger-dev.zasya.online';
// const AUTH_TOKEN_KEY = 'authToken';
// const USER_DETAILS_KEY = 'loggedInUserDetails';

// // --- Searchable Dropdown Component ---
// const SearchableUserDropdown = ({ users, selectedUserId, onSelect, isLoading, disabled, placeholder }) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [searchTerm, setSearchTerm] = useState('');
//     const dropdownRef = useRef(null);

//     const selectedUser = useMemo(() => users.find(u => u.id === selectedUserId), [users, selectedUserId]);

//     const filteredUsers = useMemo(() => {
//         if (!searchTerm) return users; // users are pre-sorted
//         return users.filter(user =>
//             user.name.toLowerCase().includes(searchTerm.toLowerCase())
//         );
//     }, [users, searchTerm]);

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);

//     const handleSelectUser = (user) => {
//         onSelect(user.id);
//         setIsOpen(false);
//         setSearchTerm('');
//     };

//     return (
//         <div className="searchable-dropdown-wrapper" ref={dropdownRef}>
//             <button
//                 type="button"
//                 className="form-select searchable-trigger"
//                 onClick={() => setIsOpen(!isOpen)}
//                 disabled={disabled || isLoading}
//             >
//                 <span className="truncate">
//                     {selectedUser ? selectedUser.name : placeholder}
//                 </span>
//                 <span className={`arrow-indicator ${isOpen ? 'open' : ''}`}></span>
//             </button>
//             {isOpen && (
//                 <div className="searchable-dropdown-panel">
//                     <div className="search-input-wrapper">
//                         <MagnifyingGlassIcon className="search-icon" />
//                         <input
//                             type="text"
//                             placeholder="Search by name..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             autoFocus
//                         />
//                     </div>
//                     <ul className="options-list">
//                         {isLoading ? (
//                             <li className="option-item-message">Loading users...</li>
//                         ) : filteredUsers.length > 0 ? (
//                             filteredUsers.map(user => (
//                                 <li
//                                     key={user.id}
//                                     className={`option-item ${user.id === selectedUserId ? 'selected' : ''}`}
//                                     onClick={() => handleSelectUser(user)}
//                                 >
//                                     {/* Only shows the name, as requested */}
//                                     {user.name}
//                                 </li>
//                             ))
//                         ) : (
//                             <li className="option-item-message">No users found.</li>
//                         )}
//                     </ul>
//                 </div>
//             )}
//         </div>
//     );
// };


// const AssignAppsPage = () => {
//     const navigate = useNavigate();
//     const [currentUser, setCurrentUser] = useState(null);
//     const [isLoadingPage, setIsLoadingPage] = useState(true);
//     const [error, setError] = useState('');

//     const [allUsers, setAllUsers] = useState([]);
//     const [availableApps, setAvailableApps] = useState([]);

//     const [selectedUserId, setSelectedUserId] = useState('');
//     const [selectedAppIds, setSelectedAppIds] = useState([]);

//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [successMessage, setSuccessMessage] = useState('');
//     const [submitError, setSubmitError] = useState('');

//     useEffect(() => {
//         const verifyAndFetch = async () => {
//             setIsLoadingPage(true);
//             setError('');
//             const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
//             const token = localStorage.getItem(AUTH_TOKEN_KEY);

//             if (!storedUserDetailsString || !token) {
//                 navigate('/login');
//                 return;
//             }

//             try {
//                 const userDetails = JSON.parse(storedUserDetailsString);
//                 setCurrentUser(userDetails);

//                 if (!userDetails.role || !userDetails.role.name || userDetails.role.name.toUpperCase() !== 'SUPER_ADMIN') {
//                     navigate('/dashboard');
//                     return;
//                 }

//                 const usersResponse = await fetch(`${API_BASE_URL}/api/get-users`, {
//                     headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
//                 });
//                 if (!usersResponse.ok) throw new Error(`Failed to fetch users: ${usersResponse.status}`);
//                 const usersData = await usersResponse.json();
//                 const sortedUsers = (usersData.userData || []).sort((a, b) => a.name.localeCompare(b.name));
//                 setAllUsers(sortedUsers);


//                 const appsResponse = await fetch(`${API_BASE_URL}/api/get-app`, {
//                     headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
//                 });
//                 if (!appsResponse.ok) throw new Error(`Failed to fetch apps: ${appsResponse.status}`);
//                 const appsData = await appsResponse.json();
//                 setAvailableApps(Array.isArray(appsData) ? appsData : (appsData.applications || appsData.apps || []));

//             } catch (err) {
//                 console.error("Error in verifyAndFetch:", err);
//                 setError(err.message || "An error occurred while loading page data.");
//             } finally {
//                 setIsLoadingPage(false);
//             }
//         };
//         verifyAndFetch();
//     }, [navigate]);


//     const handleAppSelectionChange = (appId) => {
//         setSelectedAppIds(prevSelectedAppIds =>
//             prevSelectedAppIds.includes(appId)
//                 ? prevSelectedAppIds.filter(id => id !== appId)
//                 : [...prevSelectedAppIds, appId]
//         );
//         setSubmitError(''); setSuccessMessage('');
//     };

//     const handleSubmitAssignment = async (e) => {
//         e.preventDefault();
//         if (!selectedUserId) {
//             setSubmitError("Please select a user.");
//             return;
//         }
//         if (selectedAppIds.length === 0) {
//             setSubmitError("Please select at least one app to assign.");
//             return;
//         }

//         setIsSubmitting(true);
//         setSuccessMessage('');
//         setSubmitError('');
//         const token = localStorage.getItem(AUTH_TOKEN_KEY);

//         const payload = { userId: selectedUserId, appIds: selectedAppIds };

//         try {
//             const response = await fetch(`${API_BASE_URL}/api/assign-apps`, {
//                 method: 'PUT',
//                 headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', 'Accept': 'application/json' },
//                 body: JSON.stringify(payload)
//             });

//             if (response.ok) {
//                 let successMsgText = "Apps assigned successfully!";
//                 try {
//                     const successData = await response.json();
//                     successMsgText = successData.message || successMsgText;
//                 } catch (jsonParseError) { /* Fallback */ }
//                 setSuccessMessage(successMsgText);
//             } else {
//                 let errorMsg = `Failed. Status: ${response.status}`;
//                 try {
//                     const errorData = await response.json();
//                     errorMsg = errorData.message || errorData.error || errorMsg;
//                 } catch (parseError) {
//                     const textError = await response.text();
//                     errorMsg = textError || errorMsg;
//                 }
//                 throw new Error(errorMsg);
//             }
//         } catch (err) {
//             console.error("Error assigning apps:", err);
//             setSubmitError(err.message || "An unknown error occurred.");
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     useEffect(() => {
//         let timer;
//         if (successMessage) timer = setTimeout(() => setSuccessMessage(''), 3000);
//         return () => clearTimeout(timer);
//     }, [successMessage]);

//     useEffect(() => {
//         let timer;
//         if (submitError) timer = setTimeout(() => setSubmitError(''), 5000);
//         return () => clearTimeout(timer);
//     }, [submitError]);

//     if (isLoadingPage) {
//         return (
//             <div className="assign-apps-page-loading-container">
//                 <ArrowPathIcon className="loading-spinner-icon" />
//                 <p>Loading Admin Portal...</p>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="assign-apps-page error-container">
//                 <ExclamationTriangleIcon className="error-icon-large" />
//                 <h2>Error Loading Page</h2>
//                 <p>{error}</p>
//                 <Link to="/dashboard" className="button-primary-alt">Back to Dashboard</Link>
//             </div>
//         );
//     }

//     return (
//         <div className="assign-apps-page-container">
//             <header className="assign-apps-header">
//                 <Link to="/dashboard" className="back-to-dashboard-link">
//                     <ArrowLeftIcon className="icon" />
//                     <span>Back to Dashboard</span>
//                 </Link>
//                 <div className="header-title-group">
//                     <h1>Assign Applications</h1>
//                     <p>Manage user access by assigning specific applications.</p>
//                 </div>
//             </header>

//             <div className="assign-apps-content-area">
//                 <form onSubmit={handleSubmitAssignment} className="assign-apps-form-card">
//                     <div className="form-section user-selection-section">
//                         <div className="section-header">
//                             <UserGroupIcon className="section-icon" />
//                             <h2>Select User</h2>
//                         </div>
//                         <div className="form-group">
//                             <label htmlFor="user-select" className="sr-only">User</label>
//                             <SearchableUserDropdown
//                                 users={allUsers}
//                                 selectedUserId={selectedUserId}
//                                 onSelect={(userId) => {
//                                     setSelectedUserId(userId);
//                                     setSubmitError('');
//                                     setSuccessMessage('');
//                                 }}
//                                 isLoading={isLoadingPage}
//                                 disabled={isSubmitting || allUsers.length === 0}
//                                 placeholder={allUsers.length === 0 && !isLoadingPage ? "No users available" : "-- Select a User --"}
//                             />
//                         </div>
//                     </div>

//                     <div className="form-section app-selection-section">
//                         <div className="section-header">
//                             <SquaresPlusIcon className="section-icon" />
//                             <h2>Select Applications</h2>
//                         </div>
//                         {availableApps.length === 0 && !isLoadingPage && <p className="info-text-alt">No applications found in the system.</p>}
//                         <div className="apps-grid">
//                             {availableApps.map(app => (
//                                 <label key={app.appId} htmlFor={`app-${app.appId}`} className={`app-tile ${selectedAppIds.includes(app.appId) ? 'selected' : ''}`}>
//                                     <input type="checkbox" id={`app-${app.appId}`} value={app.appId} checked={selectedAppIds.includes(app.appId)} onChange={() => handleAppSelectionChange(app.appId)} disabled={isSubmitting || !selectedUserId} className="sr-only" />
//                                     <div className="app-tile-icon"><SquaresPlusIcon className="generic-app-icon" /></div>
//                                     <span className="app-tile-name">{app.appName}</span>
//                                     {selectedAppIds.includes(app.appId) && <CheckCircleIcon className="selected-checkmark" />}
//                                 </label>
//                             ))}
//                         </div>
//                     </div>

//                     <div className="form-footer">
//                         {successMessage && <div className="form-message-inline success"><CheckCircleIcon className="message-icon" /> {successMessage}</div>}
//                         {submitError && <div className="form-message-inline error"><ExclamationTriangleIcon className="message-icon" /> {submitError}</div>}
//                         <button type="submit" className="submit-assign-button" disabled={isSubmitting || !selectedUserId || selectedAppIds.length === 0}>
//                             {isSubmitting ? (<><ArrowPathIcon className="button-spinner-icon" />Assigning...</>) : 'Assign Selected Apps'}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AssignAppsPage;




import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    ArrowLeftIcon, UserGroupIcon, SquaresPlusIcon, CheckCircleIcon,
    ExclamationTriangleIcon, ArrowPathIcon, MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import './AssignAppsPage.css';

// --- UPDATED SECTION ---
// Reads the single base URL directly from your .env file.
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const AUTH_TOKEN_KEY = 'authToken';
const USER_DETAILS_KEY = 'loggedInUserDetails';

// --- Searchable Dropdown Component ---
const SearchableUserDropdown = ({ users, selectedUserId, onSelect, isLoading, disabled, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef(null);

    const selectedUser = useMemo(() => users.find(u => u.id === selectedUserId), [users, selectedUserId]);

    const filteredUsers = useMemo(() => {
        if (!searchTerm) return users; // users are pre-sorted
        return users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelectUser = (user) => {
        onSelect(user.id);
        setIsOpen(false);
        setSearchTerm('');
    };

    return (
        <div className="searchable-dropdown-wrapper" ref={dropdownRef}>
            <button
                type="button"
                className="form-select searchable-trigger"
                onClick={() => setIsOpen(!isOpen)}
                disabled={disabled || isLoading}
            >
                <span className="truncate">
                    {selectedUser ? selectedUser.name : placeholder}
                </span>
                <span className={`arrow-indicator ${isOpen ? 'open' : ''}`}></span>
            </button>
            {isOpen && (
                <div className="searchable-dropdown-panel">
                    <div className="search-input-wrapper">
                        <MagnifyingGlassIcon className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <ul className="options-list">
                        {isLoading ? (
                            <li className="option-item-message">Loading users...</li>
                        ) : filteredUsers.length > 0 ? (
                            filteredUsers.map(user => (
                                <li
                                    key={user.id}
                                    className={`option-item ${user.id === selectedUserId ? 'selected' : ''}`}
                                    onClick={() => handleSelectUser(user)}
                                >
                                    {/* Only shows the name, as requested */}
                                    {user.name}
                                </li>
                            ))
                        ) : (
                            <li className="option-item-message">No users found.</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};


const AssignAppsPage = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [isLoadingPage, setIsLoadingPage] = useState(true);
    const [error, setError] = useState('');

    const [allUsers, setAllUsers] = useState([]);
    const [availableApps, setAvailableApps] = useState([]);

    const [selectedUserId, setSelectedUserId] = useState('');
    const [selectedAppIds, setSelectedAppIds] = useState([]);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [submitError, setSubmitError] = useState('');

    useEffect(() => {
        const verifyAndFetch = async () => {
            setIsLoadingPage(true);
            setError('');
            const storedUserDetailsString = localStorage.getItem(USER_DETAILS_KEY);
            const token = localStorage.getItem(AUTH_TOKEN_KEY);

            if (!storedUserDetailsString || !token) {
                navigate('/login');
                return;
            }

            try {
                const userDetails = JSON.parse(storedUserDetailsString);
                setCurrentUser(userDetails);

                if (!userDetails.role || !userDetails.role.name || userDetails.role.name.toUpperCase() !== 'SUPER_ADMIN') {
                    navigate('/dashboard');
                    return;
                }

                const usersResponse = await fetch(`${API_BASE_URL}/api/get-users`, {
                    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
                });
                if (!usersResponse.ok) throw new Error(`Failed to fetch users: ${usersResponse.status}`);
                const usersData = await usersResponse.json();
                const sortedUsers = (usersData.userData || []).sort((a, b) => a.name.localeCompare(b.name));
                setAllUsers(sortedUsers);


                const appsResponse = await fetch(`${API_BASE_URL}/api/get-app`, {
                    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
                });
                if (!appsResponse.ok) throw new Error(`Failed to fetch apps: ${appsResponse.status}`);
                const appsData = await appsResponse.json();
                setAvailableApps(Array.isArray(appsData) ? appsData : (appsData.applications || appsData.apps || []));

            } catch (err) {
                console.error("Error in verifyAndFetch:", err);
                setError(err.message || "An error occurred while loading page data.");
            } finally {
                setIsLoadingPage(false);
            }
        };
        verifyAndFetch();
    }, [navigate]);


    const handleAppSelectionChange = (appId) => {
        setSelectedAppIds(prevSelectedAppIds =>
            prevSelectedAppIds.includes(appId)
                ? prevSelectedAppIds.filter(id => id !== appId)
                : [...prevSelectedAppIds, appId]
        );
        setSubmitError(''); setSuccessMessage('');
    };

    const handleSubmitAssignment = async (e) => {
        e.preventDefault();
        if (!selectedUserId) {
            setSubmitError("Please select a user.");
            return;
        }
        if (selectedAppIds.length === 0) {
            setSubmitError("Please select at least one app to assign.");
            return;
        }

        setIsSubmitting(true);
        setSuccessMessage('');
        setSubmitError('');
        const token = localStorage.getItem(AUTH_TOKEN_KEY);

        const payload = { userId: selectedUserId, appIds: selectedAppIds };

        try {
            const response = await fetch(`${API_BASE_URL}/api/assign-apps`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                let successMsgText = "Apps assigned successfully!";
                try {
                    const successData = await response.json();
                    successMsgText = successData.message || successMsgText;
                } catch (jsonParseError) { /* Fallback */ }
                setSuccessMessage(successMsgText);
            } else {
                let errorMsg = `Failed. Status: ${response.status}`;
                try {
                    const errorData = await response.json();
                    errorMsg = errorData.message || errorData.error || errorMsg;
                } catch (parseError) {
                    const textError = await response.text();
                    errorMsg = textError || errorMsg;
                }
                throw new Error(errorMsg);
            }
        } catch (err) {
            console.error("Error assigning apps:", err);
            setSubmitError(err.message || "An unknown error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        let timer;
        if (successMessage) timer = setTimeout(() => setSuccessMessage(''), 3000);
        return () => clearTimeout(timer);
    }, [successMessage]);

    useEffect(() => {
        let timer;
        if (submitError) timer = setTimeout(() => setSubmitError(''), 5000);
        return () => clearTimeout(timer);
    }, [submitError]);

    if (isLoadingPage) {
        return (
            <div className="assign-apps-page-loading-container">
                <ArrowPathIcon className="loading-spinner-icon" />
                <p>Loading Admin Portal...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="assign-apps-page error-container">
                <ExclamationTriangleIcon className="error-icon-large" />
                <h2>Error Loading Page</h2>
                <p>{error}</p>
                <Link to="/dashboard" className="button-primary-alt">Back to Dashboard</Link>
            </div>
        );
    }

    return (
        <div className="assign-apps-page-container">
            <header className="assign-apps-header">
                <Link to="/dashboard" className="back-to-dashboard-link">
                    <ArrowLeftIcon className="icon" />
                    <span>Back to Dashboard</span>
                </Link>
                <div className="header-title-group">
                    <h1>Assign Applications</h1>
                    <p>Manage user access by assigning specific applications.</p>
                </div>
            </header>

            <div className="assign-apps-content-area">
                <form onSubmit={handleSubmitAssignment} className="assign-apps-form-card">
                    <div className="form-section user-selection-section">
                        <div className="section-header">
                            <UserGroupIcon className="section-icon" />
                            <h2>Select User</h2>
                        </div>
                        <div className="form-group">
                            <label htmlFor="user-select" className="sr-only">User</label>
                            <SearchableUserDropdown
                                users={allUsers}
                                selectedUserId={selectedUserId}
                                onSelect={(userId) => {
                                    setSelectedUserId(userId);
                                    setSubmitError('');
                                    setSuccessMessage('');
                                }}
                                isLoading={isLoadingPage}
                                disabled={isSubmitting || allUsers.length === 0}
                                placeholder={allUsers.length === 0 && !isLoadingPage ? "No users available" : "-- Select a User --"}
                            />
                        </div>
                    </div>

                    <div className="form-section app-selection-section">
                        <div className="section-header">
                            <SquaresPlusIcon className="section-icon" />
                            <h2>Select Applications</h2>
                        </div>
                        {availableApps.length === 0 && !isLoadingPage && <p className="info-text-alt">No applications found in the system.</p>}
                        <div className="apps-grid">
                            {availableApps.map(app => (
                                <label key={app.appId} htmlFor={`app-${app.appId}`} className={`app-tile ${selectedAppIds.includes(app.appId) ? 'selected' : ''}`}>
                                    <input type="checkbox" id={`app-${app.appId}`} value={app.appId} checked={selectedAppIds.includes(app.appId)} onChange={() => handleAppSelectionChange(app.appId)} disabled={isSubmitting || !selectedUserId} className="sr-only" />
                                    <div className="app-tile-icon"><SquaresPlusIcon className="generic-app-icon" /></div>
                                    <span className="app-tile-name">{app.appName}</span>
                                    {selectedAppIds.includes(app.appId) && <CheckCircleIcon className="selected-checkmark" />}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-footer">
                        {successMessage && <div className="form-message-inline success"><CheckCircleIcon className="message-icon" /> {successMessage}</div>}
                        {submitError && <div className="form-message-inline error"><ExclamationTriangleIcon className="message-icon" /> {submitError}</div>}
                        <button type="submit" className="submit-assign-button" disabled={isSubmitting || !selectedUserId || selectedAppIds.length === 0}>
                            {isSubmitting ? (<><ArrowPathIcon className="button-spinner-icon" />Assigning...</>) : 'Assign Selected Apps'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AssignAppsPage;