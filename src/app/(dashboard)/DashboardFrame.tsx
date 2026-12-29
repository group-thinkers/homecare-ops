'use client';

import * as React from 'react';
import PersonIcon from '@mui/icons-material/PersonRounded';
import HomeIcon from '@mui/icons-material/HomeRounded';
import LogoutIcon from '@mui/icons-material/LogoutRounded';
import CssBaseline from '@mui/material/CssBaseline';
import AccessibleIcon from '@mui/icons-material/AccessibleRounded';
import BadgeIcon from '@mui/icons-material/BadgeRounded';
import AccountBalanceIcon from '@mui/icons-material/AccountBalanceRounded';
import MedicalServicesIcon from '@mui/icons-material/MedicalServicesRounded';
import Box from '@mui/material/Box';

import SideMenu from '@/components/templates/dashboard/components/SideMenu';
import AppNavbar from '@/components/templates/dashboard/components/AppNavbar';
import NotificationsProvider from '@/components/templates/crud-dashboard/hooks/useNotifications/NotificationsProvider';
import DialogsProvider from '@/components/templates/crud-dashboard/hooks/useDialogs/DialogsProvider';
import type { NavigationItem } from '@/components/templates/crud-dashboard/navigation';

import AppTheme from '@/components/templates/shared-theme/AppTheme';
import {
  dataGridCustomizations,
  datePickersCustomizations,
  sidebarCustomizations,
  formInputCustomizations,
} from '@/components/templates/crud-dashboard/theme/customizations';
import { chartsCustomizations, treeViewCustomizations } from '@/components/templates/dashboard/theme/customizations';

const navigation: NavigationItem[] = [
  { kind: 'header', title: 'Navigation' },
  {
    kind: 'page',
    id: 'link',
    title: 'Home',
    icon: <HomeIcon />,
    href: '/dashboard',
  },
  {
    kind: 'page',
    id: 'patients',
    title: 'Patients',
    icon: <AccessibleIcon />,
    href: '/patients',
  },
  {
    kind: 'page',
    id: 'caregivers',
    title: 'Caregivers',
    icon: <BadgeIcon />,
    href: '/caregivers',
  },
  { kind: 'header', title: 'Settings' },
  {
    kind: 'page',
    id: 'user-settings',
    title: 'Users',
    icon: <PersonIcon />,
    href: '/settings/users',
  },
  {
    kind: 'page',
    id: 'payer-settings',
    title: 'Payers',
    icon: <AccountBalanceIcon />,
    href: '/settings/payers',
  },
  {
    kind: 'page',
    id: 'service-settings',
    title: 'Services',
    icon: <MedicalServicesIcon />,
    href: '/settings/services',
  },
  {
    kind: 'page',
    id: 'logout',
    title: 'Logout',
    icon: <LogoutIcon />,
    href: '/logout',
    prefetch: false,
  },
];

const themeComponents = {
  ...chartsCustomizations,
  ...treeViewCustomizations,
  ...dataGridCustomizations,
  ...datePickersCustomizations,
  ...sidebarCustomizations,
  ...formInputCustomizations,
};

export default function DashboardFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppTheme themeComponents={themeComponents}>
      <CssBaseline enableColorScheme />
      <NotificationsProvider>
        <DialogsProvider>
          <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
            <SideMenu navigation={navigation} />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <AppNavbar navigation={navigation} />
              <Box component="main" sx={{ minWidth: 0, py: 2 }}>
                {children}
              </Box>
            </Box>
          </Box>
        </DialogsProvider>
      </NotificationsProvider>
    </AppTheme>
  );
}