'use client';

import { useState } from 'react';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import CustomDatePicker from './CustomDatePicker';
import NavbarBreadcrumbs from './NavbarBreadcrumbs';
import MenuButton from './MenuButton';
import ColorModeIconDropdown from '../../shared-theme/ColorModeIconDropdown';

import Search from './Search';

export default function Header() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  return (
    <>
    <Stack
      direction="row"
      sx={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: { sm: '100%', md: '1700px' },
        pt: 1.5,
      }}
      spacing={2}
    >
      <NavbarBreadcrumbs />
      <Stack direction="row" sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
        <Search />
        <CustomDatePicker />
        <MenuButton aria-label="Open notifications" onClick={() => setNotificationsOpen(true)}>
          <NotificationsRoundedIcon />
        </MenuButton>
        <ColorModeIconDropdown />
      </Stack>
    </Stack>
    <Dialog open={notificationsOpen} onClose={() => setNotificationsOpen(false)} aria-labelledby="notifications-title">
      <DialogTitle id="notifications-title">Notifications</DialogTitle>
      <DialogContent>
        <DialogContentText>Notifications are not connected yet. No live notifications are available.</DialogContentText>
      </DialogContent>
      <DialogActions><Button onClick={() => setNotificationsOpen(false)}>Close</Button></DialogActions>
    </Dialog>
    </>
  );
}
