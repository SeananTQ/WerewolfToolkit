import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import DeploymentGuide from "@/pages/DeploymentGuide";
import WerewolfGame from "@/pages/WerewolfGame";
import { useState } from "react";
import { AuthContext } from "@/contexts/authContext";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { Toaster } from "sonner";

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const {
        theme,
        toggleTheme
    } = useTheme();

    const logout = () => {
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                setIsAuthenticated,
                logout
            }}>
            <div className={`min-h-screen ${theme}`}>
                {}
                <></>
                <Routes>
                    <Route path="/" element={<WerewolfGame />} />
                    <Route path="/deployment-guide" element={<DeploymentGuide />} />
                    <Route path="/timer" element={<Home />} />
                </Routes>
                <Toaster />
            </div>
        </AuthContext.Provider>
    );
}