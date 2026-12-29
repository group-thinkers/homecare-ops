'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import type { NavigationItem } from '../../crud-dashboard/navigation';

export default function MenuContent({
  navigation,
  onNavigate,
}: {
  navigation: NavigationItem[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const settingsIndex = navigation.findIndex(item => item.kind === 'header' && item.title === 'Settings');
  const primary = settingsIndex < 0 ? navigation : navigation.slice(0, settingsIndex);
  const secondary = settingsIndex < 0 ? [] : navigation.slice(settingsIndex);

  const renderItems = (items: NavigationItem[]) => (
    <List dense>
      {items.map(item => {
        if (item.kind !== 'page') return null;
        const selected = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <ListItem key={item.id} disablePadding sx={{ display: 'block' }}>
            <ListItemButton
              component={Link}
              href={item.href}
              prefetch={item.prefetch}
              selected={selected}
              aria-current={selected ? 'page' : undefined}
              onClick={onNavigate}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.title} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
      {renderItems(primary)}
      {renderItems(secondary)}
    </Stack>
  );
}
