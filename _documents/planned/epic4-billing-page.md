# Billing Page with Subscription Tiers

## User Story

As a user, I want to view subscription tiers, my current plan, available credits, and transaction history, so that I can understand my billing status and upgrade if needed.

## Overview

Implement a comprehensive Billing page that displays subscription tier options with upgrade CTAs, shows the current plan and status, displays available credits in real-time, and provides a complete credit transaction history.

## Acceptance Criteria

### Subscription Tiers Section

- ✅ Display all available subscription tiers
- ✅ Each tier shows:
  - Tier name
  - Features list
  - Pricing (monthly/yearly)
  - CTA button
- ✅ CTA buttons functional:
  - "Upgrade" button for lower tiers
  - "Contact Sales" button for enterprise
  - Redirects to Calendly or meeting setup

### Current Plan Section

- ✅ Display current subscription tier name
- ✅ Display subscription status (active/expired/cancelled)
- ✅ Display renewal/expiration date
- ✅ Show billing cycle (monthly/yearly)

### Credits Section

- ✅ Display available credits (real-time updates)
- ✅ Display total credits in plan
- ✅ Visual credit meter/gauge
- ✅ Credit usage percentage

### Transaction History

- ✅ Credit transaction table displays:
  - Date
  - Transaction type (purchase, usage, refund, bonus)
  - Amount (positive/negative)
  - Description
  - Balance after transaction
- ✅ Transaction table supports:
  - Pagination
  - Date range filtering
  - Sorting by date
  - Export (future enhancement)

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/billing/
├── page.tsx                            # Main billing page
├── components/
│   ├── subscription-tiers/
│   │   ├── subscription-tiers-section.tsx  # Tiers display section
│   │   ├── tier-card.tsx               # Individual tier card
│   │   ├── tier-features-list.tsx      # Features list component
│   │   └── tier-comparison.tsx         # Comparison table (optional)
│   ├── current-plan/
│   │   ├── current-plan-section.tsx    # Current plan display
│   │   ├── plan-status-badge.tsx       # Status badge component
│   │   └── renewal-info.tsx            # Renewal/expiry information
│   ├── credits/
│   │   ├── credits-overview.tsx        # Credits display section
│   │   ├── credit-meter.tsx            # Visual credit gauge
│   │   └── credit-stats.tsx            # Usage statistics
│   ├── transactions/
│   │   ├── transactions-section.tsx    # Transaction history section
│   │   ├── transaction-table.tsx       # Table component
│   │   ├── transaction-filters.tsx     # Date range and type filters
│   │   └── transaction-row.tsx         # Individual transaction row
│   └── upgrade/
│       ├── calendly-integration.tsx    # Calendly booking widget
│       └── upgrade-dialog.tsx          # Upgrade confirmation dialog

app/_hooks/
└── billing/
    ├── use-get-subscription-tiers.ts   # Fetch available tiers
    ├── use-get-current-plan.ts         # Fetch current subscription
    ├── use-get-credits.ts              # Fetch credit balance
    └── use-get-credit-transactions.ts  # Fetch transaction history

app/api/billing/
├── tiers/
│   └── route.ts                        # Get subscription tiers
├── current-plan/
│   └── route.ts                        # Get current subscription
├── credits/
│   ├── balance/route.ts                # Get credit balance
│   └── transactions/route.ts           # Get credit transactions
└── upgrade/
    └── route.ts                        # Initiate upgrade (redirect to Calendly)

app/_types/
└── billing.ts                          # Billing type definitions
```

### Files to Modify

```
app/_services/endpoints/billing.ts      # Add billing endpoints
app/_services/query-keys.ts             # Add billing query keys
app/_constants/routes.ts                # Add BILLING route constant
```

### Database Changes

```sql
-- Subscription tiers (admin-defined)
CREATE TABLE IF NOT EXISTS subscription_tiers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  credits_included INTEGER NOT NULL,
  price_monthly DECIMAL(10,2),
  price_yearly DECIMAL(10,2),
  features JSONB NOT NULL, -- Array of features
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  is_custom BOOLEAN DEFAULT FALSE, -- For enterprise/custom plans
  cta_text VARCHAR(50) DEFAULT 'Upgrade',
  cta_url VARCHAR(500), -- Calendly or other URL
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User subscriptions
CREATE TABLE IF NOT EXISTS user_subscriptions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  tier_id INTEGER REFERENCES subscription_tiers(id),
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'cancelled', 'expired', 'trial'
  billing_cycle VARCHAR(20), -- 'monthly', 'yearly'
  started_at TIMESTAMP DEFAULT NOW(),
  current_period_start TIMESTAMP,
  current_period_end TIMESTAMP,
  cancelled_at TIMESTAMP,
  trial_ends_at TIMESTAMP,
  stripe_subscription_id VARCHAR(255), -- If using Stripe
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Credit transactions
CREATE TABLE IF NOT EXISTS credit_transactions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL, -- Positive for additions, negative for usage
  transaction_type VARCHAR(50) NOT NULL, -- 'purchase', 'usage', 'refund', 'bonus', 'adjustment'
  description TEXT NOT NULL,
  reference_id INTEGER, -- Related request/task ID
  reference_type VARCHAR(50), -- 'request', 'task', 'subscription', etc.
  balance_after DECIMAL(10,2) NOT NULL,
  metadata JSONB, -- Additional transaction details
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_subscription_tiers_active ON subscription_tiers(is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user ON user_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_status ON user_subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user ON credit_transactions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_type ON credit_transactions(transaction_type);
```

## Implementation Steps

### Step 1: Create Type Definitions

1. Create `app/_types/billing.ts`:

   ```typescript
   export type SubscriptionTier = {
     id: number;
     name: string;
     slug: string;
     description: string;
     creditsIncluded: number;
     priceMonthly: number | null;
     priceYearly: number | null;
     features: string[];
     displayOrder: number;
     isActive: boolean;
     isCustom: boolean;
     ctaText: string;
     ctaUrl: string | null;
   };

   export type UserSubscription = {
     id: number;
     userId: number;
     tier: SubscriptionTier;
     status: "active" | "cancelled" | "expired" | "trial";
     billingCycle: "monthly" | "yearly";
     startedAt: Date;
     currentPeriodStart: Date;
     currentPeriodEnd: Date;
     cancelledAt: Date | null;
     trialEndsAt: Date | null;
   };

   export type CreditBalance = {
     available: number;
     total: number;
     used: number;
     percentage: number;
   };

   export type CreditTransaction = {
     id: number;
     amount: number;
     transactionType: "purchase" | "usage" | "refund" | "bonus" | "adjustment";
     description: string;
     referenceId: number | null;
     referenceType: string | null;
     balanceAfter: number;
     createdAt: Date;
   };
   ```

### Step 2: Create Database Migrations

1. Create migrations for all billing tables
2. Seed subscription tiers with example data
3. Run migrations

### Step 3: Create API Endpoints

#### Subscription Tiers API

1. Create `app/api/billing/tiers/route.ts`:
   ```typescript
   export async function GET() {
     const tiers = await prisma.subscriptionTier.findMany({
       where: { isActive: true },
       orderBy: { displayOrder: "asc" },
     });

     return NextResponse.json(tiers);
   }
   ```

#### Current Plan API

2. Create `app/api/billing/current-plan/route.ts`:
   ```typescript
   export async function GET(request: Request) {
     const session = await getServerSession();
     const subscription = await prisma.userSubscription.findFirst({
       where: { userId: session.user.id },
       include: { tier: true },
       orderBy: { createdAt: "desc" },
     });

     return NextResponse.json(subscription);
   }
   ```

#### Credits Balance API

3. Create `app/api/billing/credits/balance/route.ts`:
   ```typescript
   export async function GET(request: Request) {
     const session = await getServerSession();

     // Get latest transaction for current balance
     const latestTransaction = await prisma.creditTransaction.findFirst({
       where: { userId: session.user.id },
       orderBy: { createdAt: "desc" },
     });

     const available = latestTransaction?.balanceAfter || 0;

     // Get total from subscription
     const subscription = await prisma.userSubscription.findFirst({
       where: { userId: session.user.id },
       include: { tier: true },
     });

     const total = subscription?.tier.creditsIncluded || 0;
     const used = total - available;
     const percentage = (available / total) * 100;

     return NextResponse.json({
       available,
       total,
       used,
       percentage,
     });
   }
   ```

#### Credit Transactions API

4. Create `app/api/billing/credits/transactions/route.ts`:
   ```typescript
   export async function GET(request: Request) {
     const { searchParams } = new URL(request.url);
     const page = parseInt(searchParams.get("page") || "1");
     const pageSize = parseInt(searchParams.get("pageSize") || "20");
     const type = searchParams.get("type"); // Filter by type
     const from = searchParams.get("from"); // Date range
     const to = searchParams.get("to");

     const session = await getServerSession();

     const where = {
       userId: session.user.id,
       ...(type && { transactionType: type }),
       ...(from &&
         to && {
           createdAt: {
             gte: new Date(from),
             lte: new Date(to),
           },
         }),
     };

     const [transactions, total] = await Promise.all([
       prisma.creditTransaction.findMany({
         where,
         orderBy: { createdAt: "desc" },
         skip: (page - 1) * pageSize,
         take: pageSize,
       }),
       prisma.creditTransaction.count({ where }),
     ]);

     return NextResponse.json({
       transactions,
       pagination: {
         page,
         pageSize,
         total,
         totalPages: Math.ceil(total / pageSize),
       },
     });
   }
   ```

### Step 4: Create React Query Hooks

1. `use-get-subscription-tiers.ts`:

   ```typescript
   export function useGetSubscriptionTiers() {
     return useQuery({
       queryKey: queryKeys.billing.tiers(),
       queryFn: async () => {
         const { data } = await apiClient.get(billingEndpoints.tiers);
         return data as SubscriptionTier[];
       },
       staleTime: 10 * 60 * 1000, // 10 minutes
     });
   }
   ```

2. `use-get-current-plan.ts`:

   ```typescript
   export function useGetCurrentPlan() {
     return useQuery({
       queryKey: queryKeys.billing.currentPlan(),
       queryFn: async () => {
         const { data } = await apiClient.get(billingEndpoints.currentPlan);
         return data as UserSubscription;
       },
       staleTime: 2 * 60 * 1000, // 2 minutes
     });
   }
   ```

3. `use-get-credits.ts`:

   ```typescript
   export function useGetCredits() {
     return useQuery({
       queryKey: queryKeys.billing.credits(),
       queryFn: async () => {
         const { data } = await apiClient.get(billingEndpoints.creditsBalance);
         return data as CreditBalance;
       },
       refetchInterval: 30000, // Refetch every 30 seconds for real-time
       staleTime: 15000, // 15 seconds
     });
   }
   ```

4. `use-get-credit-transactions.ts`:
   ```typescript
   export function useGetCreditTransactions({
     page = 1,
     pageSize = 20,
     type,
     dateRange,
   }: TransactionFilters) {
     return useQuery({
       queryKey: queryKeys.billing.transactions({
         page,
         pageSize,
         type,
         dateRange,
       }),
       queryFn: async () => {
         const params = new URLSearchParams({
           page: page.toString(),
           pageSize: pageSize.toString(),
           ...(type && { type }),
           ...(dateRange?.from && { from: dateRange.from.toISOString() }),
           ...(dateRange?.to && { to: dateRange.to.toISOString() }),
         });

         const { data } = await apiClient.get(
           `${billingEndpoints.creditTransactions}?${params}`
         );
         return data;
       },
       staleTime: 60000, // 1 minute
     });
   }
   ```

### Step 5: Create Subscription Tier Card

1. Create `components/subscription-tiers/tier-card.tsx`:
   ```typescript
   export function TierCard({
     tier,
     isCurrentPlan,
   }: {
     tier: SubscriptionTier;
     isCurrentPlan: boolean;
   }) {
     return (
       <Card className={isCurrentPlan ? "border-primary" : ""}>
         {isCurrentPlan && <Badge>Current Plan</Badge>}

         <CardHeader>
           <CardTitle>{tier.name}</CardTitle>
           <CardDescription>{tier.description}</CardDescription>
         </CardHeader>

         <CardContent>
           {/* Pricing */}
           <div className="mb-4">
             {tier.priceMonthly && (
               <div>
                 <span className="text-3xl font-bold">
                   ${tier.priceMonthly}
                 </span>
                 <span className="text-muted-foreground">/month</span>
               </div>
             )}
             {tier.priceYearly && (
               <div className="text-sm text-muted-foreground">
                 ${tier.priceYearly}/year (save 20%)
               </div>
             )}
           </div>

           {/* Credits */}
           <div className="mb-4">
             <Badge variant="secondary">
               {tier.creditsIncluded} credits/month
             </Badge>
           </div>

           {/* Features */}
           <TierFeaturesList features={tier.features} />
         </CardContent>

         <CardFooter>
           {!isCurrentPlan && (
             <Button className="w-full" onClick={() => handleUpgrade(tier)}>
               {tier.ctaText}
             </Button>
           )}
         </CardFooter>
       </Card>
     );
   }
   ```

### Step 6: Create Current Plan Section

1. Create `components/current-plan/current-plan-section.tsx`:
   ```typescript
   export function CurrentPlanSection() {
     const { data: subscription, isLoading } = useGetCurrentPlan();

     if (isLoading) return <Skeleton />;
     if (!subscription) return <NoSubscriptionState />;

     return (
       <Card>
         <CardHeader>
           <CardTitle>Current Plan</CardTitle>
         </CardHeader>
         <CardContent>
           <div className="space-y-4">
             <div>
               <Label>Plan</Label>
               <div className="flex items-center gap-2">
                 <p className="text-2xl font-bold">{subscription.tier.name}</p>
                 <PlanStatusBadge status={subscription.status} />
               </div>
             </div>

             <div>
               <Label>Billing Cycle</Label>
               <p className="capitalize">{subscription.billingCycle}</p>
             </div>

             <RenewalInfo subscription={subscription} />
           </div>
         </CardContent>
       </Card>
     );
   }
   ```

### Step 7: Create Credits Overview

1. Create `components/credits/credits-overview.tsx`:

   ```typescript
   export function CreditsOverview() {
     const { data: credits, isLoading } = useGetCredits();

     if (isLoading) return <Skeleton />;

     return (
       <Card>
         <CardHeader>
           <CardTitle>Available Credits</CardTitle>
         </CardHeader>
         <CardContent>
           <div className="text-center mb-4">
             <p className="text-5xl font-bold">{credits.available}</p>
             <p className="text-muted-foreground">of {credits.total} credits</p>
           </div>

           <CreditMeter
             available={credits.available}
             total={credits.total}
             percentage={credits.percentage}
           />

           <CreditStats credits={credits} />
         </CardContent>
       </Card>
     );
   }
   ```

2. Create `components/credits/credit-meter.tsx`:
   ```typescript
   export function CreditMeter({
     available,
     total,
     percentage,
   }: {
     available: number;
     total: number;
     percentage: number;
   }) {
     const getColorClass = () => {
       if (percentage > 50) return "bg-green-500";
       if (percentage > 20) return "bg-yellow-500";
       return "bg-red-500";
     };

     return (
       <div className="space-y-2">
         <div className="flex justify-between text-sm">
           <span>Used: {total - available}</span>
           <span>{percentage.toFixed(1)}% remaining</span>
         </div>

         <Progress value={percentage} className={getColorClass()} />
       </div>
     );
   }
   ```

### Step 8: Create Transaction Table

1. Create `components/transactions/transaction-table.tsx`:
   ```typescript
   export function TransactionTable() {
     const [page, setPage] = useState(1);
     const [filters, setFilters] = useState<TransactionFilters>({});

     const { data, isLoading } = useGetCreditTransactions({
       page,
       pageSize: 20,
       ...filters,
     });

     if (isLoading) return <Skeleton />;

     return (
       <div className="space-y-4">
         <TransactionFilters filters={filters} onChange={setFilters} />

         <Table>
           <TableHeader>
             <TableRow>
               <TableHead>Date</TableHead>
               <TableHead>Type</TableHead>
               <TableHead>Description</TableHead>
               <TableHead className="text-right">Amount</TableHead>
               <TableHead className="text-right">Balance</TableHead>
             </TableRow>
           </TableHeader>
           <TableBody>
             {data.transactions.map((transaction) => (
               <TransactionRow key={transaction.id} transaction={transaction} />
             ))}
           </TableBody>
         </Table>

         <DataTablePagination
           page={page}
           totalPages={data.pagination.totalPages}
           onPageChange={setPage}
         />
       </div>
     );
   }
   ```

### Step 9: Create Calendly Integration

1. Create `components/upgrade/calendly-integration.tsx`:
   ```typescript
   export function CalendlyIntegration({ tier }: { tier: SubscriptionTier }) {
     const openCalendly = () => {
       if (tier.ctaUrl) {
         window.open(tier.ctaUrl, "_blank");
       } else {
         // Default Calendly URL
         window.open(
           "https://calendly.com/scaleward/upgrade-consultation",
           "_blank"
         );
       }
     };

     return (
       <Button onClick={openCalendly} className="w-full">
         {tier.ctaText || "Schedule Consultation"}
       </Button>
     );
   }
   ```

### Step 10: Create Main Billing Page

1. Create `app/(pages)/(dashboard)/billing/page.tsx`:
   ```typescript
   export default function BillingPage() {
     return (
       <div className="space-y-8">
         {/* Page Header */}
         <div>
           <h1 className="text-3xl font-bold">Billing & Subscription</h1>
           <p className="text-muted-foreground">
             Manage your subscription and track credit usage
           </p>
         </div>

         {/* Current Plan & Credits */}
         <div className="grid gap-6 md:grid-cols-2">
           <CurrentPlanSection />
           <CreditsOverview />
         </div>

         {/* Subscription Tiers */}
         <SubscriptionTiersSection />

         {/* Transaction History */}
         <TransactionsSection />
       </div>
     );
   }
   ```

### Step 11: Update Endpoints and Query Keys

1. Create/update endpoints
2. Add query keys
3. Export all properly

### Step 12: Testing

1. Test all sections render correctly
2. Test tier cards display
3. Test current plan displays
4. Test credit balance updates
5. Test transaction table
6. Test pagination
7. Test filtering
8. Test Calendly integration
9. Test responsive design
10. Test real-time credit updates

## UI Layout

```
┌────────────────────────────────────────────────────────┐
│ Billing & Subscription                                  │
│ Manage your subscription and track credit usage        │
├────────────────────────────────────────────────────────┤
│                                                         │
│ ┌────────────────────────┐ ┌────────────────────────┐ │
│ │ Current Plan           │ │ Available Credits      │ │
│ │                        │ │                        │ │
│ │ Professional    Active │ │       850              │ │
│ │ Monthly billing        │ │    of 1000 credits     │ │
│ │ Renews: Mar 15, 2024   │ │                        │ │
│ │                        │ │ [████████░░] 85%      │ │
│ └────────────────────────┘ └────────────────────────┘ │
│                                                         │
│ ┌─────────────────────────────────────────────────┐   │
│ │ Subscription Tiers                               │   │
│ │                                                  │   │
│ │ ┌──────────┐ ┌──────────┐ ┌──────────┐         │   │
│ │ │ Starter  │ │ Pro      │ │ Enterprise│        │   │
│ │ │ $49/mo   │ │ $99/mo   │ │ Custom    │        │   │
│ │ │ 500 cred │ │ 1000 cred│ │ Unlimited │        │   │
│ │ │[Upgrade] │ │[Current] │ │[Contact]  │        │   │
│ │ └──────────┘ └──────────┘ └──────────┘         │   │
│ └─────────────────────────────────────────────────┘   │
│                                                         │
│ ┌─────────────────────────────────────────────────┐   │
│ │ Credit Transaction History                       │   │
│ │                                                  │   │
│ │ [Filters: All Types ▼] [Date Range]            │   │
│ │                                                  │   │
│ │ Date       Type     Description      Amt Balance│   │
│ │ Jan 15  Purchase  Monthly credits   +1000  1000│   │
│ │ Jan 16  Usage     Login feature      -150   850│   │
│ │ Jan 17  Bonus     Referral bonus     +100   950│   │
│ │                                                  │   │
│ │                               [1] 2 3 ... 10 >  │   │
│ └─────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────┘
```

## Testing Checklist

- [ ] Billing page loads correctly
- [ ] Current plan section displays
- [ ] Plan name shows correctly
- [ ] Plan status badge displays
- [ ] Renewal date shows correctly
- [ ] Credits overview displays
- [ ] Available credits show correctly
- [ ] Credit meter displays
- [ ] Credit percentage calculates correctly
- [ ] Color coding works (green/yellow/red)
- [ ] Subscription tiers section displays
- [ ] All tiers render correctly
- [ ] Tier features list correctly
- [ ] Pricing displays correctly
- [ ] Current plan is highlighted
- [ ] Upgrade buttons work
- [ ] Contact Sales button works
- [ ] Calendly integration works
- [ ] Transaction table displays
- [ ] Transactions show correctly
- [ ] Transaction types format correctly
- [ ] Amounts show with correct sign (+/-)
- [ ] Balance column displays correctly
- [ ] Pagination works
- [ ] Filters work (type, date range)
- [ ] Sorting works
- [ ] Real-time credit updates work
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop

## Design Considerations

- Make current plan prominent
- Use color coding for credit levels
- Make upgrade path clear
- Transaction history should be scannable
- Use consistent currency formatting
- Show loading states for async data
- Provide empty states where appropriate
- Make CTAs prominent but not pushy

## Dependencies on Other Tasks

- Credit usage depends on request workflow (Epic 2)
- May integrate with header credit display (Epic 1)

## Blocks Other Tasks

- None

## Estimated Complexity

**High** - Multiple sections with real-time data, transaction history with filtering/pagination, Calendly integration, and comprehensive API endpoints. Significant complexity but well-structured.

## Future Enhancements (Not in Scope)

- Stripe payment integration
- Invoice generation and download
- Payment method management
- Automatic credit top-ups
- Usage predictions and alerts
- Subscription plan comparison tool
- Referral program integration
- Credit gifting/transfer
- Detailed usage analytics
- Custom reports export
