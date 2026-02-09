import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AgeEntryScreen } from './screens/AgeEntryScreen';
import { SocialHubScreen } from './screens/SocialHubScreen';
import { AgeAnalysisScreen } from './screens/AgeAnalysisScreen';
import { MilestonesScreen } from './screens/MilestonesScreen';
import { UserData, Tab } from './types';

// Context to share user data across screens
interface AppContextType {
    userData: UserData;
    setUserData: React.Dispatch<React.SetStateAction<UserData>>;
}

const defaultDate = new Date(1996, 5, 16); // June 16, 1996 default
const AppContext = createContext<AppContextType>({
    userData: { birthDate: defaultDate, name: 'User' },
    setUserData: () => { },
});

export const useApp = () => useContext(AppContext);

// Bottom Navigation Component
const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Do not show bottom nav on the entry screen
    if (location.pathname === '/') return null;

    const getTabClass = (path: string) => {
        const isActive = location.pathname === path;
        return isActive ? "text-primary" : "text-slate-400";
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-[#101322]/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 flex justify-around items-center py-3 pb-6 z-50">
            <button
                onClick={() => navigate('/analysis')}
                className={`flex flex-col items-center gap-1 ${getTabClass('/analysis')}`}
            >
                <span className={`material-symbols-outlined ${location.pathname === '/analysis' ? 'filled' : ''}`}>calculate</span>
                <span className="text-[10px] font-bold uppercase">Calc</span>
            </button>
            <button
                onClick={() => navigate('/social')}
                className={`flex flex-col items-center gap-1 ${getTabClass('/social')}`}
            >
                <span className={`material-symbols-outlined ${location.pathname === '/social' ? 'filled' : ''}`}>group</span>
                <span className="text-[10px] font-bold uppercase">Social</span>
            </button>
            <button
                onClick={() => navigate('/milestones')}
                className={`flex flex-col items-center gap-1 ${getTabClass('/milestones')}`}
            >
                <span className={`material-symbols-outlined ${location.pathname === '/milestones' ? 'filled' : ''}`}>timeline</span>
                <span className="text-[10px] font-bold uppercase">Journey</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400">
                <span className="material-symbols-outlined">settings</span>
                <span className="text-[10px] font-bold uppercase">Settings</span>
            </button>
        </div>
    );
};

const AppContent = () => {
    return (
        <div className="font-display min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white pb-20">
            <Routes>
                <Route path="/" element={<AgeEntryScreen />} />
                <Route path="/analysis" element={<AgeAnalysisScreen />} />
                <Route path="/social" element={<SocialHubScreen />} />
                <Route path="/milestones" element={<MilestonesScreen />} />
            </Routes>
            <BottomNav />
        </div>
    );
};

export default function App() {
    const [userData, setUserData] = useState<UserData>(() => {
        try {
            const savedData = localStorage.getItem('age_tracker_user_data');
            if (savedData) {
                const parsed = JSON.parse(savedData);
                const date = new Date(parsed.birthDate);
                // Check if date is valid
                if (!isNaN(date.getTime())) {
                    return {
                        ...parsed,
                        birthDate: date
                    };
                }
            }
        } catch (e) {
            console.error("Failed to parse user data", e);
        }

        return {
            birthDate: defaultDate,
            name: 'Guest'
        };
    });

    React.useEffect(() => {
        localStorage.setItem('age_tracker_user_data', JSON.stringify(userData));
    }, [userData]);

    return (
        <AppContext.Provider value={{ userData, setUserData }}>
            <HashRouter>
                <AppContent />
            </HashRouter>
        </AppContext.Provider>
    );
}