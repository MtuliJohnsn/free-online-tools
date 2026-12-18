import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { Link } from '@/lib/router';
import { PageHeader } from '@/components/PageHeader';

const LAST_UPDATED = 'December 17, 2026';

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | HABARI',
    description: 'How HABARI handles your information, including browser-based tools, contact form submissions and advertising choices.',
  });

  return (
    <div className="habari-content-page">
      <PageHeader eyebrow="Legal" title="Privacy Policy" description={`Last updated: ${LAST_UPDATED}`} />

      <article className="habari-reading-paper habari-paper mx-auto my-8 max-w-3xl space-y-10 rounded-3xl p-5 text-base leading-8 text-slate-700 sm:my-12 sm:p-10">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Summary</h2>
          <p>
            HABARI aims to collect only the information needed to operate the website, respond to enquiries and support the services offered here. Many HABARI utilities process the values you enter directly in your browser. This policy explains what may be processed when you visit the site, use a tool, submit the contact form or follow a third-party link.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Information you give us</h2>
          <p>
            If you contact us by email or through the Contact Us form when available, we receive your contact details and the message you provide. The form, when configured, is delivered through Web3Forms; email is handled by our email service. We use this information to receive and respond to enquiries. We do not add you to a marketing list without your consent.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Tool data stays with you</h2>
          <p>
            Passwords, calculations, text and dates entered into HABARI’s own browser-based utilities are processed in your browser. HABARI does not receive or store that tool input. Closing or refreshing the page generally clears input. Flashcards, daily planner tasks, a weekly habit tracker, grocery lists and an online notepad can be saved explicitly in your browser’s local storage and restored there later. These tools provide controls to remove saved content, and clearing site data also removes it. Résumé drafts and basic arithmetic practice scores are not saved by HABARI; the adaptive math challenge saves completed-round best scores and unlocked levels locally, with a reset control. A résumé can be downloaded or printed using browser functions. QR code creation (including guest Wi-Fi credentials, public contact details and the optional centered company or personal name), PDF and Word document conversion, photo collage and signature creation process inputs, files or drawing data on the visitor’s device without uploading them to HABARI. These tools do not save their drafts automatically. Saved items are not synced across devices; avoid storing sensitive information on shared devices. If you follow a link to an external AI provider, any information you submit there is handled by that provider.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Local appearance and recent tools</h2>
          <p>
            Your selected website color and up to six recently opened HABARI utility pages are stored in your current browser for convenience. The recent-tool list contains only tool identifiers, not search terms, calculation inputs, files, or card contents. This preference and list are not sent to HABARI by this feature or synced across devices. Use Clear recent tools on the homepage to remove the list, or clear this site's browser data to reset the preferences.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Cookies and advertising</h2>
          <p>
            HABARI uses Google AdSense technology when advertising is enabled. Google and third-party vendors may use cookies, web beacons, IP addresses, device identifiers and similar technologies to serve and measure ads. Google and its partners may use cookies to serve ads based on previous visits to HABARI or other websites. Advertising availability and personalization depend on the site's configuration, applicable law and your consent choices.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Google advertising choices</h2>
          <p>Learn <a className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites or apps that use its services</a>. You can manage personalized advertising through <a className="underline" href="https://myadcenter.google.com/">Google My Ad Center</a> and review participating vendors' opt-out choices at <a className="underline" href="https://www.aboutads.info/choices/">AboutAds</a>. Where consent controls are available, use them to manage or withdraw your choices.</p>
          <p>For privacy questions or requests, use our <Link to="/contact" className="underline">contact page</Link>.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Third-party services</h2>
          <p>
            We rely on service providers to host and deliver HABARI, process contact form submissions through Web3Forms and load external resources where used. When a page loads third-party content or you follow an external link, that provider may receive technical information such as your IP address, browser type, device details and the page or resource requested. Third-party services operate under their own privacy notices and terms.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Your choices</h2>
          <p>
            You can use HABARI’s own browser-based utilities without creating a HABARI account. Avoid entering sensitive information into any website or external AI service unless you have reviewed how it handles that information. You can control cookies through your browser settings. If advertising is introduced, use the consent controls displayed on the site to manage the choices available in your region. To ask a question about information submitted through the contact form, contact us and include enough detail for us to identify the enquiry; do not send passwords or payment details.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Data security and retention</h2>
          <p>
            We use reasonable measures intended to protect information handled through the website. No internet transmission or storage system can be guaranteed to be completely secure. Contact-form messages may be retained for as long as reasonably needed to respond, maintain business records or address follow-up questions, subject to applicable requirements. Technical logs may be retained by the relevant service providers under their own policies.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The date at the top of the page shows when it was last changed, and the latest version always applies.
          </p>
        </section>
      </article>
    </div>
  );
}
