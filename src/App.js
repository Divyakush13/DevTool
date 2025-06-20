// // // src/App.js (ZTool App)
// // import React from 'react';
// // import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'; // Added Navigate
// // import './App.css';
// // import Login from './Auth/pages/Login';
// // import Dashboard from './Dashboard/Dashboard';
// // import AssignAppsPage from '../src/AdminPanel/AssignAppsPage'; // Import the new page

// // // Helper to check if user is SUPER_ADMIN (can be moved to a utils file)
// // const isSuperAdmin = () => {
// //     const storedUserDetailsString = localStorage.getItem('loggedInUserDetails');
// //     if (!storedUserDetailsString) return false;
// //     try {
// //         const userDetails = JSON.parse(storedUserDetailsString);
// //         return userDetails.role && userDetails.role.name === 'SUPER_ADMIN';
// //     } catch {
// //         return false;
// //     }
// // };

// // // Protected Route Component for Super Admin
// // const SuperAdminRoute = ({ children }) => {
// //     if (!isSuperAdmin()) {
// //         // Redirect them to the dashboard or login if not super admin
// //         return <Navigate to="/dashboard" replace />;
// //     }
// //     return children;
// // };


// // function App() {
// //   return (
// //     <Router>
// //       <div className="App">
// //         <Routes>
// //           <Route path="/login" element={<Login />} />
// //           <Route path="/signup" element={<Login />} />
// //           <Route path="/dashboard" element={<Dashboard />} />

// //           {/* Protected Route for Assign Apps Page */}
// //           <Route
// //             path="/assign-apps"
// //             element={
// //               <SuperAdminRoute>
// //                 <AssignAppsPage />
// //               </SuperAdminRoute>
// //             }
// //           />

// //           <Route path="/" element={<Login />} />
// //           {/* You might want a 404 Not Found route here too */}
// //           {/* <Route path="*" element={<NotFoundPage />} /> */}
// //         </Routes>
// //       </div>
// //     </Router>
// //   );
// // }

// // export default App;



// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css'; // Ensure this file exists if you have global styles

// // Auth Pages
// import Login from './Auth/pages/Login'; // Assuming Login.js is here
// import ResetPassword from './Auth/pages/ResetPassword'; // Import the new ResetPassword page

// // Main Application Pages
// import Dashboard from './Dashboard/Dashboard'; // Assuming Dashboard.js is here

// // Admin Panel Pages
// import AssignAppsPage from '../src/AdminPanel/AssignAppsPage'; // Path seems a bit unusual, verify

// // --- Helper Functions (Consider moving to a utils/auth.js file) ---

// // Checks if a user is authenticated (has token and user details)
// const isAuthenticated = () => {
//     const token = localStorage.getItem('authToken'); // ZTool's token
//     const userDetails = localStorage.getItem('loggedInUserDetails'); // ZTool's user details
//     return token && userDetails;
// };

// // Helper to check if the authenticated user is SUPER_ADMIN
// const isUserSuperAdmin = () => {
//     if (!isAuthenticated()) return false; // Must be authenticated first
//     const storedUserDetailsString = localStorage.getItem('loggedInUserDetails');
//     if (!storedUserDetailsString) return false;
//     try {
//         const userDetails = JSON.parse(storedUserDetailsString);
//         // Adapt this check to how your role is structured
//         // e.g., userDetails.role?.name === 'SUPER_ADMIN' or userDetails.role === 'SUPER_ADMIN'
//         const roleName = userDetails.role?.name || userDetails.role;
//         return roleName && roleName.toUpperCase() === 'SUPER_ADMIN';
//     } catch (e) {
//         console.error("Error parsing userDetails for SUPER_ADMIN check:", e);
//         return false;
//     }
// };

// // --- Protected Route Components (Consider moving to a components/auth/ folder) ---

// // General Protected Route: Redirects to login if not authenticated
// const ProtectedRoute = ({ children }) => {
//     if (!isAuthenticated()) {
//         return <Navigate to="/login" replace />;
//     }
//     return children;
// };

// // Super Admin Protected Route: Redirects to dashboard if not SUPER_ADMIN
// const SuperAdminRoute = ({ children }) => {
//     // It implicitly uses ProtectedRoute's logic by being nested or assumes authentication happened
//     if (!isUserSuperAdmin()) {
//         // If not Super Admin, redirect them (e.g., to their dashboard or a "not authorized" page)
//         // Redirecting to /dashboard assumes non-admins still have a dashboard they can see.
//         // If not, redirect to /login or a specific unauthorized page.
//         return <Navigate to="/dashboard" replace />;
//     }
//     return children;
// };


// function App() {
//   return (
//     <Router>
//       <div className="App"> {/* Typically, App.css might have some global layout styles */}
//         <Routes>
//           {/* Public Routes - Accessible to everyone */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Login />} /> {/* Login component handles /signup via its internal activeTab state */}
//           <Route path="/forgot-password" element={<ResetPassword />} /> {/* ADDED THIS ROUTE */}
          
//           {/* Default route - Redirects to login or dashboard based on auth status */}
//           <Route 
//             path="/" 
//             element={isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} 
//           />

//           {/* Protected Routes - Require authentication */}
//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
          
//           {/* Super Admin Protected Route */}
//           <Route
//             path="/assign-apps"
//             element={
//               <ProtectedRoute> {/* Ensures user is logged in first */}
//                 <SuperAdminRoute> {/* Then checks if they are Super Admin */}
//                   <AssignAppsPage />
//                 </SuperAdminRoute>
//               </ProtectedRoute>
//             }
//           />

//           {/* Optional: 404 Not Found Route - Catches any undefined paths */}
//           {/* 
//           <Route path="*" element={
//             <div>
//               <h1>404 - Page Not Found</h1>
//               <Link to="/">Go Home</Link>
//             </div>
//           } /> 
//           */}
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;




import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import './App.css'; // Ensure this file exists if you have global styles

// Auth Pages
import Login from './Auth/pages/Login';
import ResetPassword from './Auth/pages/ResetPassword'; // Import the new ResetPassword page

// Main Application Pages
import Dashboard from './Dashboard/Dashboard';

// Admin Panel Pages
import AssignAppsPage from '../src/AdminPanel/AssignAppsPage';

// --- Helper Functions (Consider moving to a utils/auth.js file) ---

// Checks if a user is authenticated (has token and user details)
const isAuthenticated = () => {
    const token = localStorage.getItem('authToken');
    const userDetails = localStorage.getItem('loggedInUserDetails');
    return token && userDetails;
};

// Helper to check if the authenticated user is SUPER_ADMIN
const isUserSuperAdmin = () => {
    if (!isAuthenticated()) return false;
    const storedUserDetailsString = localStorage.getItem('loggedInUserDetails');
    if (!storedUserDetailsString) return false;
    try {
        const userDetails = JSON.parse(storedUserDetailsString);
        const roleName = userDetails.role?.name || userDetails.role;
        return roleName && roleName.toUpperCase() === 'SUPER_ADMIN';
    } catch (e) {
        console.error("Error parsing userDetails for SUPER_ADMIN check:", e);
        return false;
    }
};

// --- Protected Route Components (Consider moving to a components/auth/ folder) ---

// General Protected Route: Redirects to login if not authenticated
const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

// Super Admin Protected Route: Redirects to dashboard if not SUPER_ADMIN
const SuperAdminRoute = ({ children }) => {
    if (!isUserSuperAdmin()) {
        return <Navigate to="/dashboard" replace />;
    }
    return children;
};


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes - Accessible to everyone */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Login />} />
          
          {/* ========================================================== */}
          {/*          THIS IS THE ROUTE THAT WAS MISSING              */}
          {/* ========================================================== */}
          <Route path="/reset-password" element={<ResetPassword />} />
          
          
          {/* Default route - Redirects to login or dashboard based on auth status */}
          <Route 
            path="/" 
            element={isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} 
          />

          {/* Protected Routes - Require authentication */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          
          {/* Super Admin Protected Route */}
          <Route
            path="/assign-apps"
            element={
              <ProtectedRoute>
                <SuperAdminRoute>
                  <AssignAppsPage />
                </SuperAdminRoute>
              </ProtectedRoute>
            }
          />

          {/* Optional: 404 Not Found Route - Catches any undefined paths */}
          <Route path="*" element={
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <h1>404 - Page Not Found</h1>
              <Link to="/">Go Home</Link>
            </div>
          } /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;