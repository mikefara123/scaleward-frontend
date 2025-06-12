"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@components/ui";
import { cn } from "@lib/utils";

type CookiePolicyDialogProps = {
  children: React.ReactNode;
  className?: string;
};

export function CookiePolicyDialog({
  children,
  className,
}: CookiePolicyDialogProps) {
  return (
    <Dialog>
      <DialogTrigger className={cn("text-xs underline", className)}>
        {children}
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Cookie Policy</DialogTitle>
          <DialogDescription>
            Learn about how we use cookies and similar technologies on our
            website.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-sm">
          <section>
            <h3 className="font-semibold text-base mb-2">What are cookies?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Cookies are small text files that are stored on your device when
              you visit our website. They help us provide you with a better
              experience by remembering your preferences and understanding how
              you use our site.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-base mb-2">
              Types of cookies we use
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-1">Essential Cookies</h4>
                <p className="text-muted-foreground leading-relaxed">
                  These cookies are necessary for the website to function
                  properly. They enable core functionality such as security,
                  network management, and accessibility. These cookies cannot be
                  disabled.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-1">Performance Cookies</h4>
                <p className="text-muted-foreground leading-relaxed">
                  These cookies help us understand how visitors interact with
                  our website by collecting and reporting information
                  anonymously. This helps us improve our website&apos;s
                  performance and user experience.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-1">Functional Cookies</h4>
                <p className="text-muted-foreground leading-relaxed">
                  These cookies allow the website to remember choices you make
                  and provide enhanced, more personal features. They may be set
                  by us or by third-party providers whose services we have added
                  to our pages.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="font-semibold text-base mb-2">Managing cookies</h3>
            <p className="text-muted-foreground leading-relaxed mb-3">
              You can control and manage cookies in several ways:
            </p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
              <li>Use our cookie banner to accept or decline cookies</li>
              <li>Change your browser settings to block or delete cookies</li>
              <li>Use private/incognito browsing mode</li>
              <li>Install browser extensions that manage cookies</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-base mb-2">
              Third-party cookies
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              We may use third-party services that set their own cookies. These
              services help us analyze website traffic, provide social media
              features, and deliver targeted advertising. We do not control
              these third-party cookies.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-base mb-2">Cookie retention</h3>
            <p className="text-muted-foreground leading-relaxed">
              We retain cookies for different periods depending on their
              purpose:
            </p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 mt-2">
              <li>
                <strong>Session cookies:</strong> Deleted when you close your
                browser
              </li>
              <li>
                <strong>Persistent cookies:</strong> Remain for a set period (up
                to 6 months)
              </li>
              <li>
                <strong>Consent cookies:</strong> Stored until you change your
                preferences
              </li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-base mb-2">Contact us</h3>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about our use of cookies, please contact
              us at{" "}
              <a
                href="mailto:privacy@scaleward.io"
                className="text-primary hover:underline"
              >
                privacy@scaleward.io
              </a>
            </p>
          </section>

          <section className="text-xs text-muted-foreground border-t pt-4">
            <p>
              This cookie policy was last updated on{" "}
              {new Date().toLocaleDateString()}. We may update this policy from
              time to time to reflect changes in our practices or for other
              operational, legal, or regulatory reasons.
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
