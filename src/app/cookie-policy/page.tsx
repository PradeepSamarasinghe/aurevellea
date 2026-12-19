import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `Cookie Policy | ${siteConfig.brandName}`,
  description:
    "Learn about the cookies Aurevellea uses and how to manage your preferences.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <div className="pb-16 sm:pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy" },
        ])}
      />

      <section className="border-b border-border-subtle bg-ivory-soft py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Cookie Policy" },
            ]}
          />
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-rose">
            Legal &amp; Trust
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal text-dark-ink sm:text-5xl">
            Cookie Policy
          </h1>
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-dark-ink/75">
            Last Updated: December 2026
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8 border border-blush bg-ivory-soft p-5 text-sm text-warm-brown">
          <strong>Owner Notice:</strong> This Cookie Policy is a template.
          Review and customize it according to your actual cookie usage and
          jurisdiction requirements before public launch.
        </div>

        <div className="editorial-prose">
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files that are placed on your device when you
            visit a website. They are widely used to make websites work more
            efficiently and to provide information to website owners.
          </p>

          <h2>2. How We Use Cookies</h2>
          <p>
            {siteConfig.brandName} uses cookies for the following purposes:
          </p>

          <h3>Essential Cookies</h3>
          <p>
            These cookies are necessary for the website to function properly.
            They enable core functionality such as:
          </p>
          <ul>
            <li>Remembering your cookie preferences</li>
            <li>Maintaining your session while you browse</li>
            <li>Enabling secure areas of the site</li>
          </ul>
          <p>
            These cookies cannot be disabled without affecting the core
            functionality of the website.
          </p>

          <h3>Analytics Cookies</h3>
          <p>
            These cookies help us understand how visitors interact with our
            website by providing information about:
          </p>
          <ul>
            <li>Pages visited and time spent on pages</li>
            <li>Browser type and operating system</li>
            <li>Referring websites</li>
            <li>Geographic location (approximate)</li>
          </ul>
          <p>
            This information helps us improve our website content and user
            experience. We may use third-party analytics services such as Google
            Analytics to collect this information.
          </p>

          <h3>Marketing Cookies</h3>
          <p>
            These cookies may be used to track visitors across websites and
            deliver relevant advertisements. {siteConfig.brandName} may use
            marketing cookies to:
          </p>
          <ul>
            <li>Measure the effectiveness of advertising campaigns</li>
            <li>Personalize content based on your interests</li>
            <li>Retarget visitors with relevant content</li>
          </ul>

          <h2>3. Third-Party Cookies</h2>
          <p>
            {siteConfig.brandName} may allow third-party services to place
            cookies on your device through our website. These third parties may
            include:
          </p>
          <ul>
            <li>Analytics providers (e.g., Google Analytics)</li>
            <li>Social media platforms</li>
            <li>Advertising networks</li>
          </ul>
          <p>
            These third parties have their own privacy policies and cookie
            policies, and we encourage you to review them.
          </p>

          <h2>4. Managing Your Cookie Preferences</h2>
          <p>
            You can control and manage cookies in various ways. Please note that
            removing or blocking cookies may impact your user experience and
            certain parts of our website may no longer be fully accessible.
          </p>

          <h3>Browser Settings</h3>
          <p>
            Most web browsers allow you to control cookies through their
            settings. You can:
          </p>
          <ul>
            <li>Block all cookies</li>
            <li>Accept only first-party cookies</li>
            <li>Delete existing cookies</li>
            <li>Set notifications when cookies are set</li>
          </ul>
          <p>
            To manage cookies in your browser, refer to the help section of your
            specific browser:
          </p>
          <ul>
            <li>
              <strong>Chrome:</strong>{" "}
              <a
                href="https://support.google.com/chrome/answer/95647"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage cookies in Chrome
              </a>
            </li>
            <li>
              <strong>Safari:</strong>{" "}
              <a
                href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage cookies in Safari
              </a>
            </li>
            <li>
              <strong>Firefox:</strong>{" "}
              <a
                href="https://support.mozilla.org/en-US/kb/block-websites-storing-cookies-site-data"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage cookies in Firefox
              </a>
            </li>
            <li>
              <strong>Edge:</strong>{" "}
              <a
                href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage cookies in Edge
              </a>
            </li>
          </ul>

          <h2>5. Cookie Consent</h2>
          <p>
            {siteConfig.brandName} is committed to transparency regarding cookie
            usage. Depending on your location and applicable privacy laws, we may
            display a cookie consent banner that allows you to:
          </p>
          <ul>
            <li>Accept all cookies</li>
            <li>Reject non-essential cookies</li>
            <li>Manage your cookie preferences in detail</li>
          </ul>

          <h2>6. Updates to This Cookie Policy</h2>
          <p>
            We may update this Cookie Policy from time to time to reflect changes
            in our cookie practices or for legal reasons. We will notify you of
            any material changes by posting the updated policy on this page with
            an updated revision date.
          </p>

          <h2>7. Contact Us</h2>
          <p>
            If you have questions about this Cookie Policy or our use of
            cookies, please contact us through our{" "}
            <a href="/contact">Contact page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
