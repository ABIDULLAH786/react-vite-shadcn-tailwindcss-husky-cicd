import { CONTAINER_GAP_STYLE } from '@/components/common/Container/Continer.styles.constants';
import { MainHeader } from '@/components/MainHeader';
import { useUserPreferences } from '@/store/useUserPreferences';
import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout: React.FC = () => {

    const theme = useUserPreferences((state) => state.theme);

    useEffect(() => {
        // KISS: Access the document root directly
        const root = window.document.documentElement;

        // Remove both to prevent class duplication
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
    }, [theme]);
    return (
        <div className={`flex flex-col ${CONTAINER_GAP_STYLE}`}>
            <MainHeader />
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;