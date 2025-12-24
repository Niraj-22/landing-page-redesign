import { GlassmorphismNav } from "@/components/glassmorphism-nav";
import Aurora from "@/components/Aurora";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { AURORA_COLORS } from "@/lib/constants";

const blogPosts = [
  {
    title: "The Future of Cloud Computing in 2025",
    excerpt:
      "Explore emerging trends and technologies that will shape enterprise cloud strategies in the coming year.",
    date: "Jan 15, 2025",
    author: "John Smith",
    category: "Cloud Strategy",
  },
  {
    title: "AI-Powered Data Analytics: A Game Changer",
    excerpt:
      "Discover how AI and machine learning are transforming data analysis and business intelligence.",
    date: "Jan 10, 2025",
    author: "Sarah Johnson",
    category: "Data & AI",
  },
  {
    title: "DevOps Best Practices for Enterprise",
    excerpt:
      "Learn key strategies for implementing DevOps in large-scale enterprise environments.",
    date: "Jan 5, 2025",
    author: "Mike Davis",
    category: "DevOps",
  },
  {
    title: "Digital Transformation Success Stories",
    excerpt:
      "Real-world case studies of organizations that achieved remarkable results through digital transformation.",
    date: "Dec 28, 2024",
    author: "Emily Chen",
    category: "Digital Transformation",
  },
  {
    title: "Cybersecurity in the Cloud Era",
    excerpt:
      "Essential security practices and frameworks for protecting your cloud infrastructure.",
    date: "Dec 20, 2024",
    author: "Robert Wilson",
    category: "Security",
  },
  {
    title: "Scaling Your Startup with Cloud Infrastructure",
    excerpt:
      "How startups can leverage cloud services to scale rapidly without heavy capital investments.",
    date: "Dec 15, 2024",
    author: "Lisa Anderson",
    category: "Startup",
  },
];

export default function BlogsPage() {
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

          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="animate-fade-in-hero mb-16">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  Blog & Insights
                </h1>
                <p className="text-lg text-white/70 max-w-2xl">
                  Stay updated with the latest insights, trends, and best
                  practices in cloud computing and digital transformation.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <article
                    key={index}
                    className="p-6 rounded-xl border border-white/10 bg-linear-to-br from-white/5 to-white/[0.02] hover:border-white/20 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="inline-block px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-4">
                      {post.category}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-white/70 text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center gap-4 text-xs text-white/60">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User size={14} />
                          <span>{post.author}</span>
                        </div>
                      </div>
                      <span className="text-teal-400 group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
