/**
 * Secrets Management Settings Page
 * Guides users to share credentials via Bitwarden
 */

import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { ExternalLink, KeyRound, Lock, Shield, Users } from "lucide-react";

export default function SecretsManagementPage() {
  return (
    <div className="space-y-6">
      {/* Main Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Secrets Management via Bitwarden</CardTitle>
              <CardDescription className="mt-1.5">
                Securely share credentials and sensitive information with your
                team
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Information Section */}
          <div className="rounded-lg border bg-muted/20 p-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">
                  Use Bitwarden for Credential Management
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For enhanced security, we use Bitwarden for managing and
                  sharing sensitive credentials within your organization.
                  Bitwarden provides enterprise-grade encryption and secure
                  sharing capabilities for your team&apos;s secrets.
                </p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-card p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500/10">
                  <KeyRound className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">Secure Storage</h4>
                  <p className="text-xs text-muted-foreground">
                    End-to-end encrypted credential storage
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-card p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-green-500/10">
                  <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">Team Sharing</h4>
                  <p className="text-xs text-muted-foreground">
                    Share credentials securely with team members
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-card p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-purple-500/10">
                  <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">Access Control</h4>
                  <p className="text-xs text-muted-foreground">
                    Granular permissions and audit logs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How to Use Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base">
              How to Share Credentials
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  1
                </div>
                <div>
                  <p className="text-sm font-medium">Access Bitwarden</p>
                  <p className="text-sm text-muted-foreground">
                    Log in to your organization&apos;s Bitwarden account
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  2
                </div>
                <div>
                  <p className="text-sm font-medium">
                    Create or Select Collection
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Use collections to organize credentials by project or team
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  3
                </div>
                <div>
                  <p className="text-sm font-medium">Add Credentials</p>
                  <p className="text-sm text-muted-foreground">
                    Store passwords, API keys, certificates, and other secrets
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  4
                </div>
                <div>
                  <p className="text-sm font-medium">Share with Team</p>
                  <p className="text-sm text-muted-foreground">
                    Grant access to specific team members or groups
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center justify-center pt-4">
            <Button size="lg" asChild>
              <a
                href="https://vault.bitwarden.com"
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <Lock className="h-4 w-4" />
                Open Bitwarden Vault
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Why Bitwarden?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <Shield className="h-4 w-4 shrink-0 text-primary mt-0.5" />
              <span>
                <strong className="text-foreground">
                  Enterprise-grade security:
                </strong>{" "}
                Zero-knowledge encryption ensures only authorized users can
                access secrets
              </span>
            </li>
            <li className="flex gap-2">
              <Shield className="h-4 w-4 shrink-0 text-primary mt-0.5" />
              <span>
                <strong className="text-foreground">Audit trails:</strong> Track
                who accessed which credentials and when
              </span>
            </li>
            <li className="flex gap-2">
              <Shield className="h-4 w-4 shrink-0 text-primary mt-0.5" />
              <span>
                <strong className="text-foreground">Compliance ready:</strong>{" "}
                Meets SOC 2 Type 2, GDPR, and other security standards
              </span>
            </li>
            <li className="flex gap-2">
              <Shield className="h-4 w-4 shrink-0 text-primary mt-0.5" />
              <span>
                <strong className="text-foreground">Easy rotation:</strong>{" "}
                Update credentials in one place and propagate changes to the
                entire team
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
