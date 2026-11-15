import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { PageHeader } from '@/components/PageHeader';

const LAST_UPDATED = 'November 2, 2026';

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Privacy Policy',
    description: 'How HABARI handles your information, including how our free tools, contact form and advertising work.',
  });

  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy Policy" description={`Last updated: ${LAST_UPDATED}`} />

      <article className="mx-auto max-w-3xl space-y-10 px-4 py-16 text-base leading-relaxed text-slate-700 sm:px-6">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Summary</h2>
          <p>
            HABARI is built to respect your privacy. Our tools run in your web browser, and the text or numbers you enter into them are not sent to
            our servers. This policy explains the limited information we do collect and how we use it.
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
            HABARI may display advertisements through Google AdSense. Google and its advertising partners may use cookies or similar technologies to serve, measure and personalise ads, subject to the choices available to visitors and applicable requirements. Before serving personalised ads to visitors in the European Economic Area, the United Kingdom or Switzerland, HABARI will use a Google-certified consent management platform (CMP) that integrates with the IAB Transparency and Consent Framework. Visitors can review the available consent choices when the message is shown and, where provided, reopen those choices using the site's privacy settings.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Third-party services</h2>
          <p>
            We use third-party services to host HABARI, deliver contact form messages through Web3Forms, load fonts and, if enabled, provide advertising through Google AdSense. These providers may process technical information such as browser or device data and information needed to deliver their services. Their own privacy policies explain their handling of that information.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Your choices</h2>
          <p>
            You can browse HABARI and use its own browser-based utilities without creating a HABARI account. External AI services may require separate accounts and have their own privacy settings. You may ask us to delete a message you sent through the contact form by contacting us through the same form. You can also control cookies through your browser settings and any consent controls provided on the site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-navy-900">Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. The date at the top of the page shows when it was last changed, and the latest version
            always applies.
          </p>
        </section>
      </article>
    </div>
  );
}
