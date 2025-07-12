// import React, { useState, useEffect, useCallback } from 'react';
// import './AdminPanel.css'; // We'll create this
// import { ALL_AVAILABLE_APPS } from '../Dashboard/Dashboard'; // Import from your Dashboard

// const LOCAL_STORAGE_USER_KEY = 'zTaskUserDetails';
// const AUTH_TOKEN_KEY = 'zTaskAuthToken';
// const API_BASE_URL = 'https://swagger-dev.zasya.online';

// const AdminPanel = () => {
//     const [users, setUsers] = useState([]);
//     const [selectedUser, setSelectedUser] = useState(null);
//     const [userApps, setUserApps] = useState([]); // Apps currently assigned to selectedUser
//     const [appsToAssign, setAppsToAssign] = useState([]); // App IDs selected in the multiselect

//     const [isLoadingUsers, setIsLoadingUsers] = useState(false);
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [fetchError, setFetchError] = useState('');
//     const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });


//     const fetchAllUsers = useCallback(async () => {
//         setIsLoadingUsers(true);
//         setFetchError('');
//         const token = localStorage.getItem(AUTH_TOKEN_KEY);
//         if (!token) {
//             setFetchError("Authentication token not found.");
//             setIsLoadingUsers(false);
//             return;
//         }
//         try {
//             const response = await fetch(`${API_BASE_URL}/api/get-users`, {
//                 headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
//             });
//             if (!response.ok) throw new Error(`Failed to fetch users: ${response.status}`);
//             const data = await response.json();
//             const processedUsers = (data.userData || []).map(u => ({
//                 userId: u.id,
//                 name: u.name,
//                 email: u.email,
//                 // 'apps' from your /api/get-users response seems to be an array of objects like { appId: 1, appName: "ZTASK" }
//                 // We need to extract just the appIds for easier comparison later
//                 currentAppIds: Array.isArray(u.apps) ? u.apps.map(app => app.appId) : [],
//             }));
//             setUsers(processedUsers);
//         } catch (error) {
//             setFetchError(error.message);
//         } finally {
//             setIsLoadingUsers(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchAllUsers();
//     }, [fetchAllUsers]);

//     useEffect(() => {
//         if (selectedUser) {
//             // Set userApps to display full app objects
//             const currentFullApps = ALL_AVAILABLE_APPS.filter(app =>
//                 selectedUser.currentAppIds.includes(ALL_AVAILABLE_APPS.find(a => a.apiKey === app.apiKey)?.appId || -1)
//             );
//             setUserApps(currentFullApps);
//             // Pre-select apps in the multi-select based on currentAppIds
//             setAppsToAssign(selectedUser.currentAppIds.map(String)); // Ensure they are strings for <select multiple>
//         } else {
//             setUserApps([]);
//             setAppsToAssign([]);
//         }
//     }, [selectedUser]);


//     const handleUserSelect = (userId) => {
//         const user = users.find(u => u.userId.toString() === userId);
//         setSelectedUser(user || null);
//         setSubmitMessage({ type: '', text: '' });
//     };

//     const handleAppSelectionChange = (event) => {
//         const selectedOptions = Array.from(event.target.selectedOptions, option => option.value);
//         setAppsToAssign(selectedOptions);
//     };

//     const handleSubmitAppAssignment = async () => {
//         if (!selectedUser) {
//             setSubmitMessage({ type: 'error', text: 'Please select a user first.' });
//             return;
//         }
//         setIsSubmitting(true);
//         setSubmitMessage({ type: '', text: '' });
//         const token = localStorage.getItem(AUTH_TOKEN_KEY);

//         // The API expects appIds as an array of numbers
//         const appIdsToSubmit = appsToAssign.map(idStr => parseInt(idStr, 10));

//         console.log("Submitting app assignment:", { userId: selectedUser.userId, appIds: appIdsToSubmit });

//         try {
//             const response = await fetch(`${API_BASE_URL}/api/assign-apps`, {
//                 method: 'PUT',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     userId: selectedUser.userId,
//                     appIds: appIdsToSubmit,
//                 }),
//             });

//             if (!response.ok) {
//                  const errorData = await response.json().catch(()=> ({message: `Server error: ${response.status}`}));
//                  throw new Error(errorData.message || `Failed to assign apps: ${response.status}`);
//             }
//             const responseData = await response.json().catch(()=> ({message: "Apps assigned successfully (no JSON body)"}));


//             setSubmitMessage({ type: 'success', text: responseData.message || 'Apps assigned successfully!' });
//             // Refresh user data to show updated apps
//             await fetchAllUsers(); // This will re-process users and update selectedUser if still selected
//              // Manually update selectedUser's currentAppIds for immediate reflection if fetchAllUsers is slow
//             if(selectedUser){
//                 const updatedUser = users.find(u => u.userId === selectedUser.userId);
//                 if(updatedUser) {
//                      const refreshedSelectedUser = {...updatedUser, currentAppIds: appIdsToSubmit };
//                      setSelectedUser(refreshedSelectedUser);
//                 }
//             }


//         } catch (error) {
//             setSubmitMessage({ type: 'error', text: error.message });
//         } finally {
//             setIsSubmitting(false);
//         }
//     };


//     if (isLoadingUsers && users.length === 0) return <div className="admin-panel-loading">Loading users...</div>;
//     if (fetchError) return <div className="admin-panel-error">Error: {fetchError}</div>;

//     return (
//         <div className="admin-panel-container">
//             <header className="admin-panel-header">
//                 <h1>Admin Panel - Assign Applications</h1>
//                 <p>Select a user and manage their application access.</p>
//             </header>

//             {submitMessage.text && (
//                 <div className={`form-message ${submitMessage.type}`}>
//                     {submitMessage.text}
//                 </div>
//             )}

//             <div className="admin-panel-content">
//                 <div className="user-selection-section">
//                     <label htmlFor="user-select">Select User:</label>
//                     <select
//                         id="user-select"
//                         value={selectedUser?.userId || ''}
//                         onChange={(e) => handleUserSelect(e.target.value)}
//                         disabled={isLoadingUsers || isSubmitting}
//                     >
//                         <option value="" disabled>-- Choose a user --</option>
//                         {users.map(user => (
//                             <option key={user.userId} value={user.userId}>
//                                 {user.name} ({user.email})
//                             </option>
//                         ))}
//                     </select>
//                 </div>

//                 {selectedUser && (
//                     <div className="app-assignment-section">
//                         <h2>Apps for {selectedUser.name}</h2>
//                         <div className="current-apps-display">
//                             <h3>Currently Assigned:</h3>
//                             {userApps.length > 0 ? (
//                                 <ul>
//                                     {userApps.map(app => <li key={app.apiKey}>{app.name}</li>)}
//                                 </ul>
//                             ) : <p>No applications currently assigned.</p>}
//                         </div>

//                         <div className="app-multiselect-section">
//                             <label htmlFor="app-multiselect">Assign/Unassign Apps:</label>
//                             <select
//                                 id="app-multiselect"
//                                 multiple
//                                 value={appsToAssign}
//                                 onChange={handleAppSelectionChange}
//                                 disabled={isSubmitting}
//                                 size={ALL_AVAILABLE_APPS.length > 5 ? ALL_AVAILABLE_APPS.length : 5} // Show more items if list is long
//                             >
//                                 {ALL_AVAILABLE_APPS.map(app => (
//                                     // We need to map app.apiKey to its appId for submission
//                                     // ALL_AVAILABLE_APPS should ideally have appId directly
//                                     // For now, assuming appId can be derived or is present
//                                     <option key={app.apiKey} value={app.appId || ALL_AVAILABLE_APPS.find(a=>a.apiKey === app.apiKey)?.appId}>
//                                         {app.name}
//                                     </option>
//                                 ))}
//                             </select>
//                             <small>Hold Ctrl (or Cmd on Mac) to select multiple apps.</small>
//                         </div>
//                         <button
//                             onClick={handleSubmitAppAssignment}
//                             disabled={isSubmitting || !selectedUser}
//                             className="submit-assignment-button"
//                         >
//                             {isSubmitting ? 'Saving...' : 'Save App Assignments'}
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default AdminPanel;




import React, { useState, useEffect, useCallback } from 'react';
import './AdminPanel.css'; // We'll create this
import { ALL_AVAILABLE_APPS } from '../Dashboard/Dashboard'; // Import from your Dashboard

const LOCAL_STORAGE_USER_KEY = 'zTaskUserDetails';
const AUTH_TOKEN_KEY = 'zTaskAuthToken';

// --- UPDATED SECTION ---
// Reads the single base URL directly from your .env file.
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;


const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [userApps, setUserApps] = useState([]); // Apps currently assigned to selectedUser
    const [appsToAssign, setAppsToAssign] = useState([]); // App IDs selected in the multiselect

    const [isLoadingUsers, setIsLoadingUsers] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [fetchError, setFetchError] = useState('');
    const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });


    const fetchAllUsers = useCallback(async () => {
        setIsLoadingUsers(true);
        setFetchError('');
        const token = localStorage.getItem(AUTH_TOKEN_KEY);
        if (!token) {
            setFetchError("Authentication token not found.");
            setIsLoadingUsers(false);
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/api/get-users`, {
                headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
            });
            if (!response.ok) throw new Error(`Failed to fetch users: ${response.status}`);
            const data = await response.json();
            const processedUsers = (data.userData || []).map(u => ({
                userId: u.id,
                name: u.name,
                email: u.email,
                // 'apps' from your /api/get-users response seems to be an array of objects like { appId: 1, appName: "ZTASK" }
                // We need to extract just the appIds for easier comparison later
                currentAppIds: Array.isArray(u.apps) ? u.apps.map(app => app.appId) : [],
            }));
            setUsers(processedUsers);
        } catch (error) {
            setFetchError(error.message);
        } finally {
            setIsLoadingUsers(false);
        }
    }, []);

    useEffect(() => {
        fetchAllUsers();
    }, [fetchAllUsers]);

    useEffect(() => {
        if (selectedUser) {
            // Set userApps to display full app objects
            const currentFullApps = ALL_AVAILABLE_APPS.filter(app =>
                selectedUser.currentAppIds.includes(ALL_AVAILABLE_APPS.find(a => a.apiKey === app.apiKey)?.appId || -1)
            );
            setUserApps(currentFullApps);
            // Pre-select apps in the multi-select based on currentAppIds
            setAppsToAssign(selectedUser.currentAppIds.map(String)); // Ensure they are strings for <select multiple>
        } else {
            setUserApps([]);
            setAppsToAssign([]);
        }
    }, [selectedUser]);


    const handleUserSelect = (userId) => {
        const user = users.find(u => u.userId.toString() === userId);
        setSelectedUser(user || null);
        setSubmitMessage({ type: '', text: '' });
    };

    const handleAppSelectionChange = (event) => {
        const selectedOptions = Array.from(event.target.selectedOptions, option => option.value);
        setAppsToAssign(selectedOptions);
    };

    const handleSubmitAppAssignment = async () => {
        if (!selectedUser) {
            setSubmitMessage({ type: 'error', text: 'Please select a user first.' });
            return;
        }
        setIsSubmitting(true);
        setSubmitMessage({ type: '', text: '' });
        const token = localStorage.getItem(AUTH_TOKEN_KEY);

        // The API expects appIds as an array of numbers
        const appIdsToSubmit = appsToAssign.map(idStr => parseInt(idStr, 10));

        console.log("Submitting app assignment:", { userId: selectedUser.userId, appIds: appIdsToSubmit });

        try {
            const response = await fetch(`${API_BASE_URL}/api/assign-apps`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    userId: selectedUser.userId,
                    appIds: appIdsToSubmit,
                }),
            });

            if (!response.ok) {
                 const errorData = await response.json().catch(()=> ({message: `Server error: ${response.status}`}));
                 throw new Error(errorData.message || `Failed to assign apps: ${response.status}`);
            }
            const responseData = await response.json().catch(()=> ({message: "Apps assigned successfully (no JSON body)"}));


            setSubmitMessage({ type: 'success', text: responseData.message || 'Apps assigned successfully!' });
            // Refresh user data to show updated apps
            await fetchAllUsers(); // This will re-process users and update selectedUser if still selected
             // Manually update selectedUser's currentAppIds for immediate reflection if fetchAllUsers is slow
            if(selectedUser){
                const updatedUser = users.find(u => u.userId === selectedUser.userId);
                if(updatedUser) {
                     const refreshedSelectedUser = {...updatedUser, currentAppIds: appIdsToSubmit };
                     setSelectedUser(refreshedSelectedUser);
                }
            }


        } catch (error) {
            setSubmitMessage({ type: 'error', text: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };


    if (isLoadingUsers && users.length === 0) return <div className="admin-panel-loading">Loading users...</div>;
    if (fetchError) return <div className="admin-panel-error">Error: {fetchError}</div>;

    return (
        <div className="admin-panel-container">
            <header className="admin-panel-header">
                <h1>Admin Panel - Assign Applications</h1>
                <p>Select a user and manage their application access.</p>
            </header>

            {submitMessage.text && (
                <div className={`form-message ${submitMessage.type}`}>
                    {submitMessage.text}
                </div>
            )}

            <div className="admin-panel-content">
                <div className="user-selection-section">
                    <label htmlFor="user-select">Select User:</label>
                    <select
                        id="user-select"
                        value={selectedUser?.userId || ''}
                        onChange={(e) => handleUserSelect(e.target.value)}
                        disabled={isLoadingUsers || isSubmitting}
                    >
                        <option value="" disabled>-- Choose a user --</option>
                        {users.map(user => (
                            <option key={user.userId} value={user.userId}>
                                {user.name} ({user.email})
                            </option>
                        ))}
                    </select>
                </div>

                {selectedUser && (
                    <div className="app-assignment-section">
                        <h2>Apps for {selectedUser.name}</h2>
                        <div className="current-apps-display">
                            <h3>Currently Assigned:</h3>
                            {userApps.length > 0 ? (
                                <ul>
                                    {userApps.map(app => <li key={app.apiKey}>{app.name}</li>)}
                                </ul>
                            ) : <p>No applications currently assigned.</p>}
                        </div>

                        <div className="app-multiselect-section">
                            <label htmlFor="app-multiselect">Assign/Unassign Apps:</label>
                            <select
                                id="app-multiselect"
                                multiple
                                value={appsToAssign}
                                onChange={handleAppSelectionChange}
                                disabled={isSubmitting}
                                size={ALL_AVAILABLE_APPS.length > 5 ? ALL_AVAILABLE_APPS.length : 5} // Show more items if list is long
                            >
                                {ALL_AVAILABLE_APPS.map(app => (
                                    // We need to map app.apiKey to its appId for submission
                                    // ALL_AVAILABLE_APPS should ideally have appId directly
                                    // For now, assuming appId can be derived or is present
                                    <option key={app.apiKey} value={app.appId || ALL_AVAILABLE_APPS.find(a=>a.apiKey === app.apiKey)?.appId}>
                                        {app.name}
                                    </option>
                                ))}
                            </select>
                            <small>Hold Ctrl (or Cmd on Mac) to select multiple apps.</small>
                        </div>
                        <button
                            onClick={handleSubmitAppAssignment}
                            disabled={isSubmitting || !selectedUser}
                            className="submit-assignment-button"
                        >
                            {isSubmitting ? 'Saving...' : 'Save App Assignments'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;