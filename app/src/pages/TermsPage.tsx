export default function TermsPage() {
  return (
    <div>
      <section className="relative py-16 bg-gradient-to-br from-[#1B2D4F] to-[#243B5D]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-white/70 text-sm">Last updated: January 2024</p>
        </div>
      </section>

      <section className="py-12 bg-[#F5F1EB]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {[
            { title: "1. Acceptance of Terms", text: "By accessing and using the Product Integrity Association of South Africa (PIASA) website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services." },
            { title: "2. Use of Services", text: "PIASA provides tools for reporting counterfeit products, verifying product authenticity, and accessing consumer education resources. You agree to use these services only for lawful purposes and in accordance with these terms. You may not use our services to submit false reports, harass individuals, or engage in any activity that violates South African law." },
            { title: "3. User Accounts", text: "Some features may require registration. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorised use of your account." },
            { title: "4. Content Submission", text: "When you submit reports, photos, or other content to PIASA, you grant us a non-exclusive, royalty-free licence to use, reproduce, and distribute that content for the purposes of investigating counterfeit activities and protecting consumers. You represent that you have the right to submit such content and that it does not violate any third-party rights." },
            { title: "5. Intellectual Property", text: "All content on the PIASA website, including text, graphics, logos, and software, is the property of PIASA or its licensors and is protected by South African and international copyright, trademark, and other intellectual property laws. You may not reproduce, modify, or distribute our content without prior written permission." },
            { title: "6. Disclaimer of Warranties", text: "PIASA provides its services on an 'as is' and 'as available' basis. While we strive for accuracy, we do not warrant that our product verification results are 100% accurate or complete. We rely on information from manufacturers, retailers, and other sources that may change. Always exercise your own judgment when making purchasing decisions." },
            { title: "7. Limitation of Liability", text: "To the maximum extent permitted by law, PIASA shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. This includes damages for loss of profits, data, or other intangible losses." },
            { title: "8. Indemnification", text: "You agree to indemnify and hold harmless PIASA, its directors, employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising from your use of our services, your violation of these terms, or your violation of any rights of a third party." },
            { title: "9. Governing Law", text: "These Terms of Service shall be governed by and construed in accordance with the laws of the Republic of South Africa. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the South African courts." },
            { title: "10. Changes to Terms", text: "PIASA reserves the right to modify these terms at any time. We will notify users of significant changes by posting a notice on our website. Continued use of our services after changes constitutes acceptance of the revised terms." },
            { title: "11. Contact Information", text: "For questions about these Terms of Service, please contact us at info@piasa.org.za, call +27 11 234 5678, or write to 42 Mandela Drive, Sandton, Johannesburg, 2196." },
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
