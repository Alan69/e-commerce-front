import { Outlet } from 'react-router-dom';
import { Container, AppShell } from '@mantine/core';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../index.css';

export const RootLayout = () => {
  return (
    <AppShell
      header={{ height: 120 }}
      padding={0}
      styles={{
        main: {
          minHeight: '100vh',
          backgroundColor: '#f8f9fa'
        }
      }}
    >
      <AppShell.Header>
        <Header />
      </AppShell.Header>
      
      <AppShell.Main>
        <div style={{ 
          paddingTop: '2rem', 
          minHeight: 'calc(100vh - 120px)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ flex: 1 }}>
            <Outlet />
          </div>
          <Footer />
        </div>
      </AppShell.Main>
    </AppShell>
  );
};
