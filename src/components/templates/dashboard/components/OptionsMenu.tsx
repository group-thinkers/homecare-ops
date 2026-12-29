import { useState } from 'react';
import Link from 'next/link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded';
import MenuButton from './MenuButton';

export default function OptionsMenu() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  return (
    <>
      <MenuButton aria-label="Open account menu" aria-haspopup="menu"
        aria-expanded={Boolean(anchorEl)} onClick={event => setAnchorEl(event.currentTarget)}
        sx={{ borderColor: 'transparent' }}>
        <MoreVertRoundedIcon />
      </MenuButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}>
        <MenuItem component={Link} href="/logout" prefetch={false} onClick={() => setAnchorEl(null)}>
          <ListItemText>Logout</ListItemText>
          <ListItemIcon sx={{ ml: 2 }}><LogoutRoundedIcon fontSize="small" /></ListItemIcon>
        </MenuItem>
      </Menu>
    </>
  );
}
