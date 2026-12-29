import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';

export default function NavbarBreadcrumbs({ section = 'Home' }: { section?: string }) {
  return (
    <Breadcrumbs aria-label="breadcrumb" separator={<NavigateNextRoundedIcon fontSize="small" />}
      sx={{ my: 1 }}>
      <Typography variant="body1">Dashboard</Typography>
      <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 600 }}>{section}</Typography>
    </Breadcrumbs>
  );
}
