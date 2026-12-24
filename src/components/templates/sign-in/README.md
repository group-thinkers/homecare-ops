# Sign-in template

MUI sign-in template, themed through `../shared-theme/AppTheme`.

```tsx
import SignIn from '@/components/templates/sign-in/SignIn';

<SignIn>{/* authentication form */}</SignIn>
```

The login and invitation pages use this layout with their own authentication handlers. The layout follows
the system color scheme. It is adapted from the [MUI sign-in template](https://mui.com/material-ui/getting-started/templates/sign-in/).

`components/ForgotPassword` is retained as a starting point for future password reset work. It is not connected
to authentication and must not be presented as a working reset flow.
