import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { APIProvider } from '../Components/ContextAPI';
import Loading from '../Pages/Loading';

const ProtectedRoute = ({ children }) => {
    const { user, loading, setLoading } = useContext(APIProvider);
    const location = useLocation();

   
    if (loading) {
        return <div className="max-w-full md:max-w-5xl lg:max-w-7xl mx-auto">
            <Loading></Loading>
        </div>
    }
     if(!user) {
        setLoading(false);
        return <Navigate state={location?.pathname} to="/login"></Navigate>
    }

    return (
        <div>
            {children}
        </div>
    );
};

export default ProtectedRoute;