# Support CTA Button in Settings

## User Story

As a user, I want easy access to support from anywhere in the Settings page, so that I can get help when I need it without leaving the context I'm in.

## Overview

Add a persistent "Need Help?" or "Support" button that is accessible from all tabs within the Settings page. The button redirects users to the ticketing/support page or opens a support dialog.

## Acceptance Criteria

- ✅ "Need Help" button visible on all Settings tabs
- ✅ Button redirects to ticketing/support page
- ✅ Button consistently styled and positioned
- ✅ Button accessible via keyboard navigation
- ✅ Button has clear, action-oriented label
- ✅ Optional: Opens support dialog instead of navigation (if preferred)

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/settings/
└── components/
    ├── support-cta-button.tsx          # Main support button
    ├── support-dialog.tsx              # Optional: Support dialog
    └── quick-help-tooltip.tsx          # Optional: Context-sensitive help

app/_components/
└── support/
    ├── support-form.tsx                # Support request form (if dialog used)
    └── support-contact-info.tsx        # Contact information display
```

### Files to Modify

```
app/(pages)/(dashboard)/settings/
└── layout.tsx                          # Add support button to layout

app/_constants/
└── routes.ts                           # Add SUPPORT route constant
```

## Implementation Steps

### Step 1: Define Support Route

1. Open `app/_constants/routes.ts`
2. Add support route:
   ```typescript
   export const ROUTES = {
     // ... existing routes
     SUPPORT: "/support",
     TICKETING: "/ticketing",
   };
   ```
3. Decide on final support page location

### Step 2: Create Support CTA Button Component

1. Create `components/support-cta-button.tsx`
2. Implement button:

   ```typescript
   import { Button } from "@components/ui/button";
   import { HelpCircle, MessageSquare } from "lucide-react";
   import { useRouter } from "next/navigation";

   export function SupportCTAButton() {
     const router = useRouter();

     return (
       <Button
         variant="outline"
         onClick={() => router.push(ROUTES.SUPPORT)}
         className="flex items-center gap-2"
       >
         <HelpCircle className="h-4 w-4" />
         Need Help?
       </Button>
     );
   }
   ```

3. Make button style consistent across app
4. Add proper ARIA labels for accessibility

### Step 3: Position in Settings Layout

1. Open `app/(pages)/(dashboard)/settings/layout.tsx`
2. Options for positioning:
   - **Option A**: Top right corner (next to page title)
   - **Option B**: Bottom right corner (floating)
   - **Option C**: In sidebar/tabs area
3. Implement chosen positioning
4. Example for top right:

   ```typescript
   export default function SettingsLayout({ children }) {
     return (
       <div className="space-y-6">
         <div className="flex items-center justify-between">
           <div>
             <h1 className="text-3xl font-bold">Settings</h1>
             <p className="text-muted-foreground">
               Manage your account and project settings
             </p>
           </div>
           <SupportCTAButton />
         </div>

         {/* Tabs */}
         <SettingsTabs />

         {/* Content */}
         <div>{children}</div>
       </div>
     );
   }
   ```

### Step 4: Alternative - Floating Button

1. If floating button preferred:
   ```typescript
   export function FloatingSupportButton() {
     return (
       <div className="fixed bottom-6 right-6 z-50">
         <Button
           size="lg"
           className="rounded-full shadow-lg"
           onClick={() => router.push(ROUTES.SUPPORT)}
         >
           <MessageSquare className="h-5 w-5 mr-2" />
           Support
         </Button>
       </div>
     );
   }
   ```
2. Add to Settings layout
3. Ensure doesn't overlap with other content

### Step 5: Optional - Support Dialog

1. If support dialog preferred over navigation:
2. Create `components/support-dialog.tsx`:

   ```typescript
   import {
     Dialog,
     DialogContent,
     DialogHeader,
     DialogTitle,
   } from "@components/ui/dialog";

   export function SupportDialog({
     open,
     onOpenChange,
   }: {
     open: boolean;
     onOpenChange: (open: boolean) => void;
   }) {
     return (
       <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="max-w-2xl">
           <DialogHeader>
             <DialogTitle>How can we help you?</DialogTitle>
           </DialogHeader>

           {/* Support options */}
           <div className="space-y-4">
             {/* Quick links */}
             <QuickHelpLinks />

             {/* Contact form */}
             <SupportContactForm />

             {/* Contact information */}
             <SupportContactInfo />
           </div>
         </DialogContent>
       </Dialog>
     );
   }
   ```

3. Update button to open dialog:

   ```typescript
   export function SupportCTAButton() {
     const [dialogOpen, setDialogOpen] = useState(false);

     return (
       <>
         <Button onClick={() => setDialogOpen(true)}>
           <HelpCircle className="h-4 w-4 mr-2" />
           Need Help?
         </Button>

         <SupportDialog open={dialogOpen} onOpenChange={setDialogOpen} />
       </>
     );
   }
   ```

### Step 6: Create Support Contact Info Component

1. Create `app/_components/support/support-contact-info.tsx`
2. Display support channels:

   ```typescript
   export function SupportContactInfo() {
     return (
       <div className="space-y-3">
         <h3 className="font-semibold">Contact Us</h3>

         <div className="space-y-2">
           <ContactMethod
             icon={<Mail className="h-4 w-4" />}
             label="Email"
             value="support@scaleward.com"
             action="mailto:support@scaleward.com"
           />

           <ContactMethod
             icon={<MessageSquare className="h-4 w-4" />}
             label="Live Chat"
             value="Available 9am-6pm EST"
             action="/chat"
           />

           <ContactMethod
             icon={<Phone className="h-4 w-4" />}
             label="Phone"
             value="+1 (555) 123-4567"
             action="tel:+15551234567"
           />
         </div>
       </div>
     );
   }
   ```

### Step 7: Optional - Quick Help Links

1. Add context-sensitive help:

   ```typescript
   export function QuickHelpLinks() {
     return (
       <div className="grid gap-2">
         <HelpLink
           icon={<Book />}
           title="Documentation"
           description="Browse our comprehensive guides"
           href="/docs"
         />

         <HelpLink
           icon={<Video />}
           title="Video Tutorials"
           description="Watch step-by-step tutorials"
           href="/tutorials"
         />

         <HelpLink
           icon={<MessageCircle />}
           title="Community Forum"
           description="Get help from the community"
           href="/community"
         />
       </div>
     );
   }
   ```

### Step 8: Keyboard Accessibility

1. Ensure button is keyboard accessible
2. Add proper focus styles
3. Add keyboard shortcut (optional):

   ```typescript
   useEffect(() => {
     const handleKeyPress = (e: KeyboardEvent) => {
       // Ctrl/Cmd + /
       if ((e.ctrlKey || e.metaKey) && e.key === "/") {
         e.preventDefault();
         openSupport();
       }
     };

     window.addEventListener("keydown", handleKeyPress);
     return () => window.removeEventListener("keydown", handleKeyPress);
   }, []);
   ```

### Step 9: Mobile Responsiveness

1. Adjust button size for mobile
2. Position appropriately on small screens
3. Consider bottom sheet for mobile dialog
4. Test touch interactions

### Step 10: Testing

1. Test button appears on all Settings tabs
2. Test button navigates to support page
3. Test button styling is consistent
4. Test keyboard navigation
5. Test keyboard shortcut (if implemented)
6. Test accessibility with screen reader
7. Test mobile responsiveness
8. Test dialog (if implemented)
9. Test all contact methods work

## UI Variations

### Option A: Header Button

```
┌────────────────────────────────────────────────────────┐
│ Settings                           [Need Help?]         │
│ Manage your account and project settings               │
├────────────────────────────────────────────────────────┤
│ [Version Control] [Secrets] [Environments]             │
├────────────────────────────────────────────────────────┤
│ ... content ...                                        │
```

### Option B: Floating Button

```
┌────────────────────────────────────────────────────────┐
│ Settings                                                │
├────────────────────────────────────────────────────────┤
│ ... content ...                                        │
│                                                         │
│                                                         │
│                                          ┌───────────┐ │
│                                          │ 💬 Support│ │
│                                          └───────────┘ │
└────────────────────────────────────────────────────────┘
```

### Option C: Support Dialog

```
┌────────────────────────────────────┐
│ How can we help you?          [✕]  │
├────────────────────────────────────┤
│                                    │
│ Quick Help:                        │
│ ┌──────────────────────────────┐  │
│ │ 📚 Documentation             │  │
│ │ 🎥 Video Tutorials           │  │
│ │ 💬 Community Forum           │  │
│ └──────────────────────────────┘  │
│                                    │
│ Contact Us:                        │
│ ✉️  support@scaleward.com         │
│ 💬 Live Chat (9am-6pm EST)        │
│ 📞 +1 (555) 123-4567              │
│                                    │
└────────────────────────────────────┘
```

## Testing Checklist

- [ ] Support button renders on all Settings tabs
- [ ] Button displays on Version Control tab
- [ ] Button displays on Secrets tab
- [ ] Button displays on Environments tab
- [ ] Button displays on Profile tab
- [ ] Button displays on Billing tab
- [ ] Button click navigates to support page (or opens dialog)
- [ ] Button has correct styling
- [ ] Button has correct icon
- [ ] Button has correct label
- [ ] Button is keyboard accessible (Tab to focus)
- [ ] Button activates on Enter key
- [ ] Button has visible focus indicator
- [ ] Button has proper ARIA label
- [ ] Keyboard shortcut works (if implemented)
- [ ] Button responsive on mobile
- [ ] Button responsive on tablet
- [ ] Button responsive on desktop
- [ ] Button doesn't overlap with content
- [ ] Dialog opens correctly (if implemented)
- [ ] Dialog closes correctly (if implemented)
- [ ] Contact methods work correctly
- [ ] No console errors

## Design Considerations

- Make button easily discoverable but not distracting
- Use familiar support icon (❓, 💬, 🎧)
- Choose clear, action-oriented label
- Ensure sufficient color contrast
- Make clickable area large enough (44x44px minimum)
- Consider animation on hover for discoverability
- Match overall design system
- Don't block important content

## Accessibility Considerations

- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ Sufficient color contrast
- ✅ Focus visible on keyboard navigation
- ✅ ARIA labels present
- ✅ Touch target size (minimum 44x44px)
- ✅ No keyboard trap in dialog

## Dependencies on Other Tasks

- Depends on support/ticketing page existing (separate implementation)
- If support page doesn't exist, create placeholder or dialog

## Blocks Other Tasks

- None

## Estimated Complexity

**Low** - Simple button component with navigation or dialog. Very straightforward implementation.

## Future Enhancements (Not in Scope)

- Context-aware help (different help for each tab)
- Inline support chat widget
- AI-powered help suggestions
- Search documentation from button
- Ticket status tracking
- Support history
- Live chat integration
- Screen sharing capability
- Multi-language support options
