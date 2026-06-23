import { Routes, Route, Navigate } from 'react-router-dom';

// Fayllarning aniq nomlarini va kengaytmalarini (.jsx) qo'shib yozamiz:
import Login from '../pages/Login/Login.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import MapEditor from '../pages/MapEditor/MapEditor.jsx';

// Himoyalangan marshrut komponenti
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('access_token');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/map-editor"
                element={
                    <ProtectedRoute>
                        <MapEditor />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
};

export default AppRoutes;