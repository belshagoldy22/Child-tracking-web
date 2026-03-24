import { createContext, useContext, useEffect, useState } from "react";

const AuthPermissionContext = createContext();

export function useAuthPermissionContext() {
    return useContext(AuthPermissionContext);
}

export function AuthPermissionProvider({ children }) {
    const [authInitial, setAuthInitial] = useState(!!localStorage.getItem("authToken"));

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        setAuthInitial(!!token);
    }, []);

    return (
        <AuthPermissionContext.Provider value={{ authInitial, setAuthInitial }}>
            {children}
        </AuthPermissionContext.Provider>
    );
}

export default AuthPermissionContext;
