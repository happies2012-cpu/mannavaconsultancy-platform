import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";

const Privacy = () => {
  return (
    <Layout>
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-blue-100">Last updated: January 2024</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-gray">
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="text-muted-foreground mb-6">
              Mannava Consultancy ("we," "our," or "us") is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
              when you visit our website or use our visa and immigration consulting services.
            </p>

            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
            <p className="text-muted-foreground mb-4">We may collect the following personal information:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Name, email address, phone number</li>
              <li>Passport details and identification documents</li>
              <li>Educational and professional qualifications</li>
              <li>Financial information for visa applications</li>
              <li>Travel history and immigration records</li>
              <li>Payment information (processed securely through third-party providers)</li>
            </ul>

            <h3 className="text-xl font-semibold mb-2">Automatically Collected Information</h3>
            <p className="text-muted-foreground mb-6">
              When you visit our website, we automatically collect certain information including 
              your IP address, browser type, operating system, referring URLs, and usage data 
              through cookies and similar technologies.
            </p>

            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">We use the collected information to:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Provide visa and immigration consulting services</li>
              <li>Process your applications and documentation</li>
              <li>Communicate with you about your applications</li>
              <li>Improve our services and website functionality</li>
              <li>Comply with legal obligations</li>
              <li>Send promotional materials (with your consent)</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">4. Information Sharing</h2>
            <p className="text-muted-foreground mb-6">
              We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Government agencies and embassies (as required for visa processing)</li>
              <li>Third-party service providers (document verification, translations)</li>
              <li>Legal authorities (when required by law)</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              We never sell your personal information to third parties for marketing purposes.
            </p>

            <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
            <p className="text-muted-foreground mb-6">
              We implement appropriate technical and organizational measures to protect your personal 
              information against unauthorized access, alteration, disclosure, or destruction. 
              This includes encryption, secure servers, and access controls.
            </p>

            <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data (where applicable)</li>
              <li>Withdraw consent for marketing communications</li>
              <li>Lodge a complaint with supervisory authorities</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">7. Cookies</h2>
            <p className="text-muted-foreground mb-6">
              Our website uses cookies to enhance your browsing experience. You can control cookie 
              preferences through your browser settings. Disabling cookies may affect some website functionality.
            </p>

            <h2 className="text-2xl font-bold mb-4">8. Data Retention</h2>
            <p className="text-muted-foreground mb-6">
              We retain your personal information for as long as necessary to fulfill the purposes 
              outlined in this policy, comply with legal obligations, and resolve disputes. 
              Visa application records are typically retained for 7 years as per regulatory requirements.
            </p>

            <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
            <p className="text-muted-foreground mb-6">
              If you have questions about this Privacy Policy or wish to exercise your rights, contact us at:
            </p>
            <p className="text-muted-foreground mb-2">
              <strong>Email:</strong> privacy@mannavaconsultants.com
            </p>
            <p className="text-muted-foreground mb-2">
              <strong>Phone:</strong> +91 99512 61166
            </p>
            <p className="text-muted-foreground mb-6">
              <strong>Address:</strong> Mannava Consultancy, Hyderabad, Telangana, India
            </p>

            <h2 className="text-2xl font-bold mb-4">10. Changes to This Policy</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes 
              by posting the new policy on this page and updating the "Last updated" date.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
