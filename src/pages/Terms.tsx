import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";

const Terms = () => {
  return (
    <Layout>
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <Badge className="bg-white/20 text-white mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-blue-100">Last updated: January 2024</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-gray">
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-6">
              By accessing and using the services of Mannava Consultancy, you agree to be bound by 
              these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-bold mb-4">2. Description of Services</h2>
            <p className="text-muted-foreground mb-6">
              Mannava Consultancy provides visa and immigration consulting services including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Student visa assistance</li>
              <li>Work and business visa services</li>
              <li>Tourist visa processing</li>
              <li>Immigration and PR consultation</li>
              <li>Document verification and attestation</li>
              <li>Visa extension and renewal services</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">3. Client Responsibilities</h2>
            <p className="text-muted-foreground mb-4">As a client, you agree to:</p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Provide accurate and complete information</li>
              <li>Submit genuine documents only</li>
              <li>Respond promptly to requests for additional information</li>
              <li>Pay fees as agreed upon</li>
              <li>Attend scheduled appointments and interviews</li>
              <li>Inform us of any changes to your circumstances</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">4. Service Fees and Payment</h2>
            <p className="text-muted-foreground mb-6">
              Our service fees are clearly communicated before engagement. Payment terms include:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Fees are non-refundable once services have commenced</li>
              <li>Government fees and third-party charges are separate</li>
              <li>Payment plans available for select packages</li>
              <li>All prices are in Indian Rupees (INR) unless otherwise stated</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">5. Refund Policy</h2>
            <p className="text-muted-foreground mb-6">
              Refunds are provided under the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Full refund if cancellation before service commencement (minus processing fee)</li>
              <li>Partial refund based on work completed if cancelled mid-process</li>
              <li>Premium package money-back guarantee applies only to service fees (not government fees)</li>
              <li>Refund requests must be made in writing within 30 days</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">6. No Guarantee of Visa Approval</h2>
            <p className="text-muted-foreground mb-6">
              <strong>Important:</strong> While we strive for the highest success rates, we cannot 
              guarantee visa approval. The final decision rests with the respective embassy/consulate 
              or immigration authority. Our fees cover consultation and application services, 
              not the visa outcome.
            </p>

            <h2 className="text-2xl font-bold mb-4">7. Confidentiality</h2>
            <p className="text-muted-foreground mb-6">
              We maintain strict confidentiality of all client information. Your personal data 
              is only shared with relevant authorities as required for visa processing. 
              Please refer to our Privacy Policy for detailed information.
            </p>

            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-6">
              Mannava Consultancy shall not be liable for:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Visa rejection by authorities</li>
              <li>Delays in government processing</li>
              <li>Changes in immigration laws or policies</li>
              <li>Losses arising from incorrect information provided by client</li>
              <li>Third-party service failures</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">9. Intellectual Property</h2>
            <p className="text-muted-foreground mb-6">
              All content on our website, including text, graphics, logos, and software, 
              is the property of Mannava Consultancy and protected by intellectual property laws. 
              Unauthorized use is prohibited.
            </p>

            <h2 className="text-2xl font-bold mb-4">10. Dispute Resolution</h2>
            <p className="text-muted-foreground mb-6">
              Any disputes arising from our services shall be resolved through:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6">
              <li>Initial attempt at amicable resolution</li>
              <li>Mediation if direct resolution fails</li>
              <li>Arbitration in Hyderabad, India under Indian Arbitration Act</li>
              <li>Courts of Hyderabad shall have exclusive jurisdiction</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">11. Modifications to Terms</h2>
            <p className="text-muted-foreground mb-6">
              We reserve the right to modify these terms at any time. Changes will be effective 
              upon posting on our website. Continued use of our services constitutes acceptance 
              of modified terms.
            </p>

            <h2 className="text-2xl font-bold mb-4">12. Contact Information</h2>
            <p className="text-muted-foreground mb-6">
              For questions about these Terms of Service, contact us at:
            </p>
            <p className="text-muted-foreground mb-2">
              <strong>Email:</strong> legal@mannavaconsultants.com
            </p>
            <p className="text-muted-foreground mb-2">
              <strong>Phone:</strong> +91 99512 61166
            </p>
            <p className="text-muted-foreground">
              <strong>Address:</strong> Mannava Consultancy, Hyderabad, Telangana, India
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
