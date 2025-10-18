# Secrets Management via Bitwarden

## User Story

As a user, I want to share credentials and secrets securely with the development team via Bitwarden, so that sensitive information is never stored or transmitted insecurely.

## Overview

Implement Bitwarden integration for secure credential sharing. Users must share all credentials (API keys, passwords, tokens) through Bitwarden only. No manual entry via settings page is allowed, and Josh (AI Agent) cannot store any secrets or credentials.

## Acceptance Criteria

- ✅ Users share credentials via Bitwarden only
- ✅ No manual credential entry field in Settings page
- ✅ Info banner explains Bitwarden requirement
- ✅ Josh (AI) cannot store any secrets or credentials
- ✅ Bitwarden integration functional and secure
- ✅ Instructions provided for Bitwarden setup and sharing
- ✅ Link to Bitwarden documentation/guide
- ✅ Team receives secure access to shared credentials

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/settings/
├── secrets/
│   ├── page.tsx                        # Secrets Management page
│   └── components/
│       ├── bitwarden-info-banner.tsx   # Information banner
│       ├── bitwarden-setup-guide.tsx   # Setup instructions
│       ├── sharing-instructions.tsx    # How to share credentials
│       ├── bitwarden-connect-button.tsx # Optional: Bitwarden connection
│       └── secrets-best-practices.tsx  # Security best practices

app/_components/
└── docs/
    └── bitwarden-guide.mdx             # Comprehensive Bitwarden guide

app/ai-chat/
└── prompts/
    └── secrets-handling-prompts.ts     # Prompts to reject credential requests

app/api/bitwarden/
├── status/route.ts                     # Check Bitwarden connection status
└── webhook/route.ts                    # Handle Bitwarden webhooks (optional)
```

### Files to Modify

```
app/ai-chat/hooks/use-chat.ts           # Add credential detection and rejection
app/_constants/security.ts              # Add Bitwarden-related constants
```

### Database Changes

```sql
-- Track Bitwarden sharing status (optional)
CREATE TABLE IF NOT EXISTS bitwarden_sharing (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  vault_id VARCHAR(255), -- Bitwarden vault identifier (if applicable)
  shared_at TIMESTAMP DEFAULT NOW(),
  credentials_count INTEGER DEFAULT 0,
  last_updated_at TIMESTAMP,
  status VARCHAR(20) DEFAULT 'pending' -- 'pending', 'shared', 'verified'
);

-- Log when credentials are requested (for security audit)
CREATE TABLE IF NOT EXISTS credential_request_log (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  requested_for VARCHAR(255), -- e.g., "API Key", "Database Password"
  requested_via VARCHAR(50), -- 'chat', 'settings', 'api'
  rejected BOOLEAN DEFAULT TRUE,
  rejection_reason TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_bitwarden_sharing_user ON bitwarden_sharing(user_id);
CREATE INDEX IF NOT EXISTS idx_credential_log_user ON credential_request_log(user_id, created_at);
```

## Implementation Steps

### Step 1: Create Secrets Management Page

1. Create `app/(pages)/(dashboard)/settings/secrets/page.tsx`
2. Page layout:
   - Info banner at top (no manual entry allowed)
   - Bitwarden setup guide
   - Sharing instructions
   - Best practices section
   - Optional: Connection status (if Bitwarden API integration exists)
3. Use clear, educational tone

### Step 2: Create Info Banner Component

1. Create `components/bitwarden-info-banner.tsx`
2. Use shadcn/ui Alert component
3. Message:

   ```
   🔒 Security First: Credential Sharing via Bitwarden

   For your security and ours, all credentials, API keys, passwords,
   and sensitive information must be shared through Bitwarden.

   We do not accept credentials via:
   ❌ Chat messages
   ❌ Email
   ❌ Settings forms
   ❌ Direct file uploads

   ✅ Bitwarden only
   ```

4. Prominent placement at top of page
5. Include link to setup guide

### Step 3: Create Bitwarden Setup Guide

1. Create `components/bitwarden-setup-guide.tsx`
2. Step-by-step instructions:
   - **Step 1**: Create Bitwarden account (if needed)
   - **Step 2**: Install Bitwarden app/extension
   - **Step 3**: Create organization/vault
   - **Step 4**: Add team email for sharing
   - **Step 5**: Share credentials with team
3. Include screenshots or video (optional)
4. Use Accordion or tabs for steps
5. Link to official Bitwarden documentation

### Step 4: Create Sharing Instructions Component

1. Create `components/sharing-instructions.tsx`
2. Detailed instructions for sharing:

   ```
   How to Share Credentials:

   1. Log into your Bitwarden account
   2. Select the credential(s) you need to share
   3. Click "Share" and add our team email: team@scaleward.com
   4. Set appropriate permissions (read-only recommended)
   5. Notify us in chat that credentials are shared
   ```

3. Include team email prominently
4. Mention permission levels
5. Add troubleshooting section

### Step 5: Create Best Practices Component

1. Create `components/secrets-best-practices.tsx`
2. Security recommendations:
   - Use strong, unique passwords
   - Enable 2FA on Bitwarden
   - Regularly rotate credentials
   - Remove access when no longer needed
   - Never share master password
   - Use separate vaults for different projects
3. Use shadcn/ui Card with list format

### Step 6: Comprehensive Bitwarden Guide (Optional)

1. Create `app/_components/docs/bitwarden-guide.mdx`
2. Detailed guide covering:
   - Why Bitwarden?
   - Creating an account
   - Setting up organization
   - Creating vaults
   - Adding credentials
   - Sharing process
   - Managing shared items
   - Revoking access
   - Security best practices
3. Use MDX for rich formatting
4. Include images/diagrams

### Step 7: AI Chat - Credential Detection

1. Open `app/ai-chat/hooks/use-chat.ts`
2. Add pattern detection for credentials in messages:

   ```typescript
   const CREDENTIAL_PATTERNS = [
     /password/i,
     /api[_\s]?key/i,
     /secret/i,
     /token/i,
     /credentials?/i,
     /passphrase/i,
     /private[_\s]?key/i,
   ];

   function containsCredentials(message: string): boolean {
     return CREDENTIAL_PATTERNS.some((pattern) => pattern.test(message));
   }
   ```

3. If detected, block message and respond with Bitwarden reminder

### Step 8: AI Chat - Credential Rejection Prompts

1. Create `app/ai-chat/prompts/secrets-handling-prompts.ts`
2. Rejection responses:

   ```typescript
   export const CREDENTIAL_REJECTION_PROMPT = `
   ⚠️ Security Alert: I cannot accept credentials via chat.
   
   For your security, please share all credentials through Bitwarden only.
   
   To share credentials:
   1. Log into your Bitwarden account
   2. Share the item with: team@scaleward.com
   3. Let me know once it's shared
   
   I'll notify the team to access it securely.
   
   Never share passwords, API keys, or tokens directly in chat!
   `;
   ```

3. Firm but helpful tone
4. Always redirect to Bitwarden

### Step 9: Log Credential Requests

1. When credential pattern detected:
   - Log to credential_request_log table
   - Record user, what was requested, rejection reason
   - Use for security auditing
   - Alert admin if repeated attempts

### Step 10: Optional - Bitwarden Connection Status

1. If Bitwarden API integration is feasible:
   - Create `components/bitwarden-connect-button.tsx`
   - Allow users to verify Bitwarden sharing
   - Check if credentials are accessible by team
   - Display status: "Credentials Shared" or "Pending"
2. If not feasible, skip this step

### Step 11: Settings Tab Integration

1. Add "Secrets" or "Credentials" tab to Settings
2. Route to secrets management page
3. Show icon (🔒 or key icon)

### Step 12: Admin Access Documentation

1. Document how admins access shared credentials
2. Create internal guide for team
3. Establish process for accessing Bitwarden vault
4. Set up 2FA requirements for team access
5. Create access audit log

### Step 13: Testing

1. Test secrets management page displays correctly
2. Test info banner is prominent
3. Test setup guide is clear and complete
4. Test sharing instructions are accurate
5. Test AI detects credential patterns
6. Test AI rejects credential sharing attempts
7. Test credential request logging
8. Test links to Bitwarden documentation work
9. Test responsive design
10. Test accessibility

## Example AI Interactions

### User Attempts to Share Password

```
User: "Here's the database password: MyP@ssw0rd123"

Josh: "⚠️ Security Alert: I cannot accept credentials via chat.

       For your security, please share all credentials through Bitwarden only.

       To share credentials:
       1. Log into your Bitwarden account
       2. Share the item with: team@scaleward.com
       3. Let me know once it's shared

       Never share passwords, API keys, or tokens directly in chat!
       This message has not been stored for your protection."
```

### User Shares via Bitwarden

```
User: "I've shared the database credentials with you via Bitwarden"

Josh: "Perfect! Thank you for sharing securely through Bitwarden.
       I've notified the team that the credentials are available.
       They'll access them securely and begin setup shortly.

       Is there anything else you need help with?"
```

### User Asks About API Key

```
User: "How do I share my API key with you?"

Josh: "Great question! For security, all credentials must be shared
       via Bitwarden. Here's how:

       1. Log into your Bitwarden account
       2. Add your API key as a new item (if not already added)
       3. Share it with our team email: team@scaleward.com
       4. Set read-only permissions
       5. Let me know once it's shared!

       Never share API keys directly in chat, email, or forms.

       Need help setting up Bitwarden? Visit Settings > Secrets for a guide."
```

## Testing Checklist

- [ ] Secrets management page accessible from Settings
- [ ] Info banner displays prominently
- [ ] Banner message is clear and explains restrictions
- [ ] Setup guide displays complete steps
- [ ] Sharing instructions are clear
- [ ] Team email displayed correctly
- [ ] Best practices section is informative
- [ ] Links to Bitwarden documentation work
- [ ] AI detects "password" in messages
- [ ] AI detects "API key" in messages
- [ ] AI detects "secret" in messages
- [ ] AI detects "token" in messages
- [ ] AI rejects credential sharing with helpful message
- [ ] AI provides Bitwarden instructions
- [ ] Credential attempts are logged
- [ ] No credential entry fields exist in Settings
- [ ] Josh confirmation works when shared via Bitwarden
- [ ] Responsive design on all devices
- [ ] Accessibility standards met

## Design Considerations

- Make security message prominent but not alarming
- Use clear, simple language
- Provide step-by-step guidance
- Include visual aids (icons, colors)
- Make it easy to find team email for sharing
- Emphasize security benefits, not just restrictions
- Provide quick access to Bitwarden links
- Consider adding FAQ section

## Security Considerations

- ✅ No credential storage in application database
- ✅ No credential transmission via chat
- ✅ AI actively blocks credential sharing attempts
- ✅ Audit log for credential-related requests
- ✅ Clear user education about security
- ✅ Team access to Bitwarden requires 2FA
- ✅ Regular security audits of shared credentials
- ✅ Clear process for revoking access

## Dependencies on Other Tasks

- May be referenced in Epic 3.3 (Existing Project Handover)
- Independent implementation

## Blocks Other Tasks

- None

## Estimated Complexity

**Low-Medium** - Primarily informational page with AI prompt modifications. Complexity depends on whether Bitwarden API integration is implemented. Can start simple and enhance later.

## Future Enhancements (Not in Scope)

- Bitwarden API integration for status checking
- Automated credential verification
- In-app Bitwarden authentication
- Credential rotation reminders
- Integration with other secret managers (1Password, LastPass)
- Automated credential expiry notifications
- Credential usage tracking
- Multi-tenant vault management
