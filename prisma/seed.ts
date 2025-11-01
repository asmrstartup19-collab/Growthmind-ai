import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({
  log: ["query", "error", "warn"],
});

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@growthmind.ai" },
    update: {},
    create: {
      email: "admin@growthmind.ai",
      password: adminPassword,
      name: "Admin User",
      role: "ADMIN",
    },
  });

  console.log("Created admin user:", admin.email);

  // Sample blog content
  const blogs = [
    {
      title: "Getting Started with AI Marketing Automation",
      slug: "getting-started-with-ai-marketing-automation",
      excerpt: "Learn how to leverage AI to automate your marketing workflows and boost efficiency.",
      content: `Artificial Intelligence is revolutionizing the way businesses approach marketing. In this comprehensive guide, we'll explore how AI marketing automation can transform your business operations.

## What is AI Marketing Automation?

AI marketing automation combines artificial intelligence with marketing tools to create intelligent, self-learning systems that optimize your marketing campaigns automatically. These systems can analyze data, predict customer behavior, and make real-time decisions without human intervention.

## Key Benefits

1. **Increased Efficiency**: Automate repetitive tasks and focus on strategic decisions
2. **Better Targeting**: AI analyzes customer data to create highly targeted campaigns
3. **Real-time Optimization**: Campaigns adjust automatically based on performance data
4. **Cost Reduction**: Reduce manual work and optimize ad spend

## Getting Started

To begin with AI marketing automation, start by:
- Identifying repetitive tasks in your marketing workflow
- Choosing the right AI tools for your business
- Setting up clear goals and KPIs
- Gradually implementing automation as you learn

## Conclusion

AI marketing automation is no longer a luxury—it's a necessity for businesses that want to stay competitive. Start small, learn continuously, and scale your automation efforts over time.`,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "10 Essential Tools for Digital Marketing Success",
      slug: "10-essential-tools-for-digital-marketing-success",
      excerpt: "Discover the must-have tools that every digital marketer needs in their toolkit.",
      content: `Having the right tools can make or break your digital marketing efforts. Here are 10 essential tools every marketer should know about.

## 1. Analytics Platforms

Understanding your audience is crucial. Google Analytics and similar platforms provide invaluable insights into user behavior, traffic sources, and conversion rates.

## 2. Social Media Management

Tools like Hootsuite and Buffer help you schedule posts, manage multiple accounts, and track engagement across all social platforms.

## 3. Email Marketing Software

Platforms like Mailchimp and SendGrid enable you to create beautiful emails, automate campaigns, and track performance.

## 4. SEO Tools

SEMrush, Ahrefs, and similar tools help you research keywords, track rankings, and analyze competitor strategies.

## 5. Content Creation Tools

Canva, Adobe Creative Suite, and other design tools are essential for creating engaging visual content.

## 6. CRM Systems

Customer Relationship Management systems help you track interactions, manage leads, and nurture relationships.

## 7. A/B Testing Tools

Optimize your campaigns with tools like Optimizely or Google Optimize that help you test different variations.

## 8. Project Management

Stay organized with tools like Trello, Asana, or Monday.com that help manage marketing projects and campaigns.

## 9. Conversion Rate Optimization

Tools like Hotjar provide heatmaps and user recordings to understand how visitors interact with your site.

## 10. Automation Platforms

Zapier and similar tools connect different apps and automate workflows across your marketing stack.

Choose tools that integrate well together and align with your business goals.`,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "How to Build High-Converting Landing Pages",
      slug: "how-to-build-high-converting-landing-pages",
      excerpt: "Master the art of creating landing pages that convert visitors into customers.",
      content: `A well-designed landing page can be the difference between a visitor and a customer. Here's how to create landing pages that convert.

## Understanding Your Audience

Before you design anything, you need to deeply understand who you're targeting. Create detailed buyer personas and understand their pain points, desires, and motivations.

## Clear Value Proposition

Your headline should immediately communicate the value you're offering. Make it benefit-focused, not feature-focused.

## Compelling Copy

Your copy should:
- Address the visitor's pain points
- Present your solution clearly
- Use social proof and testimonials
- Create urgency when appropriate

## Strong Call-to-Action

Your CTA should be:
- Visually prominent
- Action-oriented
- Benefit-focused
- Placed above the fold

## Mobile Optimization

With most traffic coming from mobile devices, ensure your landing page looks and functions perfectly on all screen sizes.

## Trust Signals

Include trust badges, testimonials, customer logos, and security certifications to build credibility.

## A/B Testing

Continuously test different elements—headlines, CTAs, images, and layouts—to improve conversion rates over time.

## Loading Speed

Fast-loading pages reduce bounce rates and improve user experience. Optimize images, minify code, and use a reliable hosting service.

Remember: The best landing page is the one that's tested and optimized based on real user data.`,
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "YouTube Marketing: Complete Beginner's Guide",
      slug: "youtube-marketing-complete-beginners-guide",
      excerpt: "Learn how to leverage YouTube to grow your brand and reach millions of potential customers.",
      content: `YouTube has over 2 billion logged-in monthly users, making it one of the most powerful marketing channels available. Here's your complete guide to YouTube marketing.

## Why YouTube Matters

YouTube is the second-largest search engine after Google. Video content is more engaging than text, and YouTube offers incredible reach and targeting capabilities.

## Setting Up Your Channel

1. Create a branded channel with consistent visuals
2. Write a compelling channel description
3. Set up channel art and profile picture
4. Create a channel trailer

## Content Strategy

Your content should:
- Solve problems for your target audience
- Be consistent in style and quality
- Align with your brand values
- Include clear calls-to-action

## SEO for YouTube

Optimize your videos with:
- Keyword-rich titles
- Detailed descriptions with keywords
- Relevant tags
- Custom thumbnails that stand out
- Closed captions for accessibility

## Engagement Tactics

- Respond to comments promptly
- Ask questions to encourage discussion
- Create playlists to organize content
- Collaborate with other creators
- Use cards and end screens to keep viewers watching

## Analytics and Optimization

Use YouTube Analytics to understand:
- Which videos perform best
- Your audience demographics
- Watch time and retention rates
- Traffic sources

## Monetization Strategies

Beyond ad revenue, consider:
- Affiliate marketing
- Sponsored content
- Product sales
- Course offerings
- Consulting services

Consistency and authenticity are key to building a successful YouTube channel.`,
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Email Marketing Best Practices for 2024",
      slug: "email-marketing-best-practices-2024",
      excerpt: "Stay ahead with the latest email marketing strategies and best practices.",
      content: `Email marketing remains one of the most effective marketing channels. Here are the best practices to maximize your email marketing results in 2024.

## Personalization Beyond the Name

Modern email marketing goes beyond "Hi [Name]". Use dynamic content, purchase history, browsing behavior, and location to create truly personalized experiences.

## Mobile-First Design

With over 60% of emails opened on mobile devices, ensure your emails are optimized for mobile viewing with responsive designs and concise copy.

## Segmentation Strategies

Segment your audience by:
- Demographics
- Purchase history
- Engagement levels
- Interests and preferences
- Lifecycle stage

## Subject Line Optimization

Your subject lines should:
- Be under 50 characters
- Create curiosity or urgency
- Avoid spam triggers
- A/B test regularly

## Automation Workflows

Set up automated emails for:
- Welcome series
- Abandoned carts
- Post-purchase follow-ups
- Re-engagement campaigns
- Birthday and anniversary messages

## Email Accessibility

Make your emails accessible by:
- Using sufficient color contrast
- Adding alt text to images
- Using clear, readable fonts
- Ensuring proper HTML structure

## Compliance and Deliverability

- Get explicit consent (GDPR, CAN-SPAM)
- Provide easy unsubscribe options
- Authenticate your domain (SPF, DKIM)
- Maintain a clean email list
- Monitor sender reputation

## Analytics and Testing

Track key metrics:
- Open rates
- Click-through rates
- Conversion rates
- Revenue per email
- Unsubscribe rates

Regular testing helps you understand what resonates with your audience.`,
      image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Social Media Marketing Strategies That Work",
      slug: "social-media-marketing-strategies-that-work",
      excerpt: "Discover proven social media strategies to grow your audience and drive engagement.",
      content: `Social media marketing requires strategy, consistency, and authentic engagement. Here are strategies that actually work.

## Platform Selection

Not every platform is right for every business. Focus on platforms where your target audience is most active.

## Content Pillars

Develop 3-5 content pillars that align with your brand:
- Educational content
- Behind-the-scenes
- User-generated content
- Promotional content
- Entertainment

## Content Calendar

Plan your content in advance using:
- A content calendar tool
- Strategic posting times
- Mix of content types
- Seasonal and trending topics

## Community Building

Build a community by:
- Responding to comments and messages
- Creating shareable content
- Running contests and giveaways
- Featuring user content
- Creating groups or communities

## Influencer Partnerships

Work with influencers who:
- Align with your brand values
- Have engaged audiences
- Create authentic content
- Fit your budget

## Paid Advertising

Social media ads allow you to:
- Target specific demographics
- Retarget website visitors
- Boost high-performing content
- Drive conversions

## Analytics and Insights

Track:
- Engagement rates
- Follower growth
- Reach and impressions
- Click-through rates
- Conversion metrics

## Authenticity Matters

Be genuine, transparent, and consistent. Authenticity builds trust and long-term relationships with your audience.

Remember: Social media success is a marathon, not a sprint. Consistency and genuine engagement are key.`,
      image: "https://images.unsplash.com/photo-1611162616305-c69b3c7bcfdf?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "SEO Fundamentals for Small Businesses",
      slug: "seo-fundamentals-for-small-businesses",
      excerpt: "Learn the basics of SEO and how small businesses can compete with larger competitors.",
      content: `SEO doesn't have to be complicated. Here are the fundamental strategies every small business should implement.

## Keyword Research

Start by identifying keywords your customers use to find businesses like yours:
- Use tools like Google Keyword Planner
- Focus on long-tail keywords
- Consider local SEO if you have a physical location
- Analyze competitor keywords

## On-Page SEO

Optimize each page for search engines:
- Use keywords in titles and headings
- Write compelling meta descriptions
- Optimize images with alt text
- Create clean, descriptive URLs
- Use internal linking

## Technical SEO

Ensure your website:
- Loads quickly
- Is mobile-friendly
- Has proper SSL certificate
- Uses structured data
- Has a sitemap

## Content Marketing

Create valuable, keyword-rich content:
- Answer common customer questions
- Update content regularly
- Create comprehensive guides
- Use a blog or resource section

## Local SEO

For local businesses:
- Claim your Google Business Profile
- Get listed in local directories
- Encourage customer reviews
- Include location information
- Create location-specific content

## Link Building

Build quality backlinks through:
- Guest posting
- Partnerships
- Resource pages
- Local directories
- Content that others want to link to

## Monitoring and Improvement

Track your SEO performance:
- Monitor keyword rankings
- Analyze organic traffic
- Review search console data
- Update content based on performance

SEO is a long-term strategy, but with consistency and the right approach, small businesses can achieve great results.`,
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2f93c?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Conversion Rate Optimization: A Practical Guide",
      slug: "conversion-rate-optimization-practical-guide",
      excerpt: "Learn how to optimize your website to convert more visitors into customers.",
      content: `Conversion rate optimization (CRO) is about understanding your visitors and making changes that encourage them to take action. Here's a practical guide.

## Understanding Conversion Funnels

Map out your conversion funnel to identify where visitors drop off:
- Awareness
- Interest
- Consideration
- Intent
- Purchase/Action

## User Research

Understand your users through:
- Surveys and interviews
- Heatmaps and session recordings
- Analytics data
- User testing
- Customer feedback

## Value Proposition Clarity

Make your value proposition crystal clear:
- Headline should communicate main benefit
- Use supporting copy to explain details
- Show, don't just tell
- Address objections

## Trust Building

Build trust with:
- Customer testimonials
- Security badges
- Professional design
- Clear contact information
- Social proof

## A/B Testing

Test variations to find what works:
- Test one element at a time
- Ensure statistical significance
- Test high-impact pages first
- Document learnings

## Reducing Friction

Remove obstacles to conversion:
- Simplify forms
- Reduce steps in checkout
- Provide guest checkout option
- Clear shipping and return policies

## Urgency and Scarcity

Use psychological triggers:
- Limited-time offers
- Low stock indicators
- Countdown timers
- Exclusive access

## Mobile Optimization

With mobile traffic increasing:
- Ensure fast load times
- Simplify navigation
- Large, touch-friendly buttons
- Streamlined checkout process

## Continuous Improvement

CRO is ongoing:
- Regular testing
- Monitor conversion metrics
- Stay updated with best practices
- Learn from competitors

The key to CRO is systematic testing and optimization based on data and user insights.`,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Content Marketing Strategy for B2B Companies",
      slug: "content-marketing-strategy-b2b-companies",
      excerpt: "Develop a content marketing strategy that drives leads and builds authority in B2B markets.",
      content: `B2B content marketing requires a different approach than B2C. Here's how to create content that resonates with business decision-makers.

## Understanding B2B Buyer Journey

B2B purchases are longer and more complex:
- Awareness: Problem identification
- Consideration: Solution evaluation
- Decision: Vendor comparison
- Purchase: Contract negotiation

## Content Types That Work

Effective B2B content includes:
- Case studies and success stories
- Whitepapers and ebooks
- Webinars and virtual events
- Industry reports
- Technical documentation
- Thought leadership articles

## Thought Leadership

Establish authority by:
- Sharing unique insights
- Contributing to industry discussions
- Publishing original research
- Speaking at events
- Engaging with industry leaders

## Account-Based Marketing (ABM)

Create targeted content for specific accounts:
- Personalized content for target companies
- Executive-level content
- Industry-specific messaging
- Multi-touchpoint campaigns

## Lead Generation Content

Create content that captures leads:
- Gated resources (ebooks, reports)
- Free tools or calculators
- Templates and checklists
- Exclusive webinars

## Nurture Campaigns

Develop email sequences that:
- Educate leads over time
- Address common objections
- Provide valuable insights
- Build trust gradually

## Measurement and ROI

Track B2B content metrics:
- Lead generation
- Marketing qualified leads (MQLs)
- Sales qualified leads (SQLs)
- Customer acquisition cost (CAC)
- Content attribution

## Distribution Channels

Share content through:
- LinkedIn (primary B2B platform)
- Email newsletters
- Industry publications
- Company blog
- Webinar platforms

B2B content marketing success requires patience, consistency, and a focus on providing real value to your target audience.`,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Building Your Brand on Social Media",
      slug: "building-your-brand-on-social-media",
      excerpt: "Learn how to create a strong, recognizable brand presence across social media platforms.",
      content: `Social media is essential for brand building. Here's how to create a cohesive, recognizable brand across platforms.

## Brand Identity Consistency

Maintain consistency across all platforms:
- Use consistent visual elements (colors, fonts, logos)
- Maintain the same tone and voice
- Share your brand story consistently
- Ensure messaging aligns with brand values

## Visual Branding

Create a strong visual identity:
- Consistent color palette
- Brand fonts and typography
- Logo usage guidelines
- Image style and filters
- Template designs

## Brand Voice and Tone

Define your brand personality:
- Formal vs. casual
- Serious vs. humorous
- Educational vs. entertaining
- Professional vs. playful

## Content Strategy

Develop content that reflects your brand:
- Share brand values and mission
- Tell your brand story
- Show company culture
- Feature customer stories
- Educate about your industry

## Platform-Specific Adaptation

Adapt your brand for each platform while maintaining consistency:
- LinkedIn: Professional and informative
- Instagram: Visual and engaging
- Twitter: Conversational and timely
- Facebook: Community-focused
- TikTok: Creative and authentic

## User-Generated Content

Encourage customers to create content:
- Branded hashtags
- Contests and challenges
- Feature customer content
- Reviews and testimonials

## Influencer Partnerships

Work with influencers who align with your brand:
- Values alignment
- Audience fit
- Authentic partnerships
- Long-term relationships

## Crisis Management

Prepare for potential issues:
- Have a response plan
- Monitor brand mentions
- Respond quickly and authentically
- Learn from mistakes

Building a strong brand on social media takes time, but consistency and authenticity will help you build a recognizable and trusted brand.`,
      image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Affiliate Marketing: A Complete Guide",
      slug: "affiliate-marketing-complete-guide",
      excerpt: "Everything you need to know about starting and scaling an affiliate marketing program.",
      content: `Affiliate marketing is a powerful way to grow your business through partnerships. Here's your complete guide.

## What is Affiliate Marketing?

Affiliate marketing is a performance-based model where businesses reward affiliates for each customer or visitor they bring through their marketing efforts.

## Types of Affiliate Programs

1. **In-house Programs**: Managed directly by your company
2. **Affiliate Networks**: Third-party platforms connecting merchants and affiliates
3. **Partner Programs**: Strategic partnerships with complementary businesses

## Setting Up Your Program

1. Define commission structure
2. Choose an affiliate platform or network
3. Create program terms and conditions
4. Develop promotional materials
5. Recruit affiliates

## Commission Structures

Common models include:
- Percentage of sale
- Fixed amount per sale
- Recurring commissions
- Hybrid models

## Finding Affiliates

Recruit affiliates through:
- Affiliate networks
- Industry influencers
- Content creators
- Existing customers
- Partner businesses

## Providing Support

Support your affiliates with:
- Promotional materials (banners, links)
- Product training
- Marketing resources
- Competitive commissions
- Regular communication

## Tracking and Analytics

Monitor program performance:
- Track clicks and conversions
- Calculate ROI
- Identify top performers
- Analyze traffic sources

## Fraud Prevention

Protect your program from:
- Cookie stuffing
- Fake referrals
- Self-referrals
- Invalid traffic

## Scaling Your Program

Grow your program by:
- Increasing commission rates
- Offering bonuses and incentives
- Expanding to new markets
- Developing co-marketing opportunities

## Best Practices

- Clear communication
- Fair commission structures
- Fast payment processing
- Regular performance reviews
- Ongoing support and training

Affiliate marketing can significantly expand your reach and drive sales when executed properly.`,
      image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Marketing Analytics: Measuring What Matters",
      slug: "marketing-analytics-measuring-what-matters",
      excerpt: "Learn which marketing metrics actually matter and how to track them effectively.",
      content: `With so much data available, it's crucial to focus on metrics that actually matter for your business. Here's how to measure marketing success.

## Key Performance Indicators (KPIs)

Identify KPIs that align with business goals:
- Revenue metrics
- Customer acquisition metrics
- Engagement metrics
- Retention metrics

## Revenue Metrics

Track revenue-related metrics:
- Customer Lifetime Value (CLV)
- Return on Ad Spend (ROAS)
- Revenue per customer
- Average order value

## Customer Acquisition

Measure acquisition effectiveness:
- Cost per Acquisition (CPA)
- Customer Acquisition Cost (CAC)
- Conversion rates
- Lead quality scores

## Engagement Metrics

Understand audience engagement:
- Email open and click rates
- Social media engagement
- Website time on page
- Video watch time

## Attribution Models

Understand which channels drive results:
- First-touch attribution
- Last-touch attribution
- Multi-touch attribution
- Data-driven attribution

## Setting Up Analytics

Implement proper tracking:
- Google Analytics 4
- UTM parameters for campaigns
- Conversion tracking
- Event tracking

## Dashboard Creation

Create dashboards that show:
- Real-time performance
- Key metrics at a glance
- Trend analysis
- Goal tracking

## Regular Reporting

Establish reporting cadence:
- Daily: Real-time metrics
- Weekly: Campaign performance
- Monthly: Comprehensive analysis
- Quarterly: Strategic review

## Testing and Optimization

Use analytics to:
- Identify underperforming campaigns
- Find optimization opportunities
- Understand customer behavior
- Make data-driven decisions

## Common Mistakes

Avoid these pitfalls:
- Vanity metrics
- Not tracking full customer journey
- Ignoring attribution
- Lack of context

Focus on metrics that drive business decisions and contribute to your bottom line.`,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Marketing Automation Workflows That Convert",
      slug: "marketing-automation-workflows-that-convert",
      excerpt: "Discover the most effective automation workflows that turn leads into customers.",
      content: `Marketing automation can streamline your processes and increase conversions. Here are workflows that actually work.

## Welcome Series

Create an automated welcome sequence:
- Immediate thank you email
- Brand introduction
- Value proposition
- Call-to-action

## Lead Nurturing

Nurture leads with automated sequences:
- Educational content
- Product information
- Case studies
- Special offers

## Abandoned Cart Recovery

Recover lost sales:
- Trigger email after cart abandonment
- Follow-up with discount offers
- Create urgency with limited-time offers
- Provide customer support options

## Post-Purchase Follow-up

Enhance customer experience:
- Order confirmation
- Shipping updates
- Delivery confirmation
- Request for review
- Cross-sell and upsell opportunities

## Re-engagement Campaigns

Win back inactive customers:
- Identify inactive subscribers
- Send re-engagement emails
- Offer special incentives
- Request feedback

## Behavior-Based Triggers

Automate based on user actions:
- Website visit triggers
- Download triggers
- Page view triggers
- Event-based triggers

## Segmentation Automation

Automatically segment based on:
- Purchase history
- Engagement levels
- Demographics
- Behavior patterns

## A/B Testing Automation

Test automatically:
- Subject lines
- Send times
- Content variations
- Design elements

## Integration Workflows

Connect multiple platforms:
- CRM integration
- Email and social media
- Analytics platforms
- E-commerce systems

## Best Practices

- Start simple, then scale
- Personalize whenever possible
- Test and optimize regularly
- Monitor performance
- Clean your lists regularly

Effective automation feels personal and timely. Focus on providing value at each touchpoint.`,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "Customer Retention Strategies That Work",
      slug: "customer-retention-strategies-that-work",
      excerpt: "Learn proven strategies to keep your customers coming back and reduce churn.",
      content: `Acquiring new customers is expensive. Here's how to keep existing customers happy and reduce churn.

## Understanding Customer Lifetime Value

Focus on increasing CLV:
- Higher CLV means more revenue per customer
- Retained customers buy more over time
- Happy customers refer others
- Lower acquisition costs overall

## Onboarding Excellence

Set customers up for success:
- Welcome emails and resources
- Product tutorials
- Clear expectations
- Easy access to support

## Regular Communication

Stay top-of-mind with:
- Newsletters with valuable content
- Product updates and tips
- Exclusive offers
- Personalized recommendations

## Loyalty Programs

Reward repeat customers:
- Points-based systems
- Tiered benefits
- Exclusive access
- Referral rewards

## Customer Feedback

Listen and act on feedback:
- Regular surveys
- Net Promoter Score (NPS)
- Customer interviews
- Review monitoring

## Proactive Support

Anticipate customer needs:
- Proactive outreach
- Quick response times
- Self-service resources
- Personalized help

## Value Addition

Provide ongoing value:
- Educational content
- New features and updates
- Community access
- Expert advice

## Win-Back Campaigns

Re-engage churned customers:
- Identify at-risk customers
- Personalized offers
- Understand why they left
- Address their concerns

## Measuring Retention

Track key metrics:
- Customer retention rate
- Churn rate
- Repeat purchase rate
- Average order frequency

## Personalization

Personalize the experience:
- Product recommendations
- Customized offers
- Relevant content
- Personalized communication

Retaining customers requires ongoing effort, but the rewards—higher CLV, referrals, and brand advocates—make it worth the investment.`,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
      published: true,
      authorId: admin.id,
    },
    {
      title: "The Future of Digital Marketing",
      slug: "the-future-of-digital-marketing",
      excerpt: "Explore emerging trends and technologies that will shape the future of marketing.",
      content: `Digital marketing is constantly evolving. Here's what the future holds and how to prepare.

## Artificial Intelligence Integration

AI will become more integrated:
- Personalized content at scale
- Predictive analytics
- Chatbots and virtual assistants
- Automated optimization

## Voice Search Optimization

Prepare for voice search:
- Natural language queries
- Featured snippet optimization
- Local voice search
- Conversational content

## Video Marketing Dominance

Video continues to grow:
- Short-form video content
- Live streaming
- Interactive video
- Video SEO

## Privacy and Data Protection

Navigate privacy regulations:
- First-party data focus
- Cookie-less tracking solutions
- Transparent data practices
- Enhanced consent management

## Augmented Reality (AR)

AR in marketing:
- Virtual try-ons
- Interactive experiences
- Immersive advertising
- Product visualization

## Sustainability Marketing

Consumers value sustainability:
- Eco-friendly messaging
- Sustainable practices
- Authentic commitments
- Transparent reporting

## Micro-Influencers

Shift to smaller creators:
- More authentic connections
- Better engagement rates
- Cost-effective partnerships
- Niche audience reach

## Omnichannel Experiences

Seamless customer journeys:
- Consistent experiences
- Cross-channel data
- Unified customer view
- Integrated platforms

## Personalization at Scale

Hyper-personalized experiences:
- Real-time customization
- Behavioral targeting
- Dynamic content
- AI-driven recommendations

## Staying Ahead

To prepare for the future:
- Stay informed about trends
- Invest in new technologies
- Prioritize customer experience
- Adapt quickly
- Focus on data privacy

The future of marketing is more personalized, privacy-focused, and technology-driven. Adaptability and customer-centricity will be key to success.`,
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
      published: true,
      authorId: admin.id,
    },
  ];

  // Create blogs
  for (const blog of blogs) {
    await prisma.blog.upsert({
      where: { slug: blog.slug },
      update: {},
      create: blog,
    });
  }

  console.log(`Created ${blogs.length} blogs`);

  // Create sample apps
  const apps = [
    {
      name: "AI Content Generator",
      slug: "ai-content-generator",
      description: "Generate high-quality marketing content in seconds using advanced AI. Perfect for blog posts, social media content, and ad copy.",
      category: "Content Creation",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      link: "#",
      published: true,
      authorId: admin.id,
    },
    {
      name: "Social Media Scheduler",
      slug: "social-media-scheduler",
      description: "Schedule and manage all your social media posts from one platform. Support for Twitter, Facebook, Instagram, LinkedIn, and more.",
      category: "Social Media",
      image: "https://images.unsplash.com/photo-1611162616305-c69b3c7bcfdf?w=800",
      link: "#",
      published: true,
      authorId: admin.id,
    },
    {
      name: "Email Campaign Manager",
      slug: "email-campaign-manager",
      description: "Design, send, and track email campaigns with advanced automation workflows. Includes A/B testing and detailed analytics.",
      category: "Email Marketing",
      image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800",
      link: "#",
      published: true,
      authorId: admin.id,
    },
  ];

  for (const app of apps) {
    await prisma.app.upsert({
      where: { slug: app.slug },
      update: {},
      create: app,
    });
  }

  console.log(`Created ${apps.length} sample apps`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

