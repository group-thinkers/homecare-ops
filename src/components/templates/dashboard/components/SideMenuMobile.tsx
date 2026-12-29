import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Avatar from '@mui/material/Avatar';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import Divider from '@mui/material/Divider';
import OptionsMenu from './OptionsMenu';
import MenuContent from './MenuContent';
import type { NavigationItem } from '../../crud-dashboard/navigation';
import SitemarkIcon from '../../crud-dashboard/components/SitemarkIcon';

export default function SideMenuMobile({
  open,
  onClose,
  navigation,
}: {
  open: boolean;
  onClose: () => void;
  navigation: NavigationItem[];
}) {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Stack sx={{ width: 280, maxWidth: '85vw', height: '100%' }}>
        <Stack direction="row" sx={{ p: 2, alignItems: 'center', justifyContent: 'space-between' }}>
          <Box role="img" aria-label="Sitemark"><SitemarkIcon /></Box>
          <IconButton aria-label="Close navigation" onClick={onClose}><CloseRoundedIcon /></IconButton>
        </Stack>
        <Divider />
        <Box component="nav" id="mobile-navigation" aria-label="Mobile navigation"
          sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <MenuContent navigation={navigation} onNavigate={onClose} />
        </Box>
        <Stack direction="row" sx={{ p: 2, gap: 1, alignItems: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
          <Avatar sx={{ width: 36, height: 36 }}><PersonRoundedIcon fontSize="small" /></Avatar>
          <Typography variant="body2" sx={{ mr: 'auto', fontWeight: 500 }}>Account</Typography>
          <OptionsMenu />
        </Stack>
      </Stack>
    </Drawer>
  );
}
