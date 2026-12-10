import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const policySections = [
  {
    title: "1. Information Collection and Use",
    content: [
      {
        "paragraph": "We collect information to provide better services to all our users. The information we collect includes the following:",
        items: [
          "Your device's Internet Protocol address",
          "The pages of the Application that you visit, the time and date of your visit, the time spent on those pages",
          "The time spent on the Application",
          "your mobile operating system you use"
        ],
      }
    ],
  },
  {
    title: "2. Cookies and tracking technologies",
    content: [
      {
        "paragraph": "The Application or its third-party SDKs may use cookies, SDKs, pixels, and similar technologies to support functionality, analytics, or service delivery. Where required by applicable law, the Service Provider will obtain consent before using non-essential tracking technologies."
      }
    ],
  },
  {
    title: "3. Your Rights",
    content: [
      { 
        "paragraph": "You may request access to, correction of, or deletion of your personal data held by the Service Provider. To exercise these rights, or to withdraw consent where processing is based on consent, contact the Service Provider at support@digitalskies-tech.com.", 
      }
    ],
  },
  {
    title: "4. Your California privacy rights (CCPA/CPRA)",
    content: [
      { 
        "paragraph": "If you are a California resident, you have the right to know what personal information is collected, the right to delete personal information, the right to opt out of the sale or sharing of personal information, and the right to non-discrimination for exercising these rights. To exercise your CCPA/CPRA rights, contact the Service Provider at support@digitalskies-tech.com."
      },
      { 
        "paragraph": "The Service Provider may use the information you provide to send important information, required notices, and, where permitted by law, marketing communications."
      },
      { 
        "paragraph": "For a better experience while using the Application, the Service Provider may require you to provide certain personally identifiable information, including but not limited to Email, First Name. The information the Service Provider requests will be retained and used as described in this privacy policy."
      }
    ],
  },
  {
    title: "5. Third Party Access",
    content: [
      { 
        "paragraph": "Only aggregated, anonymized data is periodically transmitted to external services to aid the Service Provider in improving the Application and their service. The Service Provider may share your information with third parties in the ways that are described in this privacy statement."
      }
    ],
  },
  {
    title: "6. International Data Transfers",
    content: [
      { 
        "paragraph": "State whether the service is intended for children and explain how you handle information if you learn it has been collected from a child.",
        "items": [
          "Standard Contractual Clauses (SCCs) approved by the European Commission",
          "Adequacy decisions or other legally recognized transfer mechanisms",
          "Your consent, where required and legally permitted"
        ]
      },
      {
        "paragraph": "Data protection laws in other countries may differ from those in your jurisdiction. Where required by law, the Service Provider will apply appropriate safeguards and obtain any consent required for the transfer."
      },
      {
        "paragraph":"Please note that the Application utilizes third-party services that have their own Privacy Policy about handling data. Below are the links to the Privacy Policy of the third-party service providers used by the Application:",
        "items": [
          "https://firebase.google.com/support/privacy"
        ]
      },
      {
        "paragraph": "The Service Provider may disclose User Provided and Automatically Collected Information:",
        "items": [
          "as required by law, such as to comply with a subpoena, or similar legal process;",
          "when they believe in good faith that disclosure is necessary to protect their rights, protect your safety or the safety of others, investigate fraud, or respond to a government request;",
          "with their trusted services providers who work on their behalf, do not have an independent use of the information the Service Provider discloses to them, and have agreed to adhere to the rules set forth in this privacy statement."
        ]
      }
    ],
  },
  {
    title: "7. Opt-Out Rights",
    content: [
      { 
        "paragraph": "You can stop further collection of information from your mobile device by uninstalling the Application. Uninstalling will stop the Application from collecting data from your device, but it does not automatically delete information that has already been transmitted to the Service Provider or to third parties. To request deletion of your personal data, to withdraw consent, or to exercise any of your rights, contact the Service Provider at support@digitalskies-tech.com."
      }
    ],
  },
  {
    title: "8. Data Retention Policy",
    content: [
      { 
        "paragraph": "The Service Provider retains personal data based on its necessity for the stated purposes:",
        "items": [
          "User Provided Data: Retained for the duration of your use of the Application plus 12 months thereafter, unless longer retention is required by law",
          "Automatically Collected Data: Retained for up to 24 months from collection, unless longer retention is required for legal compliance",
          "Aggregated and Anonymized Data: Retained indefinitely as it no longer identifies you",
          "Data required for legal compliance: Retained as long as required by applicable law"
        ]
      },
      {
        "paragraph": "You may request deletion of your personal data, subject to any legal obligation to retain it. If you want the Service Provider to delete User Provided Data submitted through the Application, please contact them at support@digitalskies-tech.com. Please note that some User Provided Data may be required for the Application to function properly."
      }
    ],
  },
   {
    title: "9. Children",
    content: [
      { 
        "paragraph": "The Application is not intended for children under 18 years of age, or such higher age as required by applicable law. The Service Provider does not knowingly solicit data from children or market the Application to them.",
      },
      {
        "paragraph" : "Where parental or guardian consent is required under applicable law, the Application is not intended for use without that consent. The Service Provider does not knowingly collect personally identifiable information from children under 18 years of age in violation of applicable law. In the event the Service Provider discovers that a child has provided personal information, the Service Provider will immediately delete this from their servers. If you are a parent or guardian and you are aware that your child has provided the Service Provider with personal information, please contact the Service Provider (support@digitalskies-tech.com) so that they will be able to take the necessary actions."
      }
    ],
  },
  {
    title: "10. Security",
    content: [
      { 
        "paragraph": "The Service Provider is concerned about safeguarding the confidentiality of your information. The Service Provider provides physical, electronic, and procedural safeguards to protect information the Service Provider processes and maintains."
      }
    ],
  },
  {
    title: "11. Data Breach Notification",
    content: [
      { 
        "paragraph": "If a data breach occurs that affects your personal data, the Service Provider will notify you in accordance with applicable legal requirements, including, where required, providing information about the nature of the breach and the steps being taken to address it."
      }
    ],
  },
  {
    title: "12. Changes",
    content: [
      { 
        "paragraph": "The Service Provider may update this Privacy Policy from time to time. The Service Provider will notify you of material changes by posting the updated Privacy Policy with an effective date. Where required by law, the Service Provider will seek your consent to material changes before they take effect."
      },
      { 
        "paragraph": "Previous versions of this Privacy Policy will be maintained and made available upon request by contacting the Service Provider at support@digitalskies-tech.com."
      },
      {
        "paragraph":"This privacy policy is effective as of 2026-12-10"
      }
    ],
  },
  {
    title: "13. Your Consent",
    content: [
      { 
        "paragraph": "Where processing is based on consent, you provide that consent by affirmatively opting in to the relevant feature or action. You may withdraw consent at any time without affecting processing carried out before withdrawal. Processing based on other lawful bases is carried out as described above."
      }
    ],
  },
  {
    title: "14. Contact Us",
    content: [
      { 
        "paragraph": "If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at support@digitalskies-tech.com."
      }
    ],
  },
];

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background">
    <header className="border-b border-border bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3 text-foreground">
          <img
            src="/app_logo.png"
            alt=""
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="font-semibold">PO Expert Trader</span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </header>

    <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
          Legal
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-muted-foreground">Last updated: [December 2026]</p>
      </div>

      <div className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-5 md:p-6">
        <p className="font-semibold text-foreground">Starter template</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          This page is sample content to help you prepare your policy. Replace
          each prompt with details about your actual data practices and have the
          finished policy reviewed before publishing.
        </p>
      </div>

      <article className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10">
        <p className="mb-8 leading-7 text-muted-foreground">
          This Privacy Policy explains how [Company name] (“we,” “us,” or
          “our”) collects, uses, and protects information when you use [name of
          website, app, or service]. Update the bracketed text and sections
          below to reflect your practices.
        </p>
        <div className="space-y-8">
          {policySections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-foreground">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">
                {section.content.map((content) => (
                  <div key={content.paragraph}>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {content.paragraph}
                    </p>
                    {content.items && (
                      <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-muted-foreground">
                        {content.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>

    <Footer />
  </div>
);

export default PrivacyPolicy;
