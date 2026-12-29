'use client';

import type {} from '@mui/x-charts/themeAugmentation';
import type {} from '@mui/x-tree-view/themeAugmentation';
import Box from '@mui/material/Box';
import MainGrid from './components/MainGrid';
import Header from './components/Header';

export default function Dashboard() {
  return (
    <Box sx={{ mx: { xs: 2, md: 3 }, maxWidth: 1700 }}>
      <Header />
      <MainGrid />
    </Box>
  );
}
