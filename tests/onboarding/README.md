# Onboarding Tests

This directory contains comprehensive tests for all onboarding functionality across the application.

## Test Files

### `onboarding-basic.spec.ts` ✅

- **No authentication required**
- Tests route redirects for unauthenticated users
- Tests basic page structure and accessibility
- Currently **passing** and ready to use

### `onboarding.spec.ts`

- Tests the main onboarding page at `/onboarding`
- Tests AI chat interface functionality
- Tests onboarding status bar
- Tests sidebar visibility and navigation
- Requires authentication

### `onboarding-source-code.spec.ts`

- Tests the source code setup page at `/onboarding/source-code`
- Tests all three integration options:
  - Upload ZIP file
  - GitHub integration
  - Manual collaborator invitation
- Tests connection status and form interactions
- Requires authentication

### `onboarding-payment-method.spec.ts`

- Tests the payment method setup page at `/onboarding/payment-method`
- Tests Stripe payment form integration
- Tests loading and error states
- Tests payment setup flow
- Requires authentication

### `onboarding-flow.spec.ts`

- Integration tests for the complete onboarding flow
- Tests navigation between all onboarding pages
- Tests consistent state across pages
- Tests responsive design and error handling
- Requires authentication

## Running Tests

### Run all onboarding tests:

```bash
pnpm run test:e2e tests/onboarding/
```

### Run specific test files:

```bash
# Basic tests (no auth required)
pnpm run test:e2e tests/onboarding/onboarding-basic.spec.ts

# Main onboarding page
pnpm run test:e2e tests/onboarding/onboarding.spec.ts

# Source code setup
pnpm run test:e2e tests/onboarding/onboarding-source-code.spec.ts

# Payment method setup
pnpm run test:e2e tests/onboarding/onboarding-payment-method.spec.ts

# Complete flow integration
pnpm run test:e2e tests/onboarding/onboarding-flow.spec.ts
```

### Run by test pattern:

```bash
# Run all onboarding tests
pnpm run test:e2e --grep "Onboarding"

# Run only basic tests
pnpm run test:e2e --grep "Basic Tests"
```

## Test Coverage

- ✅ **Authentication & Authorization**: Proper redirects and access control
- ✅ **Page Rendering**: All onboarding pages load correctly
- ✅ **Navigation**: Flow between onboarding steps
- ✅ **UI Components**: Forms, buttons, status indicators
- ✅ **Integration Features**: GitHub, file upload, payment setup
- ✅ **Error Handling**: Graceful error states and recovery
- ✅ **Responsive Design**: Mobile and desktop compatibility
- ✅ **Data Loading**: Status information and progress tracking

## Notes

- Tests use flexible selectors to handle dynamic content
- Authenticated tests require a working auth flow
- All tests include proper error handling and fallbacks
- Tests work with the actual application branding ("Scaleward")
