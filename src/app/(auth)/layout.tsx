import type { ReactNode } from 'react'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AppRouterCacheProvider options={{ key: 'css' }}>{children}</AppRouterCacheProvider>
}
