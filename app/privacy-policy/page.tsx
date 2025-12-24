import { GlassmorphismNav } from "@/components/glassmorphism-nav";
import Aurora from "@/components/Aurora";
import { Footer } from "@/components/footer";
import { AURORA_COLORS } from "@/lib/constants";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <main className="min-h-screen relative overflow-hidden">
        <div className="fixed inset-0 w-full h-full">
          <Aurora
            colorStops={AURORA_COLORS}
            amplitude={1.2}
            blend={0.6}
            speed={0.8}
          />
        </div>
        <div className="relative z-10">
          <GlassmorphismNav />

          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="animate-fade-in-hero mb-12">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  Privacy Policy
                </h1>
                <p className="text-white/70">Last updated: January 2025</p>
              </div>

              <div className="space-y-8 text-white/80">
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    1. Introduction
                  </h2>
                  <p>
                    CloudTech Solutions ("we", "us", "our", or "Company")
                    operates the website. This page informs you of our policies
                    regarding the collection, use, and disclosure of personal
                    data when you use our service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    2. Information Collection and Use
                  </h2>
                  <p className="mb-4">
                    We collect several different types of information for
                    various purposes to provide and improve our service to you:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>
                      Personal Data: Name, email address, phone number, company
                      information
                    </li>
                    <li>
                      Usage Data: Information about how you use our website
                    </li>
                    <li>
                      Cookies: To enhance user experience and website
                      functionality
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    3. Use of Data
                  </h2>
                  <p className="mb-4">
                    CloudTech Solutions uses the collected data for various
                    purposes:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-4">
                    <li>To provide and maintain our service</li>
                    <li>To notify you about changes to our service</li>
                    <li>
                      To allow you to participate in interactive features of our
                      service
                    </li>
                    <li>To provide customer support</li>
                    <li>To gather analysis or valuable information</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    4. Security of Data
                  </h2>
                  <p>
                    The security of your data is important to us but remember
                    that no method of transmission over the Internet or method
                    of electronic storage is 100% secure. While we strive to use
                    commercially acceptable means to protect your Personal Data,
                    we cannot guarantee its absolute security.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    5. Changes to This Privacy Policy
                  </h2>
                  <p>
                    We may update our Privacy Policy from time to time. We will
                    notify you of any changes by posting the new Privacy Policy
                    on this page and updating the "Last updated" date at the top
                    of this Privacy Policy.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    6. Contact Us
                  </h2>
                  <p>
                    If you have any questions about this Privacy Policy, please
                    contact us at:
                  </p>
                  <p className="mt-4 text-white/70">
                    Email: privacy@cloudtech.com
                    <br />
                    Address: Global Office Address
                    <br />
                    Phone: +1 (555) 123-4567
                  </p>
                </section>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
