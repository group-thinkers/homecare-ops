import Drawer from '@mui/material/Drawer';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import OptionsMenu from './OptionsMenu';
import MenuContent from './MenuContent';
import type { NavigationItem } from '../../crud-dashboard/navigation';
import SitemarkIcon from '../../crud-dashboard/components/SitemarkIcon';
import Link from 'next/link';

export default function SideMenu({ navigation }: { navigation: NavigationItem[] }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        display: { xs: 'none', md: 'block' },
        '& .MuiDrawer-paper': { width: 240, bgcolor: 'background.paper' },
      }}
    >
      <Box sx={{ p: 1.5 }}>
        <Box component={Link} href="/dashboard" aria-label="Sitemark home" sx={{ display: 'inline-flex' }}>
          <Box role="img" aria-label="Sitemark"><SitemarkIcon /></Box>
        </Box>
      </Box>
      <Divider />
      <Box component="nav" aria-label="Main navigation"
        sx={{ overflow: 'auto', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <MenuContent navigation={navigation} />
      </Box>
      <Stack direction="row" sx={{ p: 2, gap: 1, alignItems: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
        <Avatar sx={{ width: 36, height: 36 }}><PersonRoundedIcon fontSize="small" /></Avatar>
        <Box sx={{ mr: 'auto' }}>
          <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px' }}>Account</Typography>
          <Typography variant="caption" color="text.secondary">Signed in</Typography>
        </Box>
        <OptionsMenu />
      </Stack>
    </Drawer>
  );
}
