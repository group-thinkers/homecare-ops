# Sign-in template

MUI sign-in template, themed through `../shared-theme/AppTheme`.

```tsx
import SignIn from '@/components/templates/sign-in/SignIn';

<SignIn />
```

The color-mode control comes from `../shared-theme/ColorModeSelect`. The preview form does not submit
credentials and the social buttons show an alert; it is not connected to authentication. The login and
invitation pages reuse `components/AuthShell` with their own authentication handlers.
