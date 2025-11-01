"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import { 
  TbBrandYoutube, 
  TbBrandInstagram, 
  TbBrandTiktok,
  TbUser,
  TbFileText,
  TbPhoto,
  TbWriting,
  TbSparkles
} from "react-icons/tb";

type GeneratorType = "name" | "bio" | "thumbnail" | "post";
type PlatformId = "youtube" | "instagram" | "tiktok";

interface PlatformGeneratorState {
  type: GeneratorType;
  input: string;
  output: string;
  loading: boolean;
}

export default function AIGeneratorPage() {
  const [platformsState, setPlatformsState] = useState<Record<PlatformId, PlatformGeneratorState>>({
    youtube: { type: "name", input: "", output: "", loading: false },
    instagram: { type: "name", input: "", output: "", loading: false },
    tiktok: { type: "name", input: "", output: "", loading: false },
  });

  const handleGenerate = async (platformId: PlatformId) => {
    const platformState = platformsState[platformId];
    
    if (!platformState.input.trim()) {
      alert("Please enter some input to generate content");
      return;
    }

    setPlatformsState((prev) => ({
      ...prev,
      [platformId]: { ...prev[platformId], loading: true, output: "" },
    }));

    // Simulate AI generation (replace with actual API call)
    setTimeout(() => {
      let generatedOutput = "";
      
      switch (platformState.type) {
        case "name":
          generatedOutput = generateName(platformId, platformState.input);
          break;
        case "bio":
          generatedOutput = generateBio(platformId, platformState.input);
          break;
        case "thumbnail":
          generatedOutput = generateThumbnailPrompt(platformId, platformState.input);
          break;
        case "post":
          generatedOutput = generatePost(platformId, platformState.input);
          break;
      }

      setPlatformsState((prev) => ({
        ...prev,
        [platformId]: {
          ...prev[platformId],
          output: generatedOutput,
          loading: false,
        },
      }));
    }, 1500);
  };

  const handleCopy = (platformId: PlatformId) => {
    const output = platformsState[platformId].output;
    if (output) {
      navigator.clipboard.writeText(output);
      alert("Copied to clipboard!");
    }
  };

  const updatePlatformState = (
    platformId: PlatformId,
    updates: Partial<PlatformGeneratorState>
  ) => {
    setPlatformsState((prev) => ({
      ...prev,
      [platformId]: { ...prev[platformId], ...updates },
    }));
  };

  const generateName = (platform: string, input: string) => {
    const prefixes = {
      youtube: ["Pro", "Elite", "Master", "Ultimate", "Super"],
      instagram: ["Creative", "Artistic", "Visual", "Dynamic", "Vibrant"],
      tiktok: ["Viral", "Trendy", "Epic", "Fire", "Legend"],
    };
    
    const suffixes = {
      youtube: ["Channel", "Hub", "Network", "Academy", "Studio"],
      instagram: ["Page", "Account", "Profile", "Brand", "Hub"],
      tiktok: ["Creator", "Vibes", "Zone", "Space", "World"],
    };

    const prefix = prefixes[platform as keyof typeof prefixes][Math.floor(Math.random() * 5)];
    const suffix = suffixes[platform as keyof typeof suffixes][Math.floor(Math.random() * 5)];
    
    return `${prefix} ${input.trim()} ${suffix}`;
  };

  const generateBio = (platform: string, input: string) => {
    const templates = {
      youtube: `Welcome to ${input}! 🎬\n\n✨ Creating amazing content that entertains and educates\n🎯 Sharing tips, tutorials, and insights\n💡 Join our community of creators\n\nSubscribe for weekly uploads! 📺`,
      instagram: `✨ ${input} ✨\n\n📍 Lifestyle • Content • Inspiration\n🎨 Creative mind sharing daily adventures\n💫 Join me on this journey\n\nDM for collaborations 💌`,
      tiktok: `${input} 🔥\n\n⚡ Creating viral content\n🎵 Trending sounds & challenges\n💯 Daily uploads\n\nFollow for more! 👆`,
    };

    return templates[platform as keyof typeof templates] || templates.youtube;
  };

  const generateThumbnailPrompt = (platform: string, input: string) => {
    const prompts = {
      youtube: `YouTube thumbnail design for "${input}":
- Bold, eye-catching text overlay
- High contrast colors (bright yellow, red, or blue)
- Clear, expressive facial expressions
- Minimal background distractions
- Text should be readable at small sizes
- Include an arrow or highlight element
- Use bright, saturated colors`,
      instagram: `Instagram post design for "${input}":
- Square format (1080x1080px)
- Clean, modern aesthetic
- Soft, harmonious color palette
- Minimal text overlay
- Focus on visual storytelling
- Brand-consistent style`,
      tiktok: `TikTok video thumbnail for "${input}":
- Vertical format (9:16 ratio)
- Bold, attention-grabbing text
- Vibrant, energetic colors
- Text overlay at top or center
- Action-oriented imagery
- Trendy, modern design`,
    };

    return prompts[platform as keyof typeof prompts] || prompts.youtube;
  };

  const generatePost = (platform: string, input: string) => {
    const templates = {
      youtube: `🎬 NEW VIDEO ALERT! 🎬\n\n${input}\n\n🔥 In this video, we're diving deep into everything you need to know!\n\nWhat did you think? Drop a comment below! 👇\n\nDon't forget to LIKE and SUBSCRIBE for more amazing content! 💪\n\n#YouTube #ContentCreator #Trending`,
      instagram: `✨ ${input} ✨\n\n💭 What do you think about this?\n\nDrop your thoughts in the comments! 💬\n\nDouble tap if you agree! ❤️\n\nTag someone who needs to see this! 👇\n\n#Inspiration #Lifestyle #Motivation`,
      tiktok: `POV: ${input} 😂\n\nTell me I'm wrong! 👇\n\n#FYP #Viral #Trending #Relatable #POV`,
    };

    return templates[platform as keyof typeof templates] || templates.youtube;
  };


  const platforms = [
    { id: "youtube", name: "YouTube", icon: TbBrandYoutube, color: "text-red-500" },
    { id: "instagram", name: "Instagram", icon: TbBrandInstagram, color: "text-pink-500" },
    { id: "tiktok", name: "TikTok", icon: TbBrandTiktok, color: "text-black dark:text-white" },
  ];

  const generators = [
    { id: "name", name: "Name Generator", icon: TbUser },
    { id: "bio", name: "Bio Generator", icon: TbFileText },
    { id: "thumbnail", name: "Thumbnail Generator", icon: TbPhoto },
    { id: "post", name: "Post Generator", icon: TbWriting },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <TbSparkles className="w-8 h-8 text-accent" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-accent to-accent/60 bg-clip-text text-transparent">
              AI Generator
            </h1>
          </div>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Generate social media names, bios, thumbnails, and posts for YouTube, Instagram, and TikTok
          </p>
        </div>

        {/* Platform Sections - All Visible */}
        <div className="space-y-12">
          {platforms.map((platform) => {
            const PlatformIcon = platform.icon;
            const platformId = platform.id as PlatformId;
            const platformState = platformsState[platformId];

            return (
              <div
                key={platform.id}
                className="rounded-2xl border-2 border-accent/50 bg-surface shadow-lg p-8 transition-all"
              >
                {/* Platform Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-muted border-2 border-accent">
                    <PlatformIcon className={`w-6 h-6 ${platform.color}`} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground">{platform.name}</h2>
                    <p className="text-sm text-foreground/60">
                      Generate content for {platform.name}
                    </p>
                  </div>
                </div>

                {/* Generator Type Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground/80 mb-3">
                    Generator Type:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {generators.map((gen) => {
                      const Icon = gen.icon;
                      return (
                        <button
                          key={gen.id}
                          onClick={() =>
                            updatePlatformState(platformId, {
                              type: gen.id as GeneratorType,
                              output: "",
                            })
                          }
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all text-sm ${
                            platformState.type === gen.id
                              ? "border-accent bg-accent/10 text-accent"
                              : "border-border bg-muted hover:border-accent/50 text-foreground/80"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span className="font-medium">{gen.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generator Form */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-2">
                      {platformState.type === "name" && "Enter your topic or niche:"}
                      {platformState.type === "bio" && "Enter your name or brand:"}
                      {platformState.type === "thumbnail" && "Enter your video/post topic:"}
                      {platformState.type === "post" && "Enter your post topic:"}
                    </label>
                    <textarea
                      value={platformState.input}
                      onChange={(e) =>
                        updatePlatformState(platformId, { input: e.target.value })
                      }
                      placeholder={
                        platformState.type === "name"
                          ? "e.g., Cooking, Fitness, Tech"
                          : platformState.type === "bio"
                          ? "e.g., John Smith, My Brand"
                          : platformState.type === "thumbnail"
                          ? "e.g., How to Start a Business"
                          : "e.g., Morning Routine Tips"
                      }
                      className="w-full min-h-[120px] px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent resize-none"
                    />
                  </div>

                  <button
                    onClick={() => handleGenerate(platformId)}
                    disabled={platformState.loading || !platformState.input.trim()}
                    className="w-full bg-accent text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {platformState.loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <TbSparkles className="w-5 h-5" />
                        Generate{" "}
                        {platformState.type === "name"
                          ? "Name"
                          : platformState.type === "bio"
                          ? "Bio"
                          : platformState.type === "thumbnail"
                          ? "Thumbnail Prompt"
                          : "Post"}
                      </>
                    )}
                  </button>

                  {platformState.output && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="block text-sm font-medium text-foreground/80">
                          Generated Output:
                        </label>
                        <button
                          onClick={() => handleCopy(platformId)}
                          className="text-sm text-accent hover:underline"
                        >
                          Copy
                        </button>
                      </div>
                      <div className="relative">
                        <textarea
                          readOnly
                          value={platformState.output}
                          className="w-full min-h-[200px] px-4 py-3 rounded-lg bg-muted border border-border text-foreground resize-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-16 p-8 rounded-2xl bg-surface border border-border">
          <h3 className="text-xl font-bold mb-4 text-foreground">How it works:</h3>
          <ul className="space-y-2 text-foreground/70">
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">✓</span>
              <span>
                <strong>Name Generator:</strong> Create catchy channel/page names based on your niche
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">✓</span>
              <span>
                <strong>Bio Generator:</strong> Generate engaging bios optimized for each platform
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">✓</span>
              <span>
                <strong>Thumbnail Generator:</strong> Get detailed prompts for creating eye-catching thumbnails
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">✓</span>
              <span>
                <strong>Post Generator:</strong> Create platform-optimized captions and posts
              </span>
            </li>
          </ul>
        </div>
      </div>
      <Footer />
    </div>
  );
}
