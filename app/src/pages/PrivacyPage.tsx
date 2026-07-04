export default function PrivacyPage() {
  return (
    <div>
      <section className="relative py-16 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-white/70 text-sm">Last updated: January 2024</p>
        </div>
      </section>

      <section className="py-12 bg-[#F5F1EB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {[
            { title: "1. Introduction", text: "The Product Integrity Association of South Africa (PIASA) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services." },
            { title: "2. Information We Collect", text: "We collect personal information that you voluntarily provide when registering, reporting counterfeit products, contacting us, or participating in activities. This may include your name, email address, phone number, and location data. We also automatically collect certain information when you visit our website, such as your IP address, browser type, and usage patterns." },
            { title: "3. How We Use Your Information", text: "We use the information we collect to: process and investigate counterfeit reports; verify products and businesses; communicate with you about your reports and enquiries; improve our services and website; send you updates and alerts (with your consent); and comply with legal obligations." },
            { title: "4. Information Sharing", text: "We do not sell or rent your personal information. We may share information with: law enforcement agencies when required by law or to assist investigations; our partner organisations for counterfeit prevention purposes; and service providers who assist our operations (under strict confidentiality agreements)." },
            { title: "5. Data Security", text: "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments." },
            { title: "6. Your Rights", text: "Under the Protection of Personal Information Act (POPIA), you have the right to: access your personal information; request correction of inaccurate information; object to processing of your information; and request deletion of your information (subject to legal retention requirements)." },
            { title: "7. Cookies and Tracking", text: "We use cookies and similar technologies to enhance your browsing experience, analyse website traffic, and understand where our visitors come from. You can control cookie preferences through your browser settings." },
            { title: "8. Third-Party Links", text: "Our website may contain links to external sites. We are not responsible for the privacy practices or content of these third-party websites. We encourage you to review their privacy policies." },
            { title: "9. Children's Privacy", text: "Our services are not directed at children under 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately." },
            { title: "10. Changes to This Policy", text: "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated date. Continued use of our services after changes constitutes acceptance of the revised policy." },
            { title: "11. Contact Us", text: "If you have questions about this Privacy Policy or our data practices, please contact us at info@piasa.org.za or call +27 11 234 5678. You may also write to our Information Officer at 42 Mandela Drive, Sandton, Johannesburg, 2196." },
          ].map(section => (
            <div key={section.title}>
              <h2 className="text-lg font-bold text-slate-900 mb-2">{section.title}</h2>
              <p className="text-warm-500 text-sm leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
