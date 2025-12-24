import { GlassmorphismNav } from "@/components/glassmorphism-nav";
import Aurora from "@/components/Aurora";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowLeft, Code, Cloud, BarChart3, Share2, Users } from "lucide-react";
import { AURORA_COLORS } from "@/lib/constants";

const servicesDetail = [
  {
    title: "Digital Engineering",
    icon: Code,
    items: [
      "Web Development",
      "Mobile App Development",
      "Quality Engineering",
      "UI/UX Design",
      "Site Reliability Engineering",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: [
      "Cloud Strategy & Consulting",
      "Cloud Migration",
      "DevOps as a Service",
      "24x7 Managed Services",
      "Multi-Cloud Support (AWS, Azure, GCP)",
    ],
  },
  {
    title: "Data Analytics & AI",
    icon: BarChart3,
    items: [
      "Generative AI Solutions",
      "Data Engineering",
      "BI & Data Analysis",
      "Data Science",
      "Snowflake & Databricks Services",
    ],
  },
  {
    title: "Digital Marketing",
    icon: Share2,
    items: [
      "B2B Marketing",
      "Marketing Automation",
      "Video Production",
      "Social Media Marketing",
      "SEO Optimization",
    ],
  },
  {
    title: "Staffing & Recruiting",
    icon: Users,
    items: [
      "Executive Recruitment",
      "Technical Staffing",
      "Contract Staffing",
      "Permanent Placement",
      "Team Augmentation",
    ],
  },
  {
    title: "CX & Content",
    icon: Code,
    items: [
      "Adobe Experience Cloud",
      "Drupal Development & Consulting",
      "UI/UX Design",
      "Content Strategy",
      "Customer Journey Mapping",
    ],
  },
];

export default function ServicesPage() {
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

          <section className="py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="animate-fade-in-hero mb-16">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  Our Services
                </h1>
                <p className="text-lg text-white/70 max-w-2xl">
                  Comprehensive cloud and technology solutions designed to
                  transform your enterprise and drive growth.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {servicesDetail.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={index}
                      className="p-8 rounded-2xl border border-white/10 bg-linear-to-br from-white/5 to-white/[0.02] hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4 mb-6">
                        <div className="p-3 rounded-lg bg-linear-to-br from-teal-500 to-cyan-500 text-white">
                          <Icon size={28} />
                        </div>
                        <h2 className="text-2xl font-bold text-white mt-2">
                          {service.title}
                        </h2>
                      </div>
                      <ul className="space-y-3">
                        {service.items.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start text-white/70"
                          >
                            <span className="text-teal-400 mr-3 mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
