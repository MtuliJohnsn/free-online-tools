import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { PageHeader } from '@/components/PageHeader';

const LAST_UPDATED = 'November 28, 2026';

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Policy | HABARI',
    description: 'How HABARI handles your information, including browser-based tools, contact form submissions and future advertising.',
  });

  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy Policy" description={`Last updated: ${LAST_UPDATED}`} />

      <article className="mx-auto max-w-3xl space-y-10 px-4 py-16 text-base leading-relaxed text-slate-700 sm:px-6">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Summary</h2>
          <p>
            HABARI aims to collect only the information needed to operate the website, respond to enquiries and support the services offered here. Many HABARI utilities process the values you enter directly in your browser. This policy explains what may be processed when you visit the site, use a tool, submit the contact form or follow a third-party link.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Information you give us</h2>
          <p>
            If you contact us using the Contact Us form, we collect the name, email address, subject and message you enter. The form is delivered through Web3Forms so that we can receive and respond to your enquiry. We do not add you to a marketing list without your consent.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Tool data stays with you</h2>
          <p>
            Passwords, calculations, text and dates entered into HABARI’s own browser-based utilities are processed in your browser. HABARI does not receive or store that tool input. Closing or refreshing the page generally clears the current input. If you follow a link to an external AI provider, any information you submit there is handled by that provider.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Cookies and advertising</h2>
          <p>
            Advertising through Google AdSense is currently disabled on HABARI, and the website does not load the AdSense advertising script while this setting remains off. If advertising is enabled in the future, Google and its advertising partners may use cookies, device identifiers or similar technologies to deliver ads, limit repeated ads and measure performance. Personalised advertising and related data processing will depend on applicable law and the choices visitors make through the consent controls provided on the site. We will configure the required consent-management controls and update this policy before enabling advertising. Visitors can also review Google’s advertising settings and privacy information for additional choices.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Third-party services</h2>
          <p>
            We rely on service providers to host and deliver HABARI, process contact form submissions through Web3Forms and load web fonts and movie poster images from TMDB. When a page loads third-party content or you follow an external link, that provider may receive technical information such as your IP address, browser type, device details and the page or resource requested. Third-party services operate under their own privacy notices and terms.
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
