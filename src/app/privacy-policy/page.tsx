import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: `Privacy Policy | ${siteConfig.brandName}`,
  description:
    "Learn how Aurevellea collects, uses, and protects your personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-16 sm:pb-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="border-b border-border-subtle bg-ivory-soft py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Privacy Policy" },
            ]}
          />
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-rose">
            Legal &amp; Trust
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal text-dark-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-dark-ink/75">
            Last Updated: December 2026
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8 border border-blush bg-ivory-soft p-5 text-sm text-warm-brown">
          <strong>Owner Notice:</strong> This Privacy Policy is a template.
          Review and customize it according to your actual data collection
          practices, jurisdiction, and applicable privacy laws before public
          launch.
        </div>

        <div className="editorial-prose">
          <h2>1. Introduction</h2>
          <p>
            {siteConfig.brandName} ("we," "our," or "us") respects your privacy
            and is committed to protecting your personal information. This
            Privacy Policy explains how we collect, use, and safeguard your data
            when you visit our website.
          </p>

          <h2>2. Information We Collect</h2>
          <h3>Information You Provide</h3>
          <p>
            We may collect information you voluntarily provide, such as:
          </p>
          <ul>
            <li>
              Contact information (name, email address) when you submit our
              contact form
            </li>
            <li>
              Newsletter subscription information (email address) if you choose
              to subscribe
            </li>
          </ul>

          <h3>Automatically Collected Information</h3>
          <p>
            When you visit {siteConfig.brandName}, we may automatically collect
            certain technical information, including:
          </p>
          <ul>
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>Referring website</li>
            <li>Pages visited and time spent on pages</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries via our contact form</li>
            <li>Send newsletter content if you have subscribed</li>
            <li>Improve our website content and user experience</li>
            <li>Analyze website traffic and usage patterns</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>4. Cookies and Tracking Technologies</h2>
          <p>
            {siteConfig.brandName} uses cookies and similar tracking technologies
            to enhance your browsing experience. Cookies are small text files
            stored on your device that help us understand how you use our site.
          </p>
          <p>
            For detailed information about the specific cookies we use and how
            to manage them, please refer to our{" "}
            <a href="/cookie-policy">Cookie Policy</a>.
          </p>

          <h2>5. Third-Party Services</h2>
          <p>
            We may use third-party services to help operate our website, such
            as:
          </p>
          <ul>
            <li>Analytics services (e.g., Google Analytics)</li>
            <li>Email marketing services (if applicable)</li>
            <li>Content delivery networks</li>
          </ul>
          <p>
            These third parties may have access to your information only to
            perform specific tasks on our behalf and are obligated not to
            disclose or use it for any other purpose.
          </p>

          <h2>6. Data Sharing and Disclosure</h2>
          <p>
            We do not sell, trade, or rent your personal identification
            information to others. We may share your information only in the
            following circumstances:
          </p>
          <ul>
            <li>
              With service providers who perform services on our behalf
            </li>
            <li>When required by law or to protect our rights</li>
            <li>With your consent for specific purposes</li>
          </ul>

          <h2>7. Data Security</h2>
          <p>
            We implement reasonable security measures to protect your personal
            information from unauthorized access, alteration, or destruction.
            However, no method of transmission over the internet is 100% secure,
            and we cannot guarantee absolute security.
          </p>

          <h2>8. Your Rights</h2>
          <p>
            Depending on your location, you may have the following rights
            regarding your personal information:
          </p>
          <ul>
            <li>Access to your personal information</li>
            <li>Correction of inaccurate information</li>
            <li>Deletion of your personal information</li>
            <li>Opt-out of marketing communications</li>
            <li>Data portability (where applicable)</li>
          </ul>
          <p>
            To exercise these rights, please contact us using the information
            provided in the Contact section below.
          </p>

          <h2>9. Children's Privacy</h2>
          <p>
            {siteConfig.brandName} is not intended for children under the age
            of 13. We do not knowingly collect personal information from
            children under 13. If you are a parent or guardian and believe your
            child has provided us with personal information, please contact us.
          </p>

          <h2>10. International Visitors</h2>
          <p>
            {siteConfig.brandName} is intended primarily for visitors in the{" "}
            {siteConfig.audienceRegion}. If you are visiting from outside this
            region, please be aware that your information may be transferred to
            and processed in countries with different data protection laws.
          </p>

          <h2>11. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any material changes by posting the new policy on this page
            with an updated revision date.
          </p>

          <h2>12. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data
            practices, please contact us through our{" "}
            <a href="/contact">Contact page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
