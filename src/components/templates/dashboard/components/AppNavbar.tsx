'use client';

import { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SideMenuMobile from './SideMenuMobile';
import type { NavigationItem } from '../../crud-dashboard/navigation';
import Box from '@mui/material/Box';
import SitemarkIcon from '../../crud-dashboard/components/SitemarkIcon';
import ColorModeIconDropdown from '../../shared-theme/ColorModeIconDropdown';

export default function AppNavbar({ navigation }: { navigation: NavigationItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Box sx={{ display: { xs: 'flex', md: 'none' }, p: 1.5, gap: 1, alignItems: 'center',
        borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Box role="img" aria-label="Sitemark" sx={{ mr: 'auto' }}><SitemarkIcon /></Box>
        <ColorModeIconDropdown />
        <IconButton
          aria-label="Open navigation"
          aria-expanded={open}
          aria-controls={open ? 'mobile-navigation' : undefined}
          onClick={() => setOpen(true)}
        >
          <MenuRoundedIcon />
        </IconButton>
      </Box>
      <SideMenuMobile open={open} onClose={() => setOpen(false)} navigation={navigation} />
    </>
  );
}
