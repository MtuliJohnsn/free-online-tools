import { ArrowRight, Heart, Lock, Zap } from 'lucide-react';
import { Link } from '@/lib/router';
import { useDocumentMeta } from '@/lib/useDocumentMeta';
import { PageHeader } from '@/components/PageHeader';

const VALUES = [
  {
    icon: Heart,
    title: 'Free for everyone',
    text: 'HABARI’s own browser-based utilities are free to use. External AI services in our directory may have their own account requirements, usage limits and paid plans.',
  },
  {
    icon: Lock,
    title: 'Private by design',
    text: 'Text and numbers entered into HABARI’s own browser-based tools are processed on your device. External AI providers handle information you submit to them under their own terms and privacy policies.',
  },
  {
    icon: Zap,
    title: 'Fast and simple',
    text: 'Tools have focused controls and worked examples, so you can check results without installing additional software.',
  },
];

export function AboutPage() {
  useDocumentMeta({
    title: 'About HABARI | Our Free Tools and Editorial Guides',
    description: 'Learn what HABARI offers, how our browser-based tools work, how we prepare practical guides and how to use online and AI services thoughtfully.',
  });

  return (
    <div className="habari-content-page">
      <PageHeader
        eyebrow="About us"
        title="Simple tools for everyday life"
        description="HABARI is a free collection of practical online tools. We build the calculators, converters and helpers that people reach for every day, and we aim to keep them useful, clearly explained and easy to use."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="habari-reading-paper habari-paper max-w-4xl space-y-6 rounded-3xl p-5 text-base leading-8 text-slate-700 sm:p-9 sm:text-lg">
          <h2 className="text-2xl font-bold text-navy-900">Why HABARI?</h2>
          <p>
            In Swahili, "habari" means news and is also the everyday greeting "how are you?". We chose the name because our goal is simple: give people
            helpful information and a friendly experience, without barriers.
          </p>
          <p>
            Many free tools are slow, cluttered or hidden behind sign-ups. HABARI is different. You open a tool, you use it, and you get on with your day.
          </p>
        </div>

        <div className="mt-12 max-w-4xl space-y-5 text-base leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-navy-900">What you can find on HABARI</h2>
          <p>
            HABARI brings together browser-based utilities for specific tasks: calculating percentages and loan estimates, checking dates and time zones, counting and formatting text, generating identifiers, and working with common data formats. Each utility is intended to make one task easier to complete without installing desktop software.
          </p>
          <p>
            HABARI also publishes independent guides to selected AI and online services. These guides explain what a service is designed to do, the tasks it may suit, a basic way to get started, and practical questions to consider before using it. Third-party services are operated by their own providers; they are not built or controlled by HABARI.
          </p>

          <h2 className="pt-3 text-2xl font-bold text-navy-900">How to choose and use a tool</h2>
          <p>
            Start with the task you need to complete rather than choosing a tool because it is popular. Read the description and instructions, check which inputs are required, and compare the result with the original information you entered. For estimates involving money, dates or eligibility, confirm the result with the relevant official provider or authority.
          </p>
          <p>
            For AI services, consider whether the service is suitable for your task, whether an account is required, and what the provider's current free-plan limits and data terms say. AI-generated content can contain errors, so verify important facts and review generated code before using it.
          </p>

          <h2 className="pt-3 text-2xl font-bold text-navy-900">Privacy, accuracy and limitations</h2>
          <p>
            HABARI's own browser-based utilities are designed to process the values you enter in your browser rather than send them to a HABARI account. Do not enter passwords, payment details or sensitive personal information into any online service unless you understand how that service handles it. When you follow a link to an external provider, that provider's privacy policy and terms apply.
          </p>
          <p>
            Results depend on the information and settings supplied. Calculators provide estimates, converters transform data according to their supported formats, and AI services can produce inaccurate or incomplete responses. HABARI's tools and guides are for general informational and practical use; they do not replace professional, legal, medical, financial or other authoritative advice.
          </p>

          <h2 className="pt-3 text-2xl font-bold text-navy-900">Editorial and correction standards</h2>
          <p>Our standard for a useful guide is a clear task, an explanation of the inputs, a reproducible example and an honest account of limitations. For example, a percentage calculation should distinguish a percentage of a value from a percentage change: 20% of 80 is 16, while an increase from 80 to 100 is 25%.</p>
          <p>When reporting an error, include the tool URL, non-sensitive sample inputs, the expected result and the actual result. Use our <Link to="/contact" className="underline text-primary-700">contact page</Link> to send a correction. Do not include passwords or private records.</p>
          <p>Third-party guides should distinguish provider claims from independently established facts. Advertising should not determine our tool calculations or be presented as a tool control.</p>
          <h3 className="pt-3 text-xl font-bold text-navy-900">HABARI Editorial Team</h3>
          <p>Our guides use the organizational byline HABARI Editorial Team. We do not claim individual degrees, professional licenses or provider certifications. Guide examples are fictional practice cases unless explicitly identified as an observed test. Source review identifies what a provider documents or reports; it is not a claim that the team personally used every service. We welcome corrections through our contact page.</p>
          <h3 className="pt-3 text-xl font-bold text-navy-900">How our learning guides are prepared</h3>
          <p>HABARI’s <Link to="/guides" className="font-semibold text-indigo-700 underline">learning guides</Link> use original fictional exercises, calculations readers can reproduce and relevant primary documentation. Source links identify what to consult. Examples are not claims of personal experience, certifications, or independent product testing. Drafts may use AI-assisted writing; the published guide must be checked against its sources and actual tool behavior. We do not assign personal credentials to an unnamed author.</p>
          <p>When reviewing a guide, distinguish a calculation from a measurement, identify the test inputs, document what a tool does not verify and record corrections accurately. If something is unclear or out of date, <Link to="/contact" className="underline text-primary-700">send HABARI a correction</Link> with enough information to reproduce it.</p>
          <h3 className="pt-3 text-xl font-bold text-navy-900">How to interpret our evidence</h3>
          <ul className="list-disc space-y-2 pl-6">
            <li><strong>Worked practice:</strong> use the example inputs and expected outputs to repeat the exercise. The interactive HABARI demonstrations execute our own tool logic; the static worksheets let you check a result independently.</li>
            <li><strong>Provider documentation:</strong> a source link and its review date describe the written guidance consulted, not a purchase, interview, account-level access or performance test of a third-party service.</li>
            <li><strong>Updates and corrections:</strong> automated link checks can flag unavailable or redirected documents. Some sites reject automated requests; a response code alone cannot establish that a source is accurate, current or permanently missing. Recheck the cited document, explain material changes, and verify the example against the new information.</li>
          </ul>
          <h2 className="pt-3 text-2xl font-bold text-navy-900">Keeping the information useful</h2>
          <p>
            Online services can change their features, prices, availability and account requirements. We aim to keep descriptions and instructions clear and useful, but details on third-party services may change after a guide is published. Check the provider's official website for current terms and pricing, and contact HABARI if you find a broken tool, outdated detail or an explanation that needs correction.
          </p>
          <p>
            HABARI is an independent website. Listing a third-party product or service does not mean that its provider endorses HABARI, and tool names and trademarks remain the property of their respective owners.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title} className="habari-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{value.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">Ready to get started?</h2>
            <p className="mt-2 text-primary-50">Explore our free online tools, or tell us what you would like us to build next.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/tools" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-primary-50">
              Explore tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="inline-flex items-center rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
