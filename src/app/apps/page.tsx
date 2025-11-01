"use client";

import Link from "next/link";
import Footer from "@/components/Footer";
import { 
  TbBrandYoutube, 
  TbBrandInstagram, 
  TbBrandTiktok,
  TbSparkles,
  TbBrandX,
  TbBrandLinkedin,
  TbBrandFacebook,
  TbBrandPinterest,
  TbArrowRight,
  TbFileText,
  TbMail,
  TbHash,
  TbSearch,
  TbCalendar,
  TbMessageCircle,
  TbVideo,
  TbShoppingBag,
  TbBolt,
  TbChartBar,
  TbMicrophone,
  TbPhoto,
  TbEdit
} from "react-icons/tb";

export default function AppsPage() {
  const aiTools = [
    {
      id: "ai-generator",
      title: "AI Generator",
      description: "Name, bio, thumbnail, and post generators for YouTube, Instagram, TikTok",
      icon: TbSparkles,
      iconColor: "bg-blue-500",
      iconBg: "bg-blue-500/20",
      available: true,
      href: "/ai-generator"
    },
    {
      id: "youtube-tools",
      title: "YouTube Tools",
      description: "Thumbnails, titles, descriptions",
      icon: TbBrandYoutube,
      iconColor: "bg-red-500",
      iconBg: "bg-red-500/20",
      available: false
    },
    {
      id: "instagram-tools",
      title: "Instagram Tools",
      description: "Captions, bios, hashtags",
      icon: TbBrandInstagram,
      iconColor: "bg-purple-500",
      iconBg: "bg-purple-500/20",
      available: false
    },
    {
      id: "tiktok-tools",
      title: "TikTok Tools",
      description: "Viral posts, trends, content ideas",
      icon: TbBrandTiktok,
      iconColor: "bg-black dark:bg-white",
      iconBg: "bg-black/20 dark:bg-white/20",
      available: false
    },
    {
      id: "twitter-tools",
      title: "X (Twitter) Tools",
      description: "Viral posts, threads, replies",
      icon: TbBrandX,
      iconColor: "bg-white dark:bg-black",
      iconBg: "bg-white/20 dark:bg-black/20",
      available: false
    },
    {
      id: "linkedin-tools",
      title: "LinkedIn Tools",
      description: "Professional posts, articles, networking",
      icon: TbBrandLinkedin,
      iconColor: "bg-blue-600",
      iconBg: "bg-blue-600/20",
      available: false
    },
    {
      id: "facebook-tools",
      title: "Facebook Tools",
      description: "Engaging posts, ads, content",
      icon: TbBrandFacebook,
      iconColor: "bg-blue-700",
      iconBg: "bg-blue-700/20",
      available: false
    },
    {
      id: "pinterest-tools",
      title: "Pinterest Tools",
      description: "Pin descriptions, board ideas, SEO",
      icon: TbBrandPinterest,
      iconColor: "bg-red-600",
      iconBg: "bg-red-600/20",
      available: false
    },
    {
      id: "blog-post-generator",
      title: "Blog Post Generator",
      description: "SEO-optimized articles and blog content",
      icon: TbFileText,
      iconColor: "bg-green-500",
      iconBg: "bg-green-500/20",
      available: false
    },
    {
      id: "email-subject-generator",
      title: "Email Subject Generator",
      description: "Attention-grabbing email subject lines",
      icon: TbMail,
      iconColor: "bg-yellow-500",
      iconBg: "bg-yellow-500/20",
      available: false
    },
    {
      id: "hashtag-generator",
      title: "Hashtag Generator",
      description: "Trending and relevant hashtags for all platforms",
      icon: TbHash,
      iconColor: "bg-pink-500",
      iconBg: "bg-pink-500/20",
      available: false
    },
    {
      id: "seo-title-generator",
      title: "SEO Title Generator",
      description: "Optimized titles for better search rankings",
      icon: TbSearch,
      iconColor: "bg-indigo-500",
      iconBg: "bg-indigo-500/20",
      available: false
    },
    {
      id: "content-calendar",
      title: "Content Calendar Planner",
      description: "AI-powered scheduling and content planning",
      icon: TbCalendar,
      iconColor: "bg-teal-500",
      iconBg: "bg-teal-500/20",
      available: false
    },
    {
      id: "caption-writer",
      title: "Caption Writer",
      description: "Engaging captions for all social platforms",
      icon: TbMessageCircle,
      iconColor: "bg-cyan-500",
      iconBg: "bg-cyan-500/20",
      available: false
    },
    {
      id: "video-script-generator",
      title: "Video Script Generator",
      description: "Professional scripts for YouTube and TikTok",
      icon: TbVideo,
      iconColor: "bg-orange-500",
      iconBg: "bg-orange-500/20",
      available: false
    },
    {
      id: "product-description",
      title: "Product Description Generator",
      description: "Compelling e-commerce product descriptions",
      icon: TbShoppingBag,
      iconColor: "bg-emerald-500",
      iconBg: "bg-emerald-500/20",
      available: false
    },
    {
      id: "ad-copy-generator",
      title: "Ad Copy Generator",
      description: "High-converting ad copy for all platforms",
      icon: TbBolt,
      iconColor: "bg-amber-500",
      iconBg: "bg-amber-500/20",
      available: false
    },
    {
      id: "social-scheduler",
      title: "Social Media Scheduler",
      description: "Automated posting across all platforms",
      icon: TbCalendar,
      iconColor: "bg-violet-500",
      iconBg: "bg-violet-500/20",
      available: false
    },
    {
      id: "analytics-dashboard",
      title: "Analytics Dashboard",
      description: "AI-powered insights and performance tracking",
      icon: TbChartBar,
      iconColor: "bg-sky-500",
      iconBg: "bg-sky-500/20",
      available: false
    },
    {
      id: "brand-voice-analyzer",
      title: "Brand Voice Analyzer",
      description: "Analyze and maintain consistent brand voice",
      icon: TbMicrophone,
      iconColor: "bg-rose-500",
      iconBg: "bg-rose-500/20",
      available: false
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
            AI Tools
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Powerful AI-powered tools to supercharge your social media content
          </p>
        </div>

        {/* AI Tools Cards */}
        <div className="space-y-4">
          {aiTools.map((tool) => {
            const Icon = tool.icon;
            const isAvailable = tool.available;

            return (
              <div
                key={tool.id}
                className={`group relative rounded-xl border-2 transition-all duration-200 ${
                  isAvailable
                    ? "border-accent/50 bg-surface hover:border-accent cursor-pointer"
                    : "border-border bg-surface/50"
                }`}
              >
                {isAvailable ? (
                  <Link href={tool.href || "#"} className="block">
                    <div className="flex items-center gap-4 p-6">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-12 h-12 ${tool.iconBg} rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${tool.iconColor.includes('white') || tool.iconColor.includes('black') ? 'text-foreground' : 'text-white'}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-foreground mb-1">{tool.title}</h3>
                        <p className="text-sm text-foreground/60">{tool.description}</p>
                      </div>

                      {/* Arrow Button */}
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                          <TbArrowRight className="w-5 h-5 text-foreground/60 group-hover:text-accent transition-colors" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 p-6">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 ${tool.iconBg} rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${tool.iconColor.includes('white') || tool.iconColor.includes('black') ? 'text-foreground' : 'text-white'}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-foreground mb-1">{tool.title}</h3>
                      <p className="text-sm text-foreground/60">{tool.description}</p>
                    </div>

                    {/* Coming Soon Button */}
                    <div className="flex-shrink-0">
                      <button
                        disabled
                        className="px-4 py-2 rounded-lg bg-muted border border-border text-foreground/40 text-sm font-medium cursor-not-allowed"
                      >
                        Coming Soon
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-16 p-8 rounded-2xl bg-surface border border-border">
          <h3 className="text-xl font-bold mb-4 text-foreground">About AI Tools</h3>
          <p className="text-foreground/70 leading-relaxed">
            Our AI-powered tools help you create engaging social media content effortlessly. 
            From generating catchy names and bios to creating thumbnails and posts, we've got you covered. 
            More tools are coming soon!
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}