import React from 'react';
import Navigation from './Navigation';
import Container from '@mui/material/Container';

const Layout = ({ children }) => {
  return (
    <>
      <Navigation />
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {children}
      </Container>
    </>
  );
};

export default Layout;