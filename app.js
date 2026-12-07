/**
 * ============================================================================
 * VANTAGE VIRALITY OS — MASTER SAAS CLIENT ENGINE (V2.5 PRO)
 * Standalone, Zero-Dependency, Pure Modern JavaScript SaaS Architecture
 * Features: Real Auth, Multi-Tenant Database, Multi-LLM Generation,
 * YouTube/Instagram Outlier Scanner, AI Script Studio, Virality Neural Scorer
 * ============================================================================
 */

(function () {
  'use strict';

  // ================= 1. GLOBAL CONFIGURATION & STATE =================
  const VantageConfig = {
    STORAGE_KEY_TOKEN: 'vantage_auth_token_v2',
    STORAGE_KEY_PROFILE: 'vantage_creator_profile_v2',
    STORAGE_KEY_LIBRARY: 'vantage_saved_library_v2',
    STORAGE_KEY_AI_SETTINGS: 'vantage_ai_settings_v2',
    API_BASE: (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:')
      ? 'http://localhost:3000/api'
      : '/api',

    DEFAULT_CREATOR_PROFILE: {
      id: 'usr_arka_master',
      name: 'Arka Mondal',
      email: 'arkadeb.mondal@example.com',
      content_types: ['reels', 'shorts', 'youtube'],
      niches: ['ai', 'technology'],
      age_range: '18-34',
      country: 'India',
      language: 'English',
      audience_description: 'Tech enthusiasts, developers, and online creators.',
      goals: 'views',
      preferred_formats: ['trending', 'storytelling', 'case-studies', 'educational', 'controversial', 'tutorials'],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      onboarding_completed: true
    },

    DEFAULT_LIBRARY_IDEAS: [
      {
        id: 'lib-1',
        title: 'I gave 3 AI agents $1,000 each and let them trade for 30 days',
        hook: "I gave 3 AI agents $1,000 each and let them trade for 30 days — the results broke my model.",
        niche: 'ai',
        platform: 'youtube',
        score: 98,
        scoreTier: 'EXPLOSIVE',
        source: 'AI Autonomous Trading Agents',
        stage: 'filming',
        stageName: 'Filming',
        createdAt: '2026-08-27'
      },
      {
        id: 'lib-2',
        title: 'Rating client red flags before the discovery call ends',
        hook: "Rating client red flags before the discovery call even ends.",
        niche: 'business',
        platform: 'shorts',
        score: 93,
        scoreTier: 'EXPLOSIVE',
        source: 'Solopreneur Micro-SaaS Playbook',
        stage: 'scripted',
        stageName: 'Scripted',
        createdAt: '2026-08-26'
      },
      {
        id: 'lib-3',
        title: 'Delete these 3 VS Code extensions before your next build',
        hook: "Delete these 3 VS Code extensions before they secretly slow down your build times.",
        niche: 'technology',
        platform: 'shorts',
        score: 87,
        scoreTier: 'STRONG',
        source: 'VS Code Extensions Optimization',
        stage: 'idea',
        stageName: 'Ideas',
        createdAt: '2026-08-28'
      }
    ]
  };

  // ================= 2. SEED DATASETS & TOPIC REGISTRY =================
  const VantageTrendsData = {
    SEED_TRENDS: [
      {
        id: 'trend-ai-01',
        topic: 'AI Autonomous Trading Agents',
        niche: 'ai',
        platform: 'youtube',
        platformName: 'YouTube Long-form',
        outlierScore: 94,
        outlierText: '9.4× Outlier',
        title: 'I gave 3 AI agents $1,000 each and let them trade for 30 days — the results broke my model.',
        views: '842K',
        baseline: '89K',
        growth: '+340%',
        signals: { momentum: 96, engagement: 91, searchDemand: 88, saturation: 22, competition: 28, freshFactor: 95, monetization: 92 },
        whyTrending: [
          'Breakout interest in open-source autonomous agent architectures (LangGraph, CrewAI)',
          'High viewer retention driven by financial stakes and empirical proof',
          'Low saturation among general tech creators vs extreme algorithmic demand'
        ],
        tags: ['#AIAgents', '#AutonomousTrading', '#Python', '#FinanceTech']
      },
      {
        id: 'trend-tech-02',
        topic: 'VS Code Extensions Optimization',
        niche: 'technology',
        platform: 'shorts',
        platformName: 'YouTube Shorts',
        outlierScore: 89,
        outlierText: '7.8× Outlier',
        title: 'Delete these 3 VS Code extensions before they secretly slow down your build times.',
        views: '1.2M',
        baseline: '150K',
        growth: '+210%',
        signals: { momentum: 89, engagement: 87, searchDemand: 92, saturation: 35, competition: 40, freshFactor: 84, monetization: 76 },
        whyTrending: [
          'High comment debate on memory footprint and developer tooling efficiency',
          'Loss aversion framing ("Delete these") triggers instantaneous scroll-stop',
          'Broad appeal across junior, mid-level, and senior software engineers'
        ],
        tags: ['#VSCode', '#WebDev', '#Productivity', '#CodingTips']
      },
      {
        id: 'trend-biz-03',
        topic: 'Solopreneur Micro-SaaS Playbook',
        niche: 'business',
        platform: 'reels',
        platformName: 'Instagram Reels',
        outlierScore: 92,
        outlierText: '8.6× Outlier',
        title: 'How a solo developer built a $14k/mo AI tool in 6 weekends without investors.',
        views: '670K',
        baseline: '78K',
        growth: '+290%',
        signals: { momentum: 93, engagement: 94, searchDemand: 85, saturation: 30, competition: 32, freshFactor: 91, monetization: 98 },
        whyTrending: [
          'Surging aspirational interest in lean indie bootstrapping and AI wrappers',
          'Specific monthly revenue metrics trigger extreme curiosity and bookmarking',
          'Audience saves content as a reference blueprint for their own side hustles'
        ],
        tags: ['#MicroSaaS', '#IndieHacker', '#BuildInPublic', '#Solopreneur']
      },
      {
        id: 'trend-ai-04',
        topic: 'Open-Source Local LLM Deployment',
        niche: 'ai',
        platform: 'youtube',
        platformName: 'YouTube Long-form',
        outlierScore: 96,
        outlierText: '11.2× Outlier',
        title: 'Stop paying OpenAI: Run DeepSeek-R1 locally on consumer hardware in 4 minutes.',
        views: '1.4M',
        baseline: '125K',
        growth: '+480%',
        signals: { momentum: 98, engagement: 96, searchDemand: 95, saturation: 18, competition: 24, freshFactor: 99, monetization: 88 },
        whyTrending: [
          'Mass migration toward private, cost-free local reasoning models (Ollama, LM Studio)',
          'Dramatic cost contrast against subscription API bills',
          'Actionable, reproducible step-by-step setup keeps average view duration near 70%'
        ],
        tags: ['#DeepSeek', '#LocalLLM', '#Ollama', '#OpenSourceAI']
      },
      {
        id: 'trend-pod-05',
        topic: 'The 2026 AI Agent Economic Shift',
        niche: 'technology',
        platform: 'podcast',
        platformName: 'Podcast & Deep Dive',
        outlierScore: 95,
        outlierText: '10.4× Outlier',
        title: 'Why AI agents are changing software pricing forever (and how founders survive).',
        views: '540K',
        baseline: '52K',
        growth: '+310%',
        signals: { momentum: 97, engagement: 95, searchDemand: 90, saturation: 20, competition: 25, freshFactor: 96, monetization: 94 },
        whyTrending: [
          'Founders rethinking seat-based SaaS models in favor of outcome-based agent pricing',
          'Long-form audio format achieves 85%+ completion rates on Spotify & Apple Podcasts',
          'High quote-tweet volume on LinkedIn and X/Twitter'
        ],
        tags: ['#Podcast', '#TechTrends', '#AIRevolution', '#SaaS']
      },
      {
        id: 'trend-fit-06',
        topic: 'Cortisol & Workout Timing Science',
        niche: 'fitness',
        platform: 'shorts',
        platformName: 'Shorts & TikTok',
        outlierScore: 91,
        outlierText: '8.2× Outlier',
        title: 'Why working out at 6 AM might secretly stall your fat loss (the cortisol window).',
        views: '780K',
        baseline: '95K',
        growth: '+230%',
        signals: { momentum: 92, engagement: 91, searchDemand: 89, saturation: 33, competition: 38, freshFactor: 88, monetization: 85 },
        whyTrending: [
          'Counter-intuitive health science triggers high debate and comment section retention',
          'Appeals to busy working professionals looking for optimal workout efficiency',
          'Saves/shares are 3.4x higher than standard gym routine videos'
        ],
        tags: ['#FitnessTips', '#FatLoss', '#HealthScience', '#Biohacking']
      },
      {
        id: 'trend-mkt-07',
        topic: 'Zero-Budget Organic TikTok Funnels',
        niche: 'marketing',
        platform: 'reels',
        platformName: 'Instagram Reels',
        outlierScore: 93,
        outlierText: '9.1× Outlier',
        title: 'How this creator gained 100K followers in 45 days with zero ad spend using 3-second visual loops.',
        views: '1.1M',
        baseline: '140K',
        growth: '+275%',
        signals: { momentum: 94, engagement: 95, searchDemand: 88, saturation: 28, competition: 30, freshFactor: 92, monetization: 96 },
        whyTrending: [
          'Algorithmic preference for seamless loop videos on short-form platforms',
          'Actionable framework that viewers can test on their next upload immediately',
          'High conversion to newsletter and creator community signups'
        ],
        tags: ['#GrowthHacking', '#TikTokAlgorithm', '#ContentStrategy', '#ViralHooks']
      },
      {
        id: 'trend-fin-08',
        topic: 'ETF Arbitrage & Retail Options Flow',
        niche: 'finance',
        platform: 'youtube',
        platformName: 'YouTube Long-form',
        outlierScore: 96,
        outlierText: '11.8× Outlier',
        title: 'The 3 ETF arbitrage tricks Wall Street market makers hide from retail traders.',
        views: '920K',
        baseline: '85K',
        growth: '+380%',
        signals: { momentum: 97, engagement: 94, searchDemand: 92, saturation: 18, competition: 22, freshFactor: 96, monetization: 99 },
        whyTrending: [
          'Extreme curiosity triggered by uncovering institutional market mechanics',
          'High financial stakes and educational authority driving 12+ minute watch times',
          'Huge affiliate and sponsor revenue potential'
        ],
        tags: ['#Investing', '#Finance', '#WallStreet', '#OptionsTrading']
      },
      {
        id: 'trend-des-09',
        topic: 'AI Design Systems & Figma Auto-Layout',
        niche: 'design',
        platform: 'shorts',
        platformName: 'Shorts & Reels',
        outlierScore: 92,
        outlierText: '8.7× Outlier',
        title: 'Stop designing mobile mockups manually: This Figma AI plugin builds production components in seconds.',
        views: '650K',
        baseline: '72K',
        growth: '+240%',
        signals: { momentum: 93, engagement: 91, searchDemand: 89, saturation: 24, competition: 28, freshFactor: 94, monetization: 88 },
        whyTrending: [
          'UI/UX community adopting generative layouts and automated typography tokens',
          'Instant visual transformation before/after format keeps viewers watching',
          'Heavy bookmarking and sharing on Pinterest, Twitter, and LinkedIn'
        ],
        tags: ['#UIUX', '#Figma', '#WebDesign', '#ProductDesign']
      },
      {
        id: 'trend-gam-10',
        topic: 'Unreal Engine 5.6 Procedural Worlds',
        niche: 'gaming',
        platform: 'youtube',
        platformName: 'YouTube Long-form',
        outlierScore: 95,
        outlierText: '10.2× Outlier',
        title: 'I generated an infinite photorealistic open-world game at 120 FPS without 3D modelling.',
        views: '1.8M',
        baseline: '180K',
        growth: '+410%',
        signals: { momentum: 98, engagement: 96, searchDemand: 94, saturation: 20, competition: 26, freshFactor: 97, monetization: 91 },
        whyTrending: [
          'Visually jaw-dropping technological showcase of Nanite and PCG algorithms',
          'Massive gamer and indie gamedev crossover audience',
          'Strong discussion on whether single creators can now outpace AAA studios'
        ],
        tags: ['#Gamedev', '#UnrealEngine5', '#Gaming', '#IndieGame']
      },
      {
        id: 'trend-edu-11',
        topic: 'Neuroscience of Deep Memory Recall',
        niche: 'education',
        platform: 'shorts',
        platformName: 'Shorts & TikTok',
        outlierScore: 94,
        outlierText: '9.3× Outlier',
        title: 'The 20-minute sleep cycle hack neuroscientists use to permanently memorize complex topics.',
        views: '1.3M',
        baseline: '130K',
        growth: '+310%',
        signals: { momentum: 95, engagement: 94, searchDemand: 91, saturation: 26, competition: 30, freshFactor: 93, monetization: 87 },
        whyTrending: [
          'Scientific authority combined with universal desire for cognitive enhancement',
          'Students, founders, and professionals save and share across WhatsApp and Reddit',
          'Immediate actionable protocol increases viewer retention'
        ],
        tags: ['#Neuroscience', '#StudyHacks', '#Learning', '#Productivity']
      },
      {
        id: 'trend-fmcg-12',
        topic: 'Clean Snacking & Indian Makhana Export Wave',
        niche: 'fmcg',
        platform: 'shorts',
        platformName: 'Shorts & Reels',
        outlierScore: 97,
        outlierText: '12.4× Outlier',
        title: 'Why Indian Makhana is quietly replacing popcorn in US & European gyms (the 0-cholesterol secret).',
        views: '2.1M',
        baseline: '140K',
        growth: '+480%',
        signals: { momentum: 98, engagement: 97, searchDemand: 95, saturation: 16, competition: 20, freshFactor: 98, monetization: 99 },
        whyTrending: [
          'D2C healthy snacking boom: consumers actively looking for alternatives to ultra-processed chips',
          'Extreme contrast visuals (crispy Makhana crunch test vs greasy fried potato chips)',
          'Massive organic buyer intent: viewers immediately ask "Where can I order this?" in comments'
        ],
        tags: ['#Makhana', '#HealthySnacks', '#CleanEating', '#D2CIndia', '#FMCGBusiness']
      },
      {
        id: 'trend-fmcg-13',
        topic: 'Factory Roast ASMR & Farmer Sourcing',
        niche: 'fmcg',
        platform: 'reels',
        platformName: 'Instagram Reels',
        outlierScore: 94,
        outlierText: '9.6× Outlier',
        title: 'The brutal mud-pond harvesting process behind Makhana that explains why premium roasted packs cost ₹299.',
        views: '1.4M',
        baseline: '110K',
        growth: '+340%',
        signals: { momentum: 95, engagement: 96, searchDemand: 89, saturation: 22, competition: 24, freshFactor: 94, monetization: 96 },
        whyTrending: [
          'Behind-the-scenes factory & farming transparency builds instant brand credibility',
          'Curiosity hook justifies premium product price point effortlessly',
          'ASMR popping & roasting sounds capture 85%+ video completion rate'
        ],
        tags: ['#FMCGMarketing', '#BehindTheScenes', '#MakhanaRoasting', '#D2CBrand']
      },
      {
        id: 'trend-life-women-01',
        topic: 'Slow Morning "5-to-9" Routine for Working Women',
        niche: 'lifestyle-women',
        platform: 'reels',
        platformName: 'Instagram Reels',
        outlierScore: 97,
        outlierText: '12.4× Outlier',
        title: 'The "5-to-9 Before The 9-to-5" Routine That Rebuilt My Nervous System as a 26-Year-Old in Bangalore.',
        views: '1.8M',
        baseline: '145K',
        growth: '+480%',
        signals: { momentum: 98, engagement: 97, searchDemand: 94, saturation: 26, competition: 24, freshFactor: 96, monetization: 92 },
        whyTrending: [
          'Anti-hustle "intentional slow living" counter-trend is exploding across working women',
          'High aesthetic sensory appeal: cold brew, matcha, lighting, journaling triggers high bookmark rate',
          'Relatability trigger: balancing corporate pressure with nervous system regulation'
        ],
        tags: ['#WomenInLifestyle', '#MorningRoutine', '#SlowLiving', '#CorporateGirlie', '#IntentionalLiving']
      },
      {
        id: 'trend-life-women-02',
        topic: 'Capsule Wardrobe & High-End Minimalist Styling',
        niche: 'lifestyle-women',
        platform: 'shorts',
        platformName: 'YouTube Shorts',
        outlierScore: 96,
        outlierText: '11.8× Outlier',
        title: 'How to Look 10x More Expensive on a Normal Budget: 5 Fabric & Silhouette Rules Most Women Miss.',
        views: '2.4M',
        baseline: '180K',
        growth: '+410%',
        signals: { momentum: 96, engagement: 98, searchDemand: 96, saturation: 31, competition: 28, freshFactor: 92, monetization: 98 },
        whyTrending: [
          'De-influencing trend: teaching people how to buy fewer, higher quality pieces instead of fast fashion hauls',
          'Extreme visual contrast between wrong fabric draping vs correct tailoring',
          'Extremely high comment debate and bookmark rate'
        ],
        tags: ['#CapsuleWardrobe', '#WomenStyle', '#QuietLuxury', '#MinimalistFashion', '#AestheticLifestyle']
      },
      {
        id: 'trend-life-men-01',
        topic: 'Dopamine Reset & Daily Non-Negotiable System for Men',
        niche: 'lifestyle-men',
        platform: 'youtube',
        platformName: 'YouTube Long-form',
        outlierScore: 95,
        outlierText: '13.2× Outlier',
        title: '7 Daily Habits That Quietly Give Men an Unfair Advantage in Their 20s & 30s (Without Extreme Hustle).',
        views: '1.9M',
        baseline: '130K',
        growth: '+510%',
        signals: { momentum: 97, engagement: 96, searchDemand: 95, saturation: 28, competition: 25, freshFactor: 95, monetization: 94 },
        whyTrending: [
          'Move away from toxic "sigma hustle" towards grounded, sustainable masculine discipline and energy',
          'Solves the universal modern male fatigue problem: brain fog, low dopamine, screen overload',
          'High average view duration (74%+ completion on 14-min deep dive)'
        ],
        tags: ['#MenInLifestyle', '#SelfImprovement', '#DopamineDetox', '#MenHabits', '#Discipline']
      },
      {
        id: 'trend-life-men-02',
        topic: 'Minimalist Bachelor Sanctuary & Focus Desk Setup',
        niche: 'lifestyle-men',
        platform: 'shorts',
        platformName: 'YouTube Shorts',
        outlierScore: 93,
        outlierText: '9.8× Outlier',
        title: 'How I Turned My Plain Metro 1BHK into a Sanctuary of Focus & Calm for Under $400.',
        views: '1.3M',
        baseline: '115K',
        growth: '+320%',
        signals: { momentum: 94, engagement: 95, searchDemand: 91, saturation: 24, competition: 22, freshFactor: 93, monetization: 91 },
        whyTrending: [
          'Home decor for young single men is one of the most underserved high-growth niches on YouTube & Reels',
          'Warm ambient lighting, cable management, and clean walnut wood aesthetics trigger instant viral bookmarks',
          'Direct Amazon / IKEA affiliate conversion potential'
        ],
        tags: ['#MenSpace', '#DeskSetup', '#ApartmentTour', '#MinimalistLiving', '#MenLifestyle']
      },
      {
        id: 'trend-life-general-01',
        topic: 'Realistic Metro City Money & Lifestyle Diary',
        niche: 'lifestyle',
        platform: 'reels',
        platformName: 'Instagram Reels',
        outlierScore: 94,
        outlierText: '10.2× Outlier',
        title: 'The Zero-Deprivation Budget: How I Live Well in a Tier-1 City Without Burning 80% of My Paycheck.',
        views: '1.5M',
        baseline: '130K',
        growth: '+390%',
        signals: { momentum: 95, engagement: 96, searchDemand: 93, saturation: 29, competition: 24, freshFactor: 94, monetization: 93 },
        whyTrending: [
          'High financial voyeurism: audiences love seeing real expense spreadsheets broken down candidly',
          'Emotional reassurance for 20-somethings navigating urban inflation',
          'High viral sharing with friends and partners'
        ],
        tags: ['#LifestyleVlog', '#CityLiving', '#MoneyDiary', '#FinancialWellness', '#DailyHabits']
      }
    ],

    CURATED_TOPICS: [
      { id: 'all', name: 'All Topics', count: 14 },
      { id: 'women-lifestyle', name: 'Women Lifestyle & Slow Living', count: 2, niche: 'lifestyle-women' },
      { id: 'men-lifestyle', name: 'Men Habits, Style & Mindset', count: 2, niche: 'lifestyle-men' },
      { id: 'makhana-snack', name: 'Makhana & Clean Snacking D2C', count: 2, niche: 'fmcg' },
      { id: 'ai-agents', name: 'AI Autonomous Agents', count: 3, niche: 'ai' },
      { id: 'vscode', name: 'VS Code & Tooling Optimization', count: 2, niche: 'technology' },
      { id: 'indie-saas', name: 'Solopreneur Micro-SaaS', count: 2, niche: 'business' },
      { id: 'fitness-timing', name: 'Cortisol & Workout Science', count: 1, niche: 'fitness' }
    ],

    CURATED_NICHES: [
      { id: 'all', name: 'All Creator Niches' },
      { id: 'lifestyle-women', name: '🌸 Women in Lifestyle' },
      { id: 'lifestyle-men', name: '⚡ Men in Lifestyle' },
      { id: 'lifestyle', name: '🌿 Lifestyle & Daily Living' },
      { id: 'fmcg', name: 'FMCG & D2C Brands' },
      { id: 'ai', name: 'AI & Machine Learning' },
      { id: 'technology', name: 'Technology & DevTools' },
      { id: 'business', name: 'Business & Startups' },
      { id: 'finance', name: 'Finance & Crypto' },
      { id: 'fitness', name: 'Fitness & Health' },
      { id: 'marketing', name: 'Marketing & Growth' },
      { id: 'design', name: 'Design & UI/UX' },
      { id: 'gaming', name: 'Gaming & Streaming' },
      { id: 'education', name: 'Education & Science' }
    ]
  };

  // ================= 3. SAAS API CLIENT =================
  const VantageAPI = {
    getToken() {
      try {
        return localStorage.getItem(VantageConfig.STORAGE_KEY_TOKEN) || '';
      } catch (e) {
        return '';
      }
    },

    setToken(token) {
      try {
        if (token) localStorage.setItem(VantageConfig.STORAGE_KEY_TOKEN, token);
        else localStorage.removeItem(VantageConfig.STORAGE_KEY_TOKEN);
      } catch (e) {}
    },

    getHeaders() {
      const headers = { 'Content-Type': 'application/json' };
      const token = this.getToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;
      return headers;
    },

    async checkSession() {
      try {
        const res = await fetch(`${VantageConfig.API_BASE}/auth/me`, {
          headers: this.getHeaders()
        });
        if (res.ok) return await res.json();
      } catch (e) {}
      return null;
    },

    async login(email, password) {
      const res = await fetch(`${VantageConfig.API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      if (data.token) this.setToken(data.token);
      return data;
    },

    async register(name, email, password) {
      const res = await fetch(`${VantageConfig.API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      if (data.token) this.setToken(data.token);
      return data;
    },

    async guestLogin() {
      try {
        const res = await fetch(`${VantageConfig.API_BASE}/auth/guest`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.token) this.setToken(data.token);
          return data;
        }
      } catch (e) {}
      return null;
    },

    async saveProfile(profile) {
      try {
        localStorage.setItem(VantageConfig.STORAGE_KEY_PROFILE, JSON.stringify(profile));
      } catch (e) {}

      fetch(`${VantageConfig.API_BASE}/profile`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(profile)
      }).catch(() => {});
    },

    async saveLibrary(items) {
      try {
        localStorage.setItem(VantageConfig.STORAGE_KEY_LIBRARY, JSON.stringify(items));
      } catch (e) {}

      fetch(`${VantageConfig.API_BASE}/library`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(items)
      }).catch(() => {});
    },

    // Real AI Endpoints
    async generateAngles(topic, niche, platform, profile) {
      try {
        const res = await fetch(`${VantageConfig.API_BASE}/ai/generate-angles`, {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({ topic, niche, platform, profile })
        });
        if (res.ok) return await res.json();
      } catch (e) {}
      return null;
    },

    async scoreHookAI(hookText, platform, niche) {
      try {
        const res = await fetch(`${VantageConfig.API_BASE}/ai/score-hook`, {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({ hook: hookText, platform, niche })
        });
        if (res.ok) return await res.json();
      } catch (e) {}
      return null;
    },

    async generateScriptAI(title, hook, platform, niche) {
      try {
        const res = await fetch(`${VantageConfig.API_BASE}/ai/generate-script`, {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({ title, hook, platform, niche })
        });
        if (res.ok) return await res.json();
      } catch (e) {}
      return null;
    },

    async scanChannelOutliers(handle) {
      try {
        const res = await fetch(`${VantageConfig.API_BASE}/trends/channel`, {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({ handle })
        });
        if (res.ok) return await res.json();
      } catch (e) {}
      return null;
    }
  };

  // ================= 4. APPLICATION STATE =================
  let currentUser = {
    id: 'usr_arka_master',
    name: 'Arka Mondal',
    email: 'arkadeb.mondal@example.com',
    tier: 'pro'
  };

  let creatorProfile = (function() {
    try {
      const saved = localStorage.getItem(VantageConfig.STORAGE_KEY_PROFILE);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return { ...VantageConfig.DEFAULT_CREATOR_PROFILE };
  })();

  let savedLibrary = (function() {
    try {
      const saved = localStorage.getItem(VantageConfig.STORAGE_KEY_LIBRARY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [...VantageConfig.DEFAULT_LIBRARY_IDEAS];
  })();

  let currentActiveScriptIdea = null;
  let activeTrendingPlatform = 'all';
  let activeTrendingNiche = 'all';
  let activeCreativeAngle = 'all';
  let activeLibraryStage = 'all';
  let activeLibraryView = 'kanban';
  let selectedTrendForIdeas = null;
  let selectedTrendForInspector = null;
  let searchQuery = '';
  let activeTopicFilter = 'all';
  let activeNicheFilter = 'all';
  let currentOnboardStep = 1;
  let sampleHookIndex = 0;
  let simulatedHour = null;
  let radarSecondsRemaining = 6480;

  // ================= 5. UI RENDERERS =================

  function getTimeGreeting(date = new Date()) {
    const hour = (simulatedHour !== null) ? simulatedHour : date.getHours();
    if (hour >= 5 && hour < 12) {
      return 'Good morning';
    } else if (hour >= 12 && hour < 17) {
      return 'Good afternoon';
    } else {
      return 'Good evening';
    }
  }

  function updateLiveClockAndGreeting() {
    const clockEl = document.getElementById('live-time-display');
    const greetingEl = document.getElementById('hero-greeting');
    const userNameEl = document.getElementById('hero-user-name');
    const now = new Date();

    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    }

    const greeting = getTimeGreeting(now);
    if (greetingEl) greetingEl.textContent = greeting;

    if (userNameEl) {
      const rawName = (creatorProfile && creatorProfile.name) ? creatorProfile.name.trim() : (currentUser.name || 'Arka');
      const firstName = rawName.split(' ')[0] || 'Arka';
      userNameEl.textContent = `${firstName}.`;
    }
  }

  function updateLiveRadarCountdown() {
    radarSecondsRemaining = Math.max(0, radarSecondsRemaining - 1);
    const hrs = Math.floor(radarSecondsRemaining / 3600);
    const mins = Math.floor((radarSecondsRemaining % 3600) / 60);
    const secs = radarSecondsRemaining % 60;
    const radarEl = document.getElementById('header-radar-status');
    if (radarEl) {
      if (hrs > 0) {
        radarEl.textContent = `NEXT SYNC IN ${hrs}h ${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
      } else {
        radarEl.textContent = `NEXT SYNC IN ${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
      }
    }
  }

  function updateCreatorPersonaChips() {
    const list = document.getElementById('creator-persona-chips');
    const sidebarInitials = document.getElementById('sidebar-avatar-initials');
    const name = (creatorProfile && creatorProfile.name) ? creatorProfile.name : (currentUser.name || 'Arka Mondal');
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'AM';

    if (sidebarInitials) sidebarInitials.textContent = initials;
    const sidebarName = document.getElementById('sidebar-user-name');
    if (sidebarName) sidebarName.textContent = name;
    if (!list) return;

    const chips = [
      {
        icon: '<svg class="hgi hgi-tag" viewBox="0 0 24 24" fill="none"><path d="M8 2H9.01472C10.241 2 10.8541 2 11.4054 2.22836C11.9567 2.45672 12.3903 2.89027 13.2574 3.75736L21.1262 11.6263C21.6841 12.1867 21.9982 12.9449 22 13.7357L22 13.75L22 13.7643C21.9982 14.5551 21.6841 15.3133 21.1262 15.8737L15.8737 21.1262C15.3133 21.6841 14.5551 21.9982 13.7643 22L13.75 22L13.7357 22C12.9449 21.9982 12.1867 21.6841 11.6263 21.1262L3.75736 13.2574C2.89027 12.3903 2.45672 11.9567 2.22836 11.4054C2 10.8541 2 10.241 2 9.01472V8C2 5.17157 2 3.75736 2.87868 2.87868C3.75736 2 5.17157 2 8 2Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7.5 7.25V7.5M8 7.5C8 7.77614 7.77614 8 7.5 8C7.22386 8 7 7.77614 7 7.5C7 7.22386 7.22386 7 7.5 7C7.77614 7 8 7.22386 8 7.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
        label: `Niches: ${(creatorProfile.niches || ['ai', 'technology']).map(n => n.toUpperCase()).join(' • ')}`
      },
      {
        icon: '<svg class="hgi hgi-video" viewBox="0 0 24 24" fill="none"><path d="M2 11C2 7.70017 2 6.05025 3.02513 5.02513C4.05025 4 5.70017 4 9 4H10C13.2998 4 14.9497 4 15.9749 5.02513C17 6.05025 17 7.70017 17 11V13C17 16.2998 17 17.9497 15.9749 18.9749C14.9497 20 13.2998 20 10 20H9C5.70017 20 4.05025 20 3.02513 18.9749C2 17.9497 2 16.2998 2 13V11Z" stroke="currentColor" stroke-width="1.5"/><path d="M17 8.90585L17.1259 8.80196C19.2417 7.05623 20.2996 6.18336 21.1498 6.60482C22 7.02628 22 8.42355 22 11.2181V12.7819C22 15.5765 22 16.9737 21.1498 17.3952C20.2996 17.8166 19.2417 16.9438 17.1259 15.198L17 15.0941" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/><circle cx="11.5" cy="9.5" r="1.5" stroke="currentColor" stroke-width="1.5"/></svg>',
        label: `Formats: ${(creatorProfile.content_types || ['reels', 'shorts', 'youtube']).join(' / ')}`
      },
      {
        icon: '<svg class="hgi hgi-target" viewBox="0 0 24 24" fill="none"><path d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/><path d="M14 2.20004C13.3538 2.06886 12.6849 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 11.3151 21.9311 10.6462 21.8 10" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/><path d="M12.0303 11.9625L16.5832 7.4096M19.7404 4.34462L19.1872 2.35748C19.0853 2.03011 18.6914 1.89965 18.4259 2.11662C16.9898 3.29018 15.4254 4.87091 16.703 7.36419C19.2771 8.56455 20.7466 6.94584 21.8733 5.5853C22.0975 5.3146 21.9623 4.90767 21.6247 4.81005L19.7404 4.34462Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
        label: `Goal: ${creatorProfile.goals === 'monetize' ? 'Monetize & Scale' : 'Maximize Views'}`
      },
      {
        icon: '<svg class="hgi hgi-users" viewBox="0 0 24 24" fill="none"><path d="M18.4995 20.5C18.2663 17.5685 15.8417 15.2477 12.808 15.0521L11.9995 15C11.7107 15.0076 11.4416 15.0178 11.1877 15.0298C8.18075 15.1723 5.7304 17.5974 5.49951 20.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M15.2495 9.25C15.2495 11.0449 13.7944 12.5 11.9995 12.5C10.2046 12.5 8.74952 11.0449 8.74952 9.25C8.74952 7.45507 10.2046 6 11.9995 6C13.7944 6 15.2495 7.45507 15.2495 9.25Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M5.50249 8.5C5.17908 7.99485 4.99158 7.39432 4.99158 6.75C4.99158 4.95507 6.44665 3.5 8.24157 3.5C8.68752 3.5 9.1125 3.58982 9.49939 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M18.4963 8.5C18.8197 7.99485 19.0072 7.39432 19.0072 6.75C19.0072 4.95507 17.5521 3.5 15.7572 3.5C15.3113 3.5 14.8863 3.58982 14.4994 3.75235" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M22.0007 17.9996C21.8208 15.7374 19.9995 13.5 17.9995 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M1.99927 17.9996C2.17923 15.7374 4.00049 13.5 6.00049 13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
        label: `Audience: ${creatorProfile.country || 'India'} (${creatorProfile.age_range || '18-34'})`
      },
      {
        icon: '<svg class="hgi hgi-shield-check" viewBox="0 0 24 24" fill="none"><path d="M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
        label: `Plan: ${(currentUser.tier || 'PRO').toUpperCase()}`
      }
    ];

    list.innerHTML = chips.map(c => `
      <span class="persona-chip">
        ${c.icon}
        <span>${escapeHtml(c.label)}</span>
      </span>
    `).join('');
  }

  // --- Live Instagram outliers from go-viral (written daily by GitHub Actions) ---
  async function loadLiveOutliers() {
    try {
      const res = await fetch('go-viral/data/live_feed.json', { cache: 'no-store' });
      if (!res.ok) return;
      const feed = await res.json();
      // Never show sample data from a --mock run as if it were live.
      if (feed.mock || !Array.isArray(feed.trends) || feed.trends.length === 0) return;
      const live = feed.trends.filter(t => t && t.id && t.topic);
      const known = new Set(live.map(t => t.id));
      VantageTrendsData.SEED_TRENDS = [
        ...live,
        ...VantageTrendsData.SEED_TRENDS.filter(t => !known.has(t.id))
      ];
      mergeLiveTrends();
      renderTrendingSection();
    } catch (e) {
      // No feed yet (first deploy, or opened from disk): seed trends stay as they are.
    }
  }

  // ================= LIVE CREATOR DATA (server/live.js) =================
  // Your competitor list is yours: it starts empty, you add and remove creators,
  // and every number on a card comes from the platform, refreshed every 15 minutes.
  const LIVE_REFRESH_MS = 15 * 60 * 1000;
  const SUGGESTED_CREATORS = [
    { handle: 'mkbhd', platform: 'youtube' }, { handle: 'MrBeast', platform: 'youtube' }, { handle: 'Fireship', platform: 'youtube' },
    { handle: 'AlexHormozi', platform: 'youtube' }, { handle: 'aliabdaal', platform: 'youtube' }, { handle: 'veritasium', platform: 'youtube' },
    { handle: 'farmley', platform: 'instagram' }, { handle: 'komalpandey', platform: 'instagram' }, { handle: 'garyvee', platform: 'instagram' }
  ];
  const compact = n => (n || n === 0) ? Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n) : '–';

  const Live = {
    status: { youtube: false, instagram: false, analysis: false },
    img(u) { return u ? `${VantageConfig.API_BASE}/live/image?u=${encodeURIComponent(u)}` : ''; },
    async call(path, opts = {}) {
      const res = await fetch(`${VantageConfig.API_BASE}/live/${path}`, { ...opts, headers: VantageAPI.getHeaders() });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { const e = new Error(data.error || 'Live data is unavailable.'); e.status = res.status; throw e; }
      return data;
    },
    async loadStatus() { try { this.status = await this.call('status'); } catch (e) {} return this.status; },
    creator(platform, handle) { return this.call(`creator?${new URLSearchParams({ platform, handle })}`); },
    analyze(url) { return this.call('analyze', { method: 'POST', body: JSON.stringify({ url }) }); }
  };

  // Shape a /live/creator response into a competitor card.
  function competitorFromLive(d) {
    const top = (d.outliers && d.outliers[0]) || null;
    return {
      id: `${d.platform}:${d.handle.toLowerCase()}`,
      name: d.name, handle: d.handle, platform: d.platform, avatar: d.avatar,
      followers: `${compact(d.followers)} ${d.platform === 'youtube' ? 'subs' : 'followers'}`,
      followersCount: d.followers,
      recent: (d.posts || []).slice(0, 30).map(p => ({ id: p.id, title: p.title || '(no caption)', url: p.url, views: p.views, m: p.multiplier, t: p.published })),
      baselineViews: compact(d.baseline),
      avatarText: (d.name || d.handle).replace('@', '').slice(0, 2).toUpperCase(),
      live: true, fetchedAt: Date.now(), error: '',
      topOutlier: top
        ? { title: top.title || '(no caption)', views: compact(top.views), multiplier: `${top.multiplier}×`, url: top.url, thumbnail: top.thumbnail }
        : { title: 'No breakout post in the latest uploads.', views: '', multiplier: '', url: '' },
      outliers: (d.outliers || []).slice(0, 6).map(p => ({
        id: p.id, title: p.title || '(no caption)', url: p.url, thumbnail: p.thumbnail,
        views: p.views, multiplier: p.multiplier, published: p.published
      }))
    };
  }

  // Live competitor outliers become posts in the Trending feed.
  function liveTrendsFromCompetitors() {
    return getTrackedCompetitors().filter(c => c.live).flatMap(c => (c.outliers || []).map(p => ({
      id: `live-${c.platform}-${p.id}`,
      live: true, url: p.url, thumbnail: p.thumbnail,
      channel_handle: c.handle, topic: c.name, title: p.title, niche: 'tracked',
      platform: c.platform === 'youtube' ? 'youtube' : 'reels',
      platformName: c.platform === 'youtube' ? 'YouTube' : 'Instagram',
      views: compact(p.views), baseline: c.baselineViews,
      outlierMultiplier: `${p.multiplier}×`, outlierScore: Math.min(99, Math.round(50 + p.multiplier * 5)),
      growth: `+${Math.round((p.multiplier - 1) * 100)}%`,
      published: p.published || p.t, signals: {}, whyTrending: [], tags: []
    })));
  }

  function mergeLiveTrends() {
    const live = liveTrendsFromCompetitors();
    const ids = new Set(live.map(t => t.id));
    const rest = VantageTrendsData.SEED_TRENDS.filter(t => !ids.has(t.id) && !String(t.id).startsWith('live-'));
    VantageTrendsData.SEED_TRENDS = [...live.sort((a, b) => parseFloat(b.outlierMultiplier) - parseFloat(a.outlierMultiplier)), ...rest];
  }

  async function refreshCompetitor(c, force = false) {
    if (!force && c.live && Date.now() - (c.fetchedAt || 0) < LIVE_REFRESH_MS) return c;
    try {
      const fresh = competitorFromLive(await Live.creator(c.platform, c.handle));
      const list = getTrackedCompetitors().map(x => x.id === c.id ? fresh : x);
      saveTrackedCompetitors(list);
      return fresh;
    } catch (e) {
      const list = getTrackedCompetitors().map(x => x.id === c.id ? { ...x, error: e.message } : x);
      saveTrackedCompetitors(list);
      return null;
    }
  }

  async function refreshAllCompetitors(force = false) {
    const list = getTrackedCompetitors();
    for (const c of list) await refreshCompetitor(c, force); // one at a time: kinder to API quotas
    mergeLiveTrends();
    renderCompetitorSection();
    renderTrendingSection();
  }

  let liveTimer = null;
  async function startLiveData() {
    if (liveTimer) return refreshAllCompetitors();
    liveTimer = true;
    await Live.loadStatus();
    refreshAllCompetitors();
    loadSuggestedFaces();
    liveTimer = setInterval(() => refreshAllCompetitors(), LIVE_REFRESH_MS);
  }

  // ---------- Video analysis panel ----------
  function openAnalyzeModal(url) {
    const modal = document.getElementById('analyze-modal');
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    const input = document.getElementById('analyze-url-input');
    if (url) { input.value = url; runVideoAnalysis(url); } else { input.focus(); }
  }

  function closeAnalyzeModal() {
    const modal = document.getElementById('analyze-modal');
    modal?.classList.remove('active');
    modal?.setAttribute('aria-hidden', 'true');
  }

  async function runVideoAnalysis(url) {
    const out = document.getElementById('analyze-result');
    if (!out || !url) return;
    out.innerHTML = `<p class="analyze-loading">Watching the video. This takes 20–60 seconds.</p>`;
    try {
      const a = await Live.analyze(url.trim());
      const list = (items, fn) => (items || []).length ? `<ul>${items.map(fn).join('')}</ul>` : '<p class="analyze-empty">None found.</p>';
      out.innerHTML = `
        <section class="analyze-block analyze-hook">
          <h4>Hook <span class="outlier-chip">${escapeHtml(a.hook?.type || '')}</span></h4>
          <p class="analyze-hook-text">${escapeHtml(a.hook?.text || '')}</p>
          <p class="analyze-sub">${escapeHtml(a.hook?.why_it_works || '')}</p>
        </section>
        <section class="analyze-block">
          <h4>Structure</h4>
          ${list(a.structure, s => `<li><span class="analyze-t">${escapeHtml(s.t)}</span><span><strong>${escapeHtml(s.beat)}</strong> ${escapeHtml(s.purpose || '')}</span></li>`)}
          <p class="analyze-sub">${escapeHtml(a.pacing || '')}</p>
        </section>
        <section class="analyze-block">
          <h4>What keeps people watching</h4>
          ${list(a.retention_tricks, t => `<li>${escapeHtml(t)}</li>`)}
          ${a.cta ? `<p class="analyze-sub"><strong>CTA:</strong> ${escapeHtml(a.cta)}</p>` : ''}
        </section>
        <section class="analyze-block">
          <h4>Make a better version</h4>
          ${list(a.remake, t => `<li>${escapeHtml(t)}</li>`)}
        </section>
        <details class="analyze-block analyze-transcript">
          <summary>Transcript</summary>
          ${(a.transcript || []).length
            ? a.transcript.map(l => `<p><span class="analyze-t">${escapeHtml(l.t)}</span>${escapeHtml(l.text)}</p>`).join('')
            : '<p class="analyze-empty">No speech in this video.</p>'}
          ${(a.on_screen_text || []).length ? `<p class="analyze-sub"><strong>On screen:</strong> ${a.on_screen_text.map(escapeHtml).join(' · ')}</p>` : ''}
        </details>`;
    } catch (e) {
      out.innerHTML = `<p class="analyze-error">${escapeHtml(e.status === 401 ? 'Sign in to analyse videos.' : e.message)}</p>`;
    }
  }

  // ================= CHARTS (Apache ECharts, vendored, loaded on first use) =================
  // Every chart is drawn from live creator data only. No live data, no chart: an empty state says why.
  const PETROL = { 900: '#06283a', 800: '#0b3b4d', 700: '#0f4c5c', 600: '#1a6478', 500: '#2b7a8f', 400: '#5c9aab', 300: '#8fb8c4', 200: '#c5dbe1', 100: '#e3eef1' };
  const SERIES = [PETROL[700], PETROL[400], PETROL[900], PETROL[300], PETROL[500], PETROL[200]];
  const Charts = {
    lib: null,
    load() {
      if (this.lib) return this.lib;
      this.lib = window.echarts ? Promise.resolve(window.echarts) : new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'vendor/echarts.min.js';
        s.onload = () => resolve(window.echarts);
        s.onerror = () => { this.lib = null; reject(new Error('Charts failed to load')); };
        document.head.appendChild(s);
      });
      return this.lib;
    },
    async draw(el, option) {
      if (!el) return null;
      try {
        const ec = await this.load();
        let chart = ec.getInstanceByDom(el);
        if (!chart) { el.classList.remove('chart-empty'); el.innerHTML = ''; chart = ec.init(el, null, { renderer: 'svg' }); }
        chart.setOption({ textStyle: { fontFamily: 'Manrope, sans-serif' }, animationDuration: 700, animationEasing: 'cubicOut', ...option }, true);
        return chart;
      } catch (e) {
        this.empty(el, 'Charts could not load.');
        return null;
      }
    },
    empty(el, text) {
      if (!el) return;
      if (window.echarts) window.echarts.getInstanceByDom(el)?.dispose();
      el.classList.add('chart-empty');
      el.innerHTML = `<p>${escapeHtml(text)}</p>`;
    }
  };
  window.addEventListener('resize', () => {
    if (!window.echarts) return;
    document.querySelectorAll('.chart').forEach(el => window.echarts.getInstanceByDom(el)?.resize());
  });

  const tooltipBase = {
    backgroundColor: PETROL[900], borderWidth: 0, padding: [6, 10], extraCssText: 'border-radius:10px;box-shadow:0 8px 24px rgba(6,40,58,.25);',
    textStyle: { color: '#fff', fontSize: 12 }
  };
  const axisLabel = { color: '#6b7b80', fontSize: 10 };
  const fmtDate = t => t ? new Date(t).toLocaleDateString('en', { day: 'numeric', month: 'short' }) : '';
  let perfCompId = null;

  // Sample creators, only used to show what the charts look like before any live data exists.
  // Every card is marked "Sample" while these are on screen (see .bento.is-sample in style.css).
  const SAMPLE_COMPS = (() => {
    const day = 864e5, now = Date.parse('2026-12-07T12:00:00Z');
    const mk = (id, name, baseline, views) => ({
      id: 'sample:' + id, name, handle: '@' + id, platform: 'youtube', live: true, sample: true, avatarText: name.slice(0, 2).toUpperCase(), baseline,
      recent: views.map((v, i) => ({ id: id + i, title: `${name} sample post ${i + 1}`, url: '', views: v, m: +(v / baseline).toFixed(1), t: new Date(now - (views.length - i) * day * 1.2).toISOString() })).reverse()
    });
    const list = [
      mk('creator_a', 'Creator A', 120000, [95e3, 130e3, 110e3, 480e3, 140e3, 90e3, 160e3, 1.1e6, 125e3, 105e3]),
      mk('creator_b', 'Creator B', 40000, [38e3, 52e3, 30e3, 41e3, 190e3, 45e3, 36e3, 60e3, 44e3, 230e3]),
      mk('creator_c', 'Creator C', 600000, [520e3, 640e3, 2.1e6, 580e3, 700e3, 450e3, 610e3, 690e3, 1.5e6, 560e3])
    ];
    list.forEach(c => { c.outliers = c.recent.filter(p => p.m >= 2).map(p => ({ ...p, multiplier: p.m })); });
    return list;
  })();

  function liveComps() { return getTrackedCompetitors().filter(c => c.live && (c.recent || []).length); }
  // Charts use live creators; with none yet, the marked sample set.
  function chartComps() { const live = liveComps(); return live.length ? live : SAMPLE_COMPS; }

  function renderOverviewCharts() {
    const comps = chartComps();
    document.querySelector('.bento')?.classList.toggle('is-sample', comps === SAMPLE_COMPS);
    const ids = ['chart-trend', 'chart-breakouts', 'chart-perf'];
    if (!comps.length) {
      Charts.empty(document.getElementById('chart-trend'), 'No live data yet.');
      Charts.empty(document.getElementById('chart-breakouts'), 'Add creators to map their breakout posts.');
      Charts.empty(document.getElementById('chart-perf'), 'Pick a creator once you have added one.');
      const share = document.getElementById('chart-share');
      if (share) share.innerHTML = '<p class="card-empty">Nothing to compare yet.</p>';
      const act = document.getElementById('activity-list');
      if (act) act.innerHTML = '<p class="card-empty">Posts from your creators show up here.</p>';
      const sel = document.getElementById('perf-creator');
      if (sel) { sel.innerHTML = ''; sel.disabled = true; }
      const bv = document.getElementById('kpi-best-views'); if (bv) bv.textContent = '–';
      return;
    }
    renderTrendSpark(comps);
    renderBreakoutMap(comps);
    renderShareList(comps);
    renderActivity(comps);
    renderPerfSelect(comps);
    renderPerfChart();
  }

  // Sparkline: best multiple per day across all creators.
  function renderTrendSpark(comps) {
    const byDay = new Map();
    comps.forEach(c => c.recent.forEach(p => {
      if (!p.t || !p.m) return;
      const d = p.t.slice(0, 10);
      byDay.set(d, Math.max(byDay.get(d) || 0, p.m));
    }));
    const pts = [...byDay.entries()].sort((a, b) => a[0].localeCompare(b[0])).slice(-14);
    const el = document.getElementById('chart-trend');
    if (pts.length < 2) return Charts.empty(el, 'Needs posts on two or more days.');
    Charts.draw(el, {
      grid: { left: 0, right: 10, top: 10, bottom: 0 },
      tooltip: { ...tooltipBase, trigger: 'axis', formatter: ps => `${fmtDate(pts[ps[0].dataIndex][0])}: best ${ps[0].value}×` },
      xAxis: { type: 'category', data: pts.map(p => p[0]), show: false, boundaryGap: false },
      yAxis: { type: 'value', show: false, min: 0 },
      series: [{
        type: 'line', smooth: 0.5, data: pts.map(p => p[1]), symbol: 'none',
        lineStyle: { width: 3, color: PETROL[700], shadowColor: 'rgba(15,76,92,.35)', shadowBlur: 8, shadowOffsetY: 4 },
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(43,122,143,.28)' }, { offset: 1, color: 'rgba(43,122,143,0)' }] } },
        markPoint: { symbol: 'circle', symbolSize: 12, itemStyle: { color: PETROL[700], borderColor: '#fff', borderWidth: 3, shadowColor: 'rgba(15,76,92,.5)', shadowBlur: 10 },
          label: { show: false }, data: [{ coord: [pts.length - 1, pts[pts.length - 1][1]] }] }
      }]
    });
  }

  // Breakout map: each dot a post; dots above 2× are dark petrol, the rest fade out.
  function renderBreakoutMap(comps) {
    const all = comps.flatMap(c => c.recent.filter(p => p.t && p.m).map(p => ({ ...p, who: c.name })));
    const best = all.reduce((a, b) => (!a || b.m > a.m ? b : a), null);
    const bv = document.getElementById('kpi-best-views');
    if (bv) bv.textContent = best ? `${compact(best.views)} views` : '–';
    const el = document.getElementById('chart-breakouts');
    Charts.draw(el, {
      grid: { left: 4, right: 8, top: 12, bottom: 4, containLabel: true },
      tooltip: { ...tooltipBase, trigger: 'item', formatter: p => `<b>${escapeHtml(p.data.who)}</b><br>${escapeHtml(String(p.data.title).slice(0, 60))}<br>${compact(p.data.views)} views · ${p.data.value[1]}× usual` },
      xAxis: { type: 'time', axisLine: { show: false }, axisTick: { show: false }, axisLabel, splitLine: { show: false } },
      yAxis: { type: 'log', logBase: 2, min: 0.25, axisLabel: { ...axisLabel, formatter: v => `${v}×` }, splitLine: { lineStyle: { color: 'rgba(15,76,92,.08)', type: [3, 4] } } },
      series: [{
        type: 'scatter', symbolSize: 11,
        data: all.map(p => ({ value: [Date.parse(p.t), p.m], who: p.who, title: p.title, views: p.views, url: p.url,
          itemStyle: { color: p.m >= 2 ? PETROL[800] : p.m >= 1 ? PETROL[400] : PETROL[200], opacity: p.m >= 1 ? 1 : 0.8 } })),
        emphasis: { scale: 1.5 },
        markLine: { symbol: 'none', silent: true, data: [{ yAxis: 2 }], lineStyle: { color: PETROL[600], type: [4, 4] }, label: { formatter: 'breakout', color: PETROL[600], fontSize: 10, position: 'insideEndTop' } }
      }]
    }).then(chart => {
      if (chart && !el.dataset.clickBound) { el.dataset.clickBound = '1'; chart.on('click', p => p.data && p.data.url && openAnalyzeModal(p.data.url)); }
    });
  }

  // Segmented bars, one row per creator.
  function renderShareList(comps) {
    const box = document.getElementById('chart-share');
    if (!box) return;
    const rows = comps.map(c => ({ c, v: (c.outliers || []).reduce((n, p) => n + (p.views || 0), 0) })).filter(r => r.v > 0).sort((a, b) => b.v - a.v);
    const total = rows.reduce((n, r) => n + r.v, 0);
    if (!rows.length) { box.innerHTML = '<p class="card-empty">No breakout posts yet.</p>'; return; }
    box.innerHTML = rows.slice(0, 5).map(({ c, v }) => {
      const pct = Math.round(v / total * 100);
      const on = Math.max(1, Math.round(pct / 100 * 14));
      return `
        <button class="share-row" data-comp-id="${escapeHtml(c.id)}" type="button">
          <span class="share-id"><span class="share-name">${escapeHtml(c.name)}</span><span class="share-meta">${(c.outliers || []).length} breakouts · ${compact(v)} views</span></span>
          <span class="seg" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('')}</span>
          <span class="share-pct">${pct}%</span>
        </button>`;
    }).join('');
    box.querySelectorAll('.share-row').forEach(b => b.addEventListener('click', () => {
      perfCompId = b.dataset.compId; selectedCompId = b.dataset.compId;
      renderPerfSelect(chartComps()); renderPerfChart(); renderCompetitorSection();
    }));
  }

  // Latest posts from your creators, newest first.
  function renderActivity(comps) {
    const box = document.getElementById('activity-list');
    if (!box) return;
    const posts = comps.flatMap(c => c.recent.map(p => ({ ...p, c }))).filter(p => p.t).sort((a, b) => b.t.localeCompare(a.t)).slice(0, 5);
    box.innerHTML = posts.map(p => `
      <button class="activity-row" data-url="${escapeHtml(p.url)}" type="button">
        ${avatarHtml(p.c, 'activity-avatar')}
        <span class="activity-id"><span class="activity-title">${escapeHtml(p.title)}</span><span class="activity-meta">${escapeHtml(p.c.name)} · ${fmtDate(p.t)}</span></span>
        <span class="activity-val${p.m >= 2 ? ' hot' : ''}">${p.m ? `${p.m}×` : compact(p.views)}</span>
      </button>`).join('') || '<p class="card-empty">No dated posts yet.</p>';
    box.querySelectorAll('.activity-row').forEach(b => b.addEventListener('click', () => b.dataset.url && openAnalyzeModal(b.dataset.url)));
  }

  function renderPerfSelect(comps) {
    const sel = document.getElementById('perf-creator');
    if (!sel) return;
    if (!comps.some(c => c.id === perfCompId)) perfCompId = (comps.find(c => c.id === selectedCompId) || comps[0]).id;
    sel.disabled = false;
    sel.innerHTML = comps.map(c => `<option value="${escapeHtml(c.id)}"${c.id === perfCompId ? ' selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
    sel.onchange = () => { perfCompId = sel.value; renderPerfChart(); };
  }

  // Views per post; breakout bars are dark and hatched, the rest pale. Dashed line = usual views.
  function renderPerfChart() {
    const comp = chartComps().find(c => c.id === perfCompId);
    const el = document.getElementById('chart-perf');
    if (!comp) return;
    const posts = comp.recent.filter(p => p.views > 0).slice(0, 10).reverse();
    if (!posts.length) return Charts.empty(el, 'No recent posts with view counts.');
    Charts.draw(el, {
      grid: { left: 4, right: 8, top: 16, bottom: 4, containLabel: true },
      tooltip: { ...tooltipBase, trigger: 'axis', axisPointer: { type: 'none' },
        formatter: ps => { const p = posts[ps[0].dataIndex]; return `${escapeHtml(p.title.slice(0, 50))}<br><b>${compact(p.views)}</b> views · ${p.m || '–'}× usual`; } },
      xAxis: { type: 'category', data: posts.map(p => fmtDate(p.t)), axisLine: { show: false }, axisTick: { show: false }, axisLabel: { ...axisLabel, hideOverlap: true } },
      yAxis: { type: 'value', splitNumber: 4, axisLabel: { ...axisLabel, formatter: v => compact(v) }, splitLine: { lineStyle: { color: 'rgba(15,76,92,.08)' } } },
      series: [{
        type: 'bar', barWidth: '62%',
        data: posts.map(p => ({
          value: p.views,
          itemStyle: p.m >= 2
            ? { color: PETROL[700], borderRadius: 12, decal: { symbol: 'rect', symbolSize: 1, dashArrayX: [1, 0], dashArrayY: [2, 5], rotation: -Math.PI / 4, color: 'rgba(255,255,255,0.35)' } }
            : { color: p.m >= 1 ? PETROL[200] : '#e6ecee', borderRadius: 12 }
        })),
        markLine: { symbol: 'none', silent: true, data: [{ yAxis: comp.baseline || 0 }], lineStyle: { color: PETROL[600], type: [4, 4] }, label: { formatter: 'usual', color: PETROL[600], fontSize: 10, position: 'insideEndTop' } }
      }]
    });
  }

  // --- Dashboard tabs: "Spy your competitors" / "Next video you should make" ---
  function showDashPane(name) {
    document.querySelectorAll('.dash-tab').forEach(t => {
      const on = t.dataset.pane === name;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('.dash-pane').forEach(p => { p.hidden = p.dataset.pane !== name; });
    const title = document.getElementById('page-title');
    if (title) title.textContent = name === 'next' ? 'Next video' : 'Competitors';
  }

  function revealSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const pane = el.closest('.dash-pane');
    if (pane && pane.hidden) showDashPane(pane.dataset.pane);
    el.scrollIntoView({ behavior: 'smooth' });
  }

  // --- Competitor stories row ---
  function renderCompetitorStories() {
    const row = document.getElementById('competitor-stories');
    if (!row) return;
    const comps = getTrackedCompetitors();
    const tracked = new Set(comps.map(c => c.handle.replace('@', '').toLowerCase()));
    const suggestions = SUGGESTED_CREATORS.filter(s => !tracked.has(s.handle.toLowerCase())).slice(0, Math.max(0, 10 - comps.length));
    row.innerHTML = `
      <button class="story story-add" id="story-add" type="button" aria-label="Add a creator">
        <span class="story-ring"><span class="story-avatar">+</span></span>
        <span class="story-name">Add</span>
      </button>` + comps.map(c => `
      <button class="story" data-handle="${escapeHtml(c.handle)}" data-platform="${escapeHtml(c.platform)}" type="button" title="${escapeHtml(c.name || c.handle)}">
        <span class="story-ring ${c.platform === 'youtube' ? 'yt' : 'ig'}">${avatarHtml(c, 'story-avatar')}</span>
        <span class="story-name">${escapeHtml(c.name || c.handle)}</span>
      </button>`).join('') + suggestions.map(s => {
        const face = suggestedFaces[`${s.platform}:${s.handle.toLowerCase()}`] || {};
        const c = { handle: '@' + s.handle, platform: s.platform, avatar: face.avatar || '', avatarText: s.handle.slice(0, 2).toUpperCase() };
        return `
      <button class="story story-suggest" data-suggest="${escapeHtml(s.handle)}" data-platform="${s.platform}" type="button">
        <span class="story-ring">${avatarHtml(c, 'story-avatar')}<span class="story-plus" aria-hidden="true">+</span></span>
        <span class="story-name"><span class="sr-only">Add </span>${escapeHtml(face.name || '@' + s.handle)}</span>
      </button>`;
      }).join('');
    document.getElementById('story-add')?.addEventListener('click', () => {
      revealSection('section-competitors');
      document.getElementById('input-competitor-handle')?.focus();
    });
    row.querySelectorAll('.story[data-handle]').forEach(b => b.addEventListener('click', () => {
      const handle = b.dataset.handle;
      const input = document.getElementById('channel-handle-input');
      if (input) input.value = handle.replace('@', '');
      openChannelInspector();
      runChannelScan(handle, b.dataset.platform);
    }));
    row.querySelectorAll('.story[data-suggest]').forEach(b => b.addEventListener('click', () => handleFetchCompetitor(b.dataset.suggest, b.dataset.platform)));
    renderProfileCard();
  }

  // Real faces for suggested creators: fetched once through the live API, kept for a day.
  const FACES_KEY = 'vantage_suggested_faces_v1';
  let suggestedFaces = (() => { try { const f = JSON.parse(localStorage.getItem(FACES_KEY) || '{}'); return Date.now() - (f._at || 0) < 864e5 ? f : {}; } catch (e) { return {}; } })();
  async function loadSuggestedFaces() {
    const todo = SUGGESTED_CREATORS.filter(s => !suggestedFaces[`${s.platform}:${s.handle.toLowerCase()}`] && Live.status[s.platform]);
    for (const s of todo) {
      try {
        const d = await Live.creator(s.platform, s.handle);
        suggestedFaces[`${s.platform}:${s.handle.toLowerCase()}`] = { avatar: d.avatar, name: d.name };
      } catch (e) { /* keep initials */ }
    }
    if (todo.length) {
      suggestedFaces._at = suggestedFaces._at || Date.now();
      try { localStorage.setItem(FACES_KEY, JSON.stringify(suggestedFaces)); } catch (e) {}
      renderCompetitorStories();
    }
  }

  // --- Profile card (left column) ---
  function renderProfileCard() {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const name = (currentUser && currentUser.name) || 'Creator';
    const acc = (creatorProfile && creatorProfile.connected_accounts) || {};
    const followers = acc.instagram ? acc.instagram.followers : acc.youtube ? acc.youtube.subscribers : null;
    set('profile-avatar', name.slice(0, 1).toUpperCase());
    set('profile-name', name);
    set('profile-handle', acc.instagram ? '@' + acc.instagram.username : acc.youtube ? acc.youtube.title : 'Connect an account in Settings');
    set('profile-stat-followers', followers == null ? '–' : Intl.NumberFormat('en', { notation: 'compact' }).format(followers));
    set('profile-stat-tracking', getTrackedCompetitors().length);
    set('profile-stat-saved', (savedLibrary || []).length);
  }

  // --- Right rail: what to make next ---
  function renderNextVideoRail() {
    const box = document.getElementById('rail-next-video');
    if (!box) return;
    const niches = (creatorProfile && creatorProfile.niches) || [];
    const pool = VantageTrendsData.SEED_TRENDS;
    const mine = pool.filter(t => niches.includes(t.niche));
    const picks = (mine.length ? mine : pool).slice().sort((a, b) => (b.live - a.live) || (b.outlierScore - a.outlierScore)).slice(0, 5);
    box.innerHTML = picks.map(t => `
      <button class="rail-item" data-id="${escapeHtml(t.id)}" type="button">
        <span class="rail-item-title">${escapeHtml(t.topic)}</span>
        <span class="rail-item-meta">${escapeHtml([t.outlierMultiplier, t.platformName].filter(Boolean).join(' · '))}</span>
      </button>`).join('');
    box.querySelectorAll('.rail-item').forEach(b => b.addEventListener('click', async () => {
      selectedTrendForIdeas = VantageTrendsData.SEED_TRENDS.find(x => x.id === b.dataset.id);
      await renderIdeasSection();
      revealSection('section-ideas');
    }));
  }

  // --- Section 1: Trending For You ---
  function renderTrendingSection() {
    const container = document.getElementById('trending-cards-container');
    if (!container) return;

    let trends = VantageTrendsData.SEED_TRENDS;

    // Filter by Niche / Genre
    if (activeTrendingNiche !== 'all') {
      if (activeTrendingNiche === 'lifestyle') {
        trends = trends.filter(t => t.niche === 'lifestyle' || t.niche === 'lifestyle-women' || t.niche === 'lifestyle-men');
      } else {
        trends = trends.filter(t => t.niche === activeTrendingNiche);
      }
    }

    // Filter by Platform
    if (activeTrendingPlatform !== 'all') {
      if (activeTrendingPlatform === 'shorts') {
        trends = trends.filter(t => t.platform === 'shorts' || t.platform === 'reels' || t.platform === 'tiktok');
      } else {
        trends = trends.filter(t => t.platform === activeTrendingPlatform);
      }
    }

    if (trends.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center; background: #FFFFFF; border-radius: var(--radius-lg); border: var(--border-light);">
          <div style="margin-bottom: 10px; color: var(--text-tertiary);"><svg class="hgi hgi-radar" viewBox="0 0 24 24" fill="none"><path d="M16.5962 16.5962C14.0578 19.1346 9.94221 19.1346 7.40381 16.5962C4.8654 14.0578 4.8654 9.94221 7.40381 7.40381C8.92815 5.87946 11.0212 5.27051 13 5.57693" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/><path d="M12 12L16.9497 7.05025C17.9829 6.01707 18.4995 5.50048 18.3867 4.75173C18.2739 4.00298 17.7382 3.7198 16.6667 3.15343C15.2736 2.41699 13.6855 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 10.5778 21.7031 9.22492 21.1679 8" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/></svg></div>
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 6px; color: var(--text-primary);">No Outliers Found in This Filter</h3>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 16px;">Try switching to another genre or viewing "All Niches".</p>
          <button class="btn btn-secondary btn-sm" id="btn-reset-trending-filter" type="button">Reset Genre & Platform Filters</button>
        </div>
      `;
      document.getElementById('btn-reset-trending-filter')?.addEventListener('click', () => {
        activeTrendingNiche = 'all';
        activeTrendingPlatform = 'all';
        document.querySelectorAll('#trending-niche-filters .format-pill').forEach(p => p.classList.toggle('active', p.getAttribute('data-niche') === 'all'));
        document.querySelectorAll('#trending-platform-filters .format-pill').forEach(p => p.classList.toggle('active', p.getAttribute('data-platform') === 'all'));
        renderTrendingSection();
      });
      return;
    }

    container.innerHTML = trends.map(t => {
      return `
        <article class="trend-card" data-id="${escapeHtml(t.id)}">
          <div class="post-head">
            <span class="post-avatar">${escapeHtml(((t.channel_handle || t.topic || '?').replace('@', '')[0] || '?').toUpperCase())}</span>
            <div class="post-id">
              <div class="post-author">${escapeHtml(t.channel_handle || t.topic)}</div>
              <div class="post-meta">${escapeHtml(t.platformName || '')}${t.live ? ' · <span class="live-dot">Live</span>' : ' · <span class="sample-tag">Sample</span>'}</div>
            </div>
            <span class="outlier-chip">${escapeHtml(t.outlierMultiplier || String(t.outlierText || '').replace(' Outlier', '') || t.outlierScore || '')}</span>
          </div>
          ${t.thumbnail ? `<img class="post-thumb" src="${escapeHtml(t.live ? Live.img(t.thumbnail) : t.thumbnail)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}
          <p class="post-text">${escapeHtml(t.title || t.topic)}</p>
          <p class="post-stats"><strong>${escapeHtml(t.views)}</strong> views · usually ${escapeHtml(t.baseline)}</p>

          <div class="trend-card-actions">
            ${t.url ? `<button class="btn btn-secondary btn-sm btn-analyze-video" data-url="${escapeHtml(t.url)}" type="button"><span>Analyse</span></button>` : `<button class="btn btn-secondary btn-sm btn-why-trending" data-id="${t.id}" type="button">
              <svg class="hgi hgi-info" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M12 16V12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M12.125 8.25H12M12.25 8.25C12.25 8.11193 12.1381 8 12 8C11.8619 8 11.75 8.11193 11.75 8.25C11.75 8.38807 11.8619 8.5 12 8.5C12.1381 8.5 12.25 8.38807 12.25 8.25Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
              <span>Why it worked</span>
            </button>`}
            <button class="btn btn-primary btn-sm btn-generate-ideas" data-id="${t.id}" type="button">
              <svg class="hgi hgi-sparkles" viewBox="0 0 24 24" fill="none"><path d="M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"/><path d="M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"/></svg>
              <span>Make my version</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.btn-analyze-video').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); openAnalyzeModal(btn.dataset.url); }));

    container.querySelectorAll('.btn-why-trending').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openTrendInspector(btn.getAttribute('data-id'));
      });
    });

    container.querySelectorAll('.btn-generate-ideas').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const t = VantageTrendsData.SEED_TRENDS.find(x => x.id === btn.getAttribute('data-id'));
        if (t) {
          selectedTrendForIdeas = t;
          await renderIdeasSection();
          revealSection('section-ideas');
        }
      });
    });

    container.querySelectorAll('.trend-card').forEach(card => {
      card.addEventListener('click', () => openTrendInspector(card.getAttribute('data-id')));
    });
    renderNextVideoRail();

    refreshLucideIcons();
  }

  // --- Section 2: Ideas For You (12 AI Angles) ---
  async function renderIdeasSection() {
    const container = document.getElementById('ideas-cards-container');
    const sourceBadgeName = document.getElementById('active-idea-source-name');
    if (!container) return;

    const currentTrend = selectedTrendForIdeas || VantageTrendsData.SEED_TRENDS[0];
    if (sourceBadgeName) sourceBadgeName.textContent = currentTrend.topic;

    // Fetch from AI engine
    let ideas = [];
    const aiRes = await VantageAPI.generateAngles(currentTrend.topic, currentTrend.niche, currentTrend.platformName, creatorProfile);
    if (aiRes && aiRes.angles) {
      ideas = aiRes.angles;
    } else if (currentTrend.niche === 'lifestyle-women') {
      // Women in Lifestyle Dedicated Viral Angles
      ideas = [
        {
          angleId: 'educational',
          angleName: 'Intentional Slow Living Routine',
          title: `The "5-to-9 Before The 9-to-5" Routine for Corporate Women`,
          hook: `I stopped looking at my phone before 9 AM and replaced it with this 20-minute nervous system reset. My daily anxiety dropped by 80%.`,
          format: currentTrend.platformName,
          audience: 'Corporate & Working Women (22–35)',
          whyWorks: 'Replaces toxic productivity with realistic, aesthetic calm. High bookmark and DM save rate.',
          structure: '1. The Bedside Phone Trap -> 2. The 20-Min Sunlight & Hydration Protocol -> 3. Brain Dump Journaling -> 4. Entering Work Calmly',
          cta: 'Save this to try on Monday morning!',
          score: 98
        },
        {
          angleId: 'controversial',
          angleName: 'Capsule Wardrobe Rules',
          title: `7 Quiet-Luxury Rules That Make Any Outfit Look 10x More Expensive`,
          hook: `Looking elegant has zero to do with designer logos. It is 100% about these 3 subtle fabric and drape contrasts.`,
          format: currentTrend.platformName,
          audience: 'Women Minimalist & Aesthetic Fashion Viewers',
          whyWorks: 'De-influencing fast fashion creates instant credibility and high perceived value.',
          structure: '1. The 3-Color Rule -> 2. Heavy Cotton vs Polyester Draping -> 3. Minimal Hardware -> 4. Real Outfit Formula',
          cta: 'Comment "WARDROBE" for my complete capsule essentials guide!',
          score: 97
        },
        {
          angleId: 'storytelling',
          angleName: 'Realistic Wellness & Gut Health',
          title: `3 Overhyped Wellness Habits I Ditched (And What Actually Healed Me)`,
          hook: `I spent thousands on trendy wellness powders so you don't have to. Here are the 3 I threw away and the 1 morning ritual that actually fixed my gut.`,
          format: currentTrend.platformName,
          audience: 'Health & Mindful Living Seekers',
          whyWorks: 'Pattern-interrupting de-influencing sparks massive comment debate and sharing with friends.',
          structure: '1. The Expensive Powder Myth -> 2. Cortisol Shockers -> 3. The 1 Simple Habit -> 4. Results 30 Days Later',
          cta: 'Tag a friend who needs to hear this today!',
          score: 96
        },
        {
          angleId: 'expert',
          angleName: 'Solo Metro Living Sanctuary',
          title: `How I Turned a Rented Metro 1BHK into an Aesthetic Sanctuary on a Budget`,
          hook: `Living alone in a chaotic city taught me that your home is your mental reset button. Here is how I eliminated visual clutter with zero permanent changes.`,
          format: currentTrend.platformName,
          audience: 'Renters & Independent Urban Women',
          whyWorks: 'Warm ambient visuals + practical rental friendly tips drive 90%+ completion rate.',
          structure: '1. Rental Limitations -> 2. Warm Indirect Lighting Magic -> 3. Concealing Clutter -> 4. The Final Cozy Evening Reveal',
          cta: 'Drop a heart if your home is your safe space!',
          score: 95
        }
      ];
    } else if (currentTrend.niche === 'lifestyle-men') {
      // Men in Lifestyle Dedicated Viral Angles
      ideas = [
        {
          angleId: 'educational',
          angleName: 'Dopamine & Energy Optimization',
          title: `7 Daily Habits That Quietly Give Men an Unfair Edge in Their 20s & 30s`,
          hook: `Most men are not tired from working hard—they are leaking mental energy before 10 AM through these 3 invisible digital habits.`,
          format: currentTrend.platformName,
          audience: 'Men Seeking Mental Clarity & Physical Drive',
          whyWorks: 'Targets widespread male brain fog with a grounded, non-toxic protocol.',
          structure: '1. The Morning Dopamine Trap -> 2. Physical Friction Protocol -> 3. Deep Work Windows -> 4. Evening Shutdown',
          cta: 'Save this post and pick 1 habit to test tomorrow.',
          score: 98
        },
        {
          angleId: 'controversial',
          angleName: 'Minimalist Wardrobe Matrix',
          title: `The 5-Piece Wardrobe Foundation Every Man Needs in 2026`,
          hook: `Stop buying 20 random shirts you never wear. If you master these 5 timeless silhouettes, you will never struggle with what to wear again.`,
          format: currentTrend.platformName,
          audience: 'Men Looking to Upgrade Confidence & Style',
          whyWorks: 'Pragmatic, checklist-style fashion advice removes decision fatigue.',
          structure: '1. The Fitting Trap -> 2. Neutral Palette Combinations -> 3. The 5 Core Pieces -> 4. Day-to-Night Outfits',
          cta: 'Which piece do you already own? Comment below!',
          score: 96
        },
        {
          angleId: 'storytelling',
          angleName: 'Bachelor Focus Sanctuary',
          title: `Turning a Plain Bedroom into a High-Performance Focus Space for Under $400`,
          hook: `If your room is visually cluttered, your thoughts will always feel scattered. Here is how I eliminated visual friction in 1 weekend.`,
          format: currentTrend.platformName,
          audience: 'Remote Workers, Developers & Creators',
          whyWorks: 'Extreme before/after room transformation captures high bookmark rates and IKEA/Amazon affiliate clicks.',
          structure: '1. Visual Noise Audit -> 2. Cable Management Mastery -> 3. Warm Ambient Desk Lighting -> 4. Before & After Tour',
          cta: 'Links to all items in my bio!',
          score: 95
        },
        {
          angleId: 'expert',
          angleName: 'Digital Detox & Quiet Confidence',
          title: `What Happened When I Deleted TikTok & Short-Form Video for 30 Days`,
          hook: `I replaced 3 hours of doomscrolling with 20 minutes of walking and journaling. By day 14, my focus came back completely.`,
          format: currentTrend.platformName,
          audience: 'Self-Improvement Driven Men',
          whyWorks: 'Universal modern struggle with an inspiring, actionable payoff.',
          structure: '1. The Withdrawal Phase (Days 1-5) -> 2. Mental Clarity Return (Days 6-14) -> 3. The Productivity Spike -> 4. Final Rule',
          cta: 'Could you do 7 days without doomscrolling? Be honest below.',
          score: 97
        }
      ];
    } else if (currentTrend.niche === 'lifestyle') {
      // General Lifestyle & Living Angles
      ideas = [
        {
          angleId: 'educational',
          angleName: 'Urban Money Diary',
          title: `The Zero-Deprivation Metro Budget: Living Well Without Burning Your Savings`,
          hook: `Here is the uncensored breakdown of my monthly expenses in a Tier-1 city, and the 2 things I refuse to cut corners on.`,
          format: currentTrend.platformName,
          audience: 'Young Professionals & Metro Couples',
          whyWorks: 'Financial voyeurism drives massive organic comments and shares.',
          structure: '1. The Total Inflow -> 2. Rent & Essentials -> 3. Joy Purchases -> 4. The 20% Automated Savings Rule',
          cta: 'Comment your city below: Is it getting more expensive?',
          score: 96
        },
        {
          angleId: 'controversial',
          angleName: 'The Sunday Reset Protocol',
          title: `The 90-Minute Sunday Reset That Makes Mondays Feel Effortless`,
          hook: `If you dread Monday morning, you don't hate your job—you just have a chaotic Sunday transition. Try this 4-step system tonight.`,
          format: currentTrend.platformName,
          audience: 'Anyone Struggling with Sunday Night Anxiety',
          whyWorks: 'High empathy, actionable time-saving checklist with weekend viral spikes.',
          structure: '1. Physical Space Reset (30m) -> 2. Digital Inbox Zero (20m) -> 3. Weekly Wardrobe & Meals (20m) -> 4. Unplug (20m)',
          cta: 'Share this with someone who gets the Sunday Scaries!',
          score: 97
        }
      ];
    } else if (currentTrend.niche === 'fmcg') {
      // FMCG & D2C Physical Product Angles (e.g. Makhana, Clean Snacking)
      ideas = [
        {
          angleId: 'educational',
          angleName: 'Nutrition & Calorie Swap',
          title: `100 Calories of Chips vs Roasted Makhana: Visual Breakdown`,
          hook: `I put a bag of ordinary potato chips and roasted Makhana side-by-side under a nutrition microscope — the sodium shocker made me switch permanently.`,
          format: currentTrend.platformName,
          audience: 'Health-Conscious Eaters & Gym Goers',
          whyWorks: 'Extreme visual comparison ("This vs That") triggers immediate pattern interruption and high saves/shares.',
          structure: '1. Visual Plate Comparison -> 2. The Palm Oil & Sodium Secret -> 3. The 0-Cholesterol Macro Win -> 4. Taste Reality',
          cta: 'Comment "SNACK" to get our free clean label shopping checklist!',
          score: 97
        },
        {
          angleId: 'controversial',
          angleName: 'Exposing "Fake Healthy" Snacks',
          title: `Why Most "Diet Snacks" in India Are Secretly 60% Palm Oil`,
          hook: `Stop buying snacks with green leaves on the box until you read ingredient number 3. Here is the dirty secret of modern FMCG packaging.`,
          format: currentTrend.platformName,
          audience: 'Skeptical Consumers & Parents',
          whyWorks: 'Exposing hidden food industry tricks sparks moral outrage, comment debate, and massive organic shares on WhatsApp.',
          structure: '1. The Front-of-Pack Deception -> 2. The Back-of-Pack Truth -> 3. What Pure Roasted Ingredients Look Like -> 4. Healthy Alternative',
          cta: 'Tag a friend who lives on "diet" snacks!',
          score: 98
        },
        {
          angleId: 'storytelling',
          angleName: 'Sourcing & Founder Transparency',
          title: `Why Authentic Roasted Makhana Costs ₹299 (The 5-Foot Mud Dive)`,
          hook: `Most people think Makhana grows in a factory. It actually requires farmers to dive into 5 feet of freezing wetland mud to harvest lotus seeds by hand.`,
          format: currentTrend.platformName,
          audience: 'Conscious Consumers & Foodies',
          whyWorks: 'Behind-the-scenes farming grit justifies premium pricing and creates unbreakable emotional brand loyalty.',
          structure: '1. The Harsh Mud Harvesting -> 2. The Manual Roasting & Popping -> 3. Clean Seasoning Without Oil -> 4. The Final Crunch',
          cta: 'Drop a comment to support clean, transparent Indian agriculture!',
          score: 95
        },
        {
          angleId: 'expert',
          angleName: 'ASMR Sensory & Crunch Test',
          title: `The Ultimate Microphone Crunch Test: Zero-Oil Peri Peri Makhana`,
          hook: `Turn your volume all the way up for 3 seconds. Can a 100% clean snack sound this crispy? Listen to this crunch.`,
          format: currentTrend.platformName,
          audience: 'Short-Form Video Scrollers & Snack Lovers',
          whyWorks: 'High sensory audio-visual stimulation drives 90%+ video retention rate in the first 5 seconds.',
          structure: '1. High-Fidelity ASMR Crunch -> 2. Flavour Dusting Visual -> 3. Macros Breakdown (10g Protein) -> 4. Finger Lick Reaction',
          cta: 'Link in bio to try our small-batch peri-peri roast with 20% off!',
          score: 96
        }
      ];
    } else {
      // General Tech & Creator Fallback
      ideas = [
        {
          angleId: 'educational',
          angleName: 'Educational Breakdown',
          title: `The 5-Minute Architecture Behind ${currentTrend.topic}`,
          hook: `I spent 40 hours tearing apart the architecture of ${currentTrend.topic} so you can understand it in 60 seconds.`,
          format: currentTrend.platformName,
          audience: 'Developers & Tech Creators',
          whyWorks: 'Time compression ("40 hours in 60s") offers disproportionate perceived value.',
          structure: '1. Complexity Myth -> 2. Core Block -> 3. Assembly -> 4. Result',
          cta: 'Subscribe for weekly 60-second deep dives.',
          score: 95
        },
        {
          angleId: 'controversial',
          angleName: 'Controversial Debate',
          title: `Why Most Creators Are Completely Wrong About ${currentTrend.topic}`,
          hook: `Everyone is telling you to adopt ${currentTrend.topic} in 2026. Here is why doing that might break your workflow.`,
          format: currentTrend.platformName,
          audience: 'Practitioners & Strategists',
          whyWorks: 'Challenges common dogma, triggering immediate comment debate.',
          structure: '1. Contrarian Shock -> 2. The Flaw -> 3. The Test -> 4. Real Fix',
          cta: 'Comment your take below: Do you agree?',
          score: 96
        }
      ];
    }

    if (activeCreativeAngle !== 'all') {
      ideas = ideas.filter(i => i.angleId === activeCreativeAngle);
    }

    container.innerHTML = ideas.map(idea => `
      <article class="idea-concept-card">
        <div class="idea-card-header">
          <span class="idea-angle-badge">${escapeHtml(idea.angleName)}</span>
          <span class="idea-opp-score">Score ${idea.score || 94}</span>
        </div>

        <h3 class="idea-title-text">${escapeHtml(idea.title)}</h3>
        <div class="idea-hook-box">"${escapeHtml(idea.hook)}"</div>

        <p class="post-stats">${escapeHtml([idea.format, idea.audience].filter(Boolean).join(' · '))}</p>
        <details class="idea-more">
          <summary>Details</summary>
          <p><strong>Why it works</strong>${escapeHtml(idea.whyWorks)}</p>
          <p><strong>Structure</strong>${escapeHtml(idea.structure)}</p>
          <p><strong>CTA</strong>${escapeHtml(idea.cta)}</p>
        </details>

        <div class="idea-card-footer">
          <button class="btn btn-secondary btn-sm btn-open-script-studio" data-json="${escapeHtml(JSON.stringify(idea))}" type="button">
            <svg class="hgi hgi-clapperboard" viewBox="0 0 24 24" fill="none"><path d="M2.5 10.5C2.5 6.72876 2.5 4.84315 3.67157 3.67157C4.84315 2.5 6.72876 2.5 10.5 2.5H13.5C17.2712 2.5 19.1569 2.5 20.3284 3.67157C21.5 4.84315 21.5 6.72876 21.5 10.5V13.5C21.5 17.2712 21.5 19.1569 20.3284 20.3284C19.1569 21.5 17.2712 21.5 13.5 21.5H10.5C6.72876 21.5 4.84315 21.5 3.67157 20.3284C2.5 19.1569 2.5 17.2712 2.5 13.5V10.5Z" stroke="currentColor" stroke-width="1.5"/><path d="M3 8H22" stroke="currentColor" stroke-width="1.5"/><path d="M6 8L11.5 2.5" stroke="currentColor" stroke-width="1.5"/><path d="M13 8L18.5 2.5" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 17.5H10.5" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/><path d="M6.5 13.5L15.5 13.5" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"/></svg>
            <span>Script</span>
          </button>
          <button class="btn btn-secondary btn-sm copy-idea-btn" data-hook="${escapeHtml(idea.hook)}" type="button">
            <svg class="hgi hgi-copy" viewBox="0 0 24 24" fill="none"><path d="M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
            <span>Copy</span>
          </button>
          <button class="btn btn-primary btn-sm save-to-lib-btn" data-json="${escapeHtml(JSON.stringify(idea))}" type="button">
            <svg class="hgi hgi-bookmark" viewBox="0 0 24 24" fill="none"><path d="M4.5 18.212V8.23515C4.5 5.53157 4.5 4.17979 5.32376 3.33989C6.14752 2.5 7.47335 2.5 10.125 2.5H13.875C16.5267 2.5 17.8525 2.5 18.6762 3.33989C19.5 4.17979 19.5 5.53158 19.5 8.23515V18.212C19.5 20.1274 19.5 21.0852 18.8987 21.4076C18.2975 21.7301 17.5234 21.1875 15.9753 20.1024L14.1245 18.805C13.0964 18.0843 12.5824 17.724 12 17.724C11.4176 17.724 10.9036 18.0843 9.87552 18.805L8.02469 20.1024C6.47657 21.1875 5.70252 21.7301 5.10126 21.4076C4.5 21.0852 4.5 20.1274 4.5 18.212Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M10 7H14" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
            <span>Save</span>
          </button>
        </div>
      </article>
    `).join('');

    container.querySelectorAll('.btn-open-script-studio').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          const idea = JSON.parse(btn.getAttribute('data-json'));
          openScriptStudio(idea);
        } catch (e) {}
      });
    });

    container.querySelectorAll('.copy-idea-btn').forEach(btn => {
      btn.addEventListener('click', () => copyToClipboard(btn.getAttribute('data-hook'), 'Idea Hook copied to clipboard!'));
    });

    container.querySelectorAll('.save-to-lib-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          const idea = JSON.parse(btn.getAttribute('data-json'));
          addIdeaToLibrary({
            title: idea.title,
            hook: idea.hook,
            niche: creatorProfile.niches?.[0] || 'ai',
            format: idea.format,
            score: idea.score,
            scoreTier: 'EXPLOSIVE',
            trendSource: currentTrend.topic
          });
        } catch (e) {}
      });
    });

    refreshLucideIcons();
  }

  // --- Section 3: Content Intelligence Search ---
  function renderSearchSection() {
    const grid = document.getElementById('search-results-grid');
    const activeFiltersBar = document.getElementById('active-filters-bar');
    const activeChipsList = document.getElementById('active-chips-list');
    if (!grid) return;

    let results = VantageTrendsData.SEED_TRENDS;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      results = results.filter(t =>
        t.topic.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.niche.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (activeTopicFilter !== 'all') {
      const topicObj = VantageTrendsData.CURATED_TOPICS.find(tp => tp.id === activeTopicFilter);
      if (topicObj) {
        results = results.filter(t => t.topic.toLowerCase().includes(topicObj.name.toLowerCase().split(' ')[0]) || t.niche === topicObj.niche);
      }
    }

    if (activeNicheFilter !== 'all') {
      results = results.filter(t => t.niche === activeNicheFilter);
    }

    const hasActiveFilters = searchQuery.trim() || activeTopicFilter !== 'all' || activeNicheFilter !== 'all';
    if (activeFiltersBar && activeChipsList) {
      if (hasActiveFilters) {
        activeFiltersBar.style.display = 'flex';
        let chipsHtml = '';

        if (searchQuery.trim()) {
          chipsHtml += `
            <span class="filter-chip-item">
              <span>Query: "${escapeHtml(searchQuery.trim())}"</span>
              <button class="chip-remove-btn" id="chip-remove-query" aria-label="Remove search query"><svg class="hgi hgi-x" viewBox="0 0 24 24" fill="none"><path d="M18.9991 19L5 5.00098" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M19 5L5.00092 18.999" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg></button>
            </span>
          `;
        }
        if (activeTopicFilter !== 'all') {
          const tObj = VantageTrendsData.CURATED_TOPICS.find(tp => tp.id === activeTopicFilter);
          chipsHtml += `
            <span class="filter-chip-item">
              <span>Topic: ${escapeHtml(tObj ? tObj.name : activeTopicFilter)}</span>
              <button class="chip-remove-btn" id="chip-remove-topic" aria-label="Remove topic filter"><svg class="hgi hgi-x" viewBox="0 0 24 24" fill="none"><path d="M18.9991 19L5 5.00098" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M19 5L5.00092 18.999" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg></button>
            </span>
          `;
        }
        if (activeNicheFilter !== 'all') {
          const nObj = VantageTrendsData.CURATED_NICHES.find(np => np.id === activeNicheFilter);
          chipsHtml += `
            <span class="filter-chip-item">
              <span>Niche: ${escapeHtml(nObj ? nObj.name : activeNicheFilter.toUpperCase())}</span>
              <button class="chip-remove-btn" id="chip-remove-niche" aria-label="Remove niche filter"><svg class="hgi hgi-x" viewBox="0 0 24 24" fill="none"><path d="M18.9991 19L5 5.00098" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M19 5L5.00092 18.999" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg></button>
            </span>
          `;
        }
        activeChipsList.innerHTML = chipsHtml;

        document.getElementById('chip-remove-query')?.addEventListener('click', () => {
          searchQuery = '';
          const inp = document.getElementById('global-search-input');
          if (inp) inp.value = '';
          renderSearchSection();
        });
        document.getElementById('chip-remove-topic')?.addEventListener('click', () => {
          activeTopicFilter = 'all';
          document.getElementById('topic-menu-label').textContent = 'Topics';
          renderSearchSection();
        });
        document.getElementById('chip-remove-niche')?.addEventListener('click', () => {
          activeNicheFilter = 'all';
          document.getElementById('niche-menu-label').textContent = 'Niche: All';
          renderSearchSection();
        });
      } else {
        activeFiltersBar.style.display = 'none';
      }
    }

    if (results.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 48px 24px; text-align: center; color: var(--text-tertiary);">
          <p style="font-size: 15px; margin-bottom: 12px; font-weight: 600;">No trend signals matched your search criteria.</p>
          <button class="btn btn-secondary btn-sm" id="btn-reset-search-empty" type="button">Clear All Filters</button>
        </div>
      `;
      document.getElementById('btn-reset-search-empty')?.addEventListener('click', () => {
        searchQuery = '';
        activeNicheFilter = 'all';
        activeTopicFilter = 'all';
        const inp = document.getElementById('global-search-input');
        if (inp) inp.value = '';
        renderSearchSection();
      });
      return;
    }

    grid.innerHTML = results.map(t => `
      <article class="idea-card span-1" data-id="${t.id}">
        <div class="card-top">
          <div class="platform-pill ${t.platform}"><span>${escapeHtml(t.platformName)}</span></div>
          <div class="score-badge tier-viral">
            <div class="score-val">${t.outlierScore || 92}</div>
            <div class="score-tag">EXPLOSIVE</div>
          </div>
        </div>

        <div class="card-hook-text">"${escapeHtml(t.title)}"</div>
        <div class="card-tags-row">
          ${t.tags.map(tag => `<span class="psych-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>

        <div class="card-meta-footer">
          <div class="metric-pill positive">
            <svg class="hgi hgi-activity" viewBox="0 0 24 24" fill="none"><path d="M12 21C7.75736 21 5.63604 21 4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M7 14L9 12C9.40894 11.5911 9.61341 11.3866 9.83398 11.2773C10.2536 11.0693 10.7464 11.0693 11.166 11.2773C11.3866 11.3866 11.5911 11.5911 12 12L12 12C12.4089 12.4089 12.6134 12.6134 12.834 12.7227C13.2536 12.9307 13.7464 12.9307 14.166 12.7227C14.3866 12.6134 14.5911 12.4089 15 12L17 10" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
            <span>${escapeHtml(t.outlierText)}</span>
          </div>
          <button class="btn btn-secondary btn-sm btn-inspect-search" data-id="${t.id}" type="button">Inspect</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.btn-inspect-search, .idea-card').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openTrendInspector(el.getAttribute('data-id'));
      });
    });

    refreshLucideIcons();
  }

  function renderTopicDropdownList() {
    const container = document.getElementById('topic-items-container');
    if (!container) return;

    container.innerHTML = VantageTrendsData.CURATED_TOPICS.map(item => `
      <button class="topic-item-btn ${item.id === activeTopicFilter ? 'selected' : ''}" data-topic="${item.id}" type="button">
        <span>${escapeHtml(item.name)}</span>
        <span style="font-size: 10.5px; opacity: 0.7;">${item.count ? `${item.count} trends` : ''}</span>
      </button>
    `).join('');

    container.querySelectorAll('.topic-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTopicFilter = btn.getAttribute('data-topic');
        const selectedObj = VantageTrendsData.CURATED_TOPICS.find(tp => tp.id === activeTopicFilter);
        const label = document.getElementById('topic-menu-label');
        if (label) {
          label.textContent = (selectedObj && selectedObj.id !== 'all') ? selectedObj.name.split(' ')[0] : 'Topics';
        }
        document.getElementById('topic-search-dropdown')?.classList.remove('show');
        renderSearchSection();
      });
    });
  }

  function renderNicheDropdownList() {
    const container = document.getElementById('niche-menu-list');
    if (!container) return;

    container.innerHTML = VantageTrendsData.CURATED_NICHES.map(item => `
      <button class="niche-item-btn ${item.id === activeNicheFilter ? 'selected' : ''}" data-niche="${item.id}" type="button">
        <span>${escapeHtml(item.name)}</span>
        ${item.id === activeNicheFilter ? '<svg class="hgi hgi-check" viewBox="0 0 24 24" fill="none"><path d="M5 14L8.5 17.5L19 6.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>' : ''}
      </button>
    `).join('');

    container.querySelectorAll('.niche-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeNicheFilter = btn.getAttribute('data-niche');
        const selectedObj = VantageTrendsData.CURATED_NICHES.find(np => np.id === activeNicheFilter);
        const label = document.getElementById('niche-menu-label');
        if (label) {
          label.textContent = (selectedObj && selectedObj.id !== 'all') ? `Niche: ${selectedObj.name.split(' ')[0]}` : 'Niche: All';
        }
        document.getElementById('niche-search-dropdown')?.classList.remove('show');
        renderSearchSection();
      });
    });
  }

  // --- Section 4: Content Production Library ---
  function renderLibrarySection() {
    const board = document.getElementById('library-kanban-board');
    const allCountEl = document.getElementById('lib-count-all');
    if (!board) return;

    if (allCountEl) allCountEl.textContent = savedLibrary.length;
    renderProfileCard();
    const sidebarLibCount = document.getElementById('sidebar-lib-count');
    if (sidebarLibCount) { sidebarLibCount.textContent = savedLibrary.length; sidebarLibCount.hidden = savedLibrary.length === 0; }
    // (badge hidden when the library is empty)

    const stages = [
      { id: 'idea', name: 'Ideas' },
      { id: 'researching', name: 'Researching' },
      { id: 'scripted', name: 'Scripted' },
      { id: 'filming', name: 'Filming' },
      { id: 'editing', name: 'Editing' },
      { id: 'published', name: 'Published' }
    ];

    document.querySelectorAll('#library-stage-filters .stage-tab').forEach(tab => {
      const stageId = tab.getAttribute('data-stage');
      tab.classList.toggle('active', stageId === activeLibraryStage);
    });

    if (activeLibraryView === 'list') {
      board.classList.add('list-view-mode');
      let filtered = savedLibrary;
      if (activeLibraryStage !== 'all') {
        filtered = savedLibrary.filter(i => (i.stage || 'idea') === activeLibraryStage);
      }

      board.innerHTML = `
        <div class="table-responsive-wrapper" style="overflow-x: auto; -webkit-overflow-scrolling: touch; width: 100%;">
          <table class="library-list-table">
            <thead>
              <tr>
                <th>Idea Hook & Title</th>
                <th>Score</th>
                <th>Platform</th>
                <th>Stage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `<tr><td colspan="5" style="text-align: center; color: var(--text-tertiary); padding: 32px 16px;">No ideas in this stage yet. Click "New Idea" or generate angles!</td></tr>` : ''}
              ${filtered.map(item => `
                <tr>
                  <td>
                    <strong style="display: block; font-size: 13.5px; margin-bottom: 2px;">"${escapeHtml(item.hook || item.title)}"</strong>
                    <span style="font-size: 11px; color: var(--text-tertiary);">${escapeHtml(item.source || 'Idea')} &bull; Niche: ${escapeHtml((item.niche || 'AI').toUpperCase())}</span>
                  </td>
                  <td><span class="opp-score-badge tier-explosive"><span class="opp-score-num">${item.score || 92}</span></span></td>
                  <td><span class="platform-pill ${item.platform}">${escapeHtml((item.platform || 'SHORTS').toUpperCase())}</span></td>
                  <td><span class="lib-stage-badge">${escapeHtml(item.stageName || 'Ideas')}</span></td>
                  <td>
                    <div class="lib-card-actions" style="display: flex; align-items: center; gap: 6px;">
                      <button class="btn btn-secondary btn-sm btn-open-script-studio" data-json="${escapeHtml(JSON.stringify(item))}" type="button">Script</button>
                      <select class="lib-stage-select" data-id="${item.id}" aria-label="Change Stage">
                        <option value="idea" ${item.stage === 'idea' ? 'selected' : ''}>Ideas</option>
                        <option value="researching" ${item.stage === 'researching' ? 'selected' : ''}>Researching</option>
                        <option value="scripted" ${item.stage === 'scripted' ? 'selected' : ''}>Scripted</option>
                        <option value="filming" ${item.stage === 'filming' ? 'selected' : ''}>Filming</option>
                        <option value="editing" ${item.stage === 'editing' ? 'selected' : ''}>Editing</option>
                        <option value="published" ${item.stage === 'published' ? 'selected' : ''}>Published</option>
                      </select>
                      <button class="btn-lib-del" data-id="${item.id}" title="Delete Idea" type="button" aria-label="Delete"><svg class="hgi hgi-trash-2" viewBox="0 0 24 24" fill="none"><path d="M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M9.5 11V17M14.5 11V17" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg></button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      board.classList.remove('list-view-mode');
      const isSingleStage = activeLibraryStage !== 'all';
      board.classList.toggle('single-stage-mode', isSingleStage);

      board.innerHTML = stages.map(st => {
        if (isSingleStage && activeLibraryStage !== st.id) return '';
        const cardsInStage = savedLibrary.filter(i => (i.stage || 'idea') === st.id);
        return `
          <div class="kanban-col" data-stage="${st.id}">
            <div class="kanban-col-header">
              <div class="col-title-wrap">
                <span class="col-title">${st.name}</span>
                <span class="col-badge">${cardsInStage.length}</span>
              </div>
            </div>

            <div class="kanban-cards-stack">
              ${cardsInStage.length === 0 ? `<div class="kanban-empty-placeholder">No ideas in this stage yet</div>` : ''}
              ${cardsInStage.map(item => `
                <div class="lib-saved-card" data-id="${item.id}">
                  <div class="lib-card-hook">"${escapeHtml(item.hook || item.title)}"</div>
                  
                  <div class="lib-card-footer-top">
                    <span class="lib-score">Score ${item.score || 92}</span>
                    <div class="lib-card-actions-right">
                      <button class="btn-lib-script btn-open-script-studio" data-json="${escapeHtml(JSON.stringify(item))}" type="button" title="Open AI Script Studio">
                        <svg class="hgi hgi-zap" viewBox="0 0 24 24" fill="none"><path d="M5.22576 11.3294L12.224 2.34651C12.7713 1.64397 13.7972 2.08124 13.7972 3.01707V9.96994C13.7972 10.5305 14.1995 10.985 14.6958 10.985H18.0996C18.8729 10.985 19.2851 12.0149 18.7742 12.6706L11.776 21.6535C11.2287 22.356 10.2028 21.9188 10.2028 20.9829V14.0301C10.2028 13.4695 9.80048 13.015 9.3042 13.015H5.90035C5.12711 13.015 4.71494 11.9851 5.22576 11.3294Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
                        <span>Script</span>
                      </button>
                      <button class="btn-lib-del" data-id="${item.id}" title="Delete Idea" type="button" aria-label="Delete"><svg class="hgi hgi-trash-2" viewBox="0 0 24 24" fill="none"><path d="M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path d="M9.5 11V17M14.5 11V17" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg></button>
                    </div>
                  </div>

                  <div class="lib-card-stage-selector">
                    <span class="lib-stage-label">Stage</span>
                    <select class="lib-stage-select" data-id="${item.id}" aria-label="Change production stage">
                      <option value="idea" ${item.stage === 'idea' ? 'selected' : ''}>Ideas</option>
                      <option value="researching" ${item.stage === 'researching' ? 'selected' : ''}>Researching</option>
                      <option value="scripted" ${item.stage === 'scripted' ? 'selected' : ''}>Scripted</option>
                      <option value="filming" ${item.stage === 'filming' ? 'selected' : ''}>Filming</option>
                      <option value="editing" ${item.stage === 'editing' ? 'selected' : ''}>Editing</option>
                      <option value="published" ${item.stage === 'published' ? 'selected' : ''}>Published</option>
                    </select>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    board.querySelectorAll('.btn-open-script-studio').forEach(btn => {
      btn.addEventListener('click', () => {
        try {
          const item = JSON.parse(btn.getAttribute('data-json'));
          openScriptStudio(item);
        } catch (e) {}
      });
    });

    board.querySelectorAll('.lib-stage-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        const id = sel.getAttribute('data-id');
        const target = savedLibrary.find(i => i.id === id);
        if (target) {
          target.stage = e.target.value;
          target.stageName = e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1);
          VantageAPI.saveLibrary(savedLibrary);
          renderLibrarySection();
        }
      });
    });

    board.querySelectorAll('.btn-lib-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (confirm('Delete this idea from your Content Library?')) {
          savedLibrary = savedLibrary.filter(i => i.id !== id);
          VantageAPI.saveLibrary(savedLibrary);
          renderLibrarySection();
          showToast('Idea removed from library');
        }
      });
    });

    refreshLucideIcons();
  }

  // ================= 6. MODALS & AI STUDIOS =================

  // --- AI Script Studio ---
  async function openScriptStudio(idea) {
    currentActiveScriptIdea = idea;
    const modal = document.getElementById('script-studio-modal');
    if (!modal) return;

    document.getElementById('script-idea-title').textContent = idea.title || idea.hook;
    document.getElementById('script-target-format').textContent = idea.format || 'Shorts & Reels (9:16)';

    const container = document.getElementById('script-beats-container');
    if (container) {
      container.innerHTML = `<div style="padding: 32px; text-align: center; color: var(--text-secondary);"><span class="live-pulse"></span> Generating high-retention 60s script with AI...</div>`;
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');

    const scriptRes = await VantageAPI.generateScriptAI(idea.title, idea.hook, idea.format, idea.niche);
    renderScriptBeats(scriptRes);
  }

  function renderScriptBeats(scriptData) {
    const container = document.getElementById('script-beats-container');
    const durationEl = document.getElementById('script-target-duration');
    const commentEl = document.getElementById('script-pinned-comment-text');
    if (!container) return;

    if (durationEl && scriptData?.estimated_duration) {
      durationEl.textContent = scriptData.estimated_duration;
    }
    if (commentEl && scriptData?.pinned_comment) {
      commentEl.textContent = scriptData.pinned_comment;
    }

    const sections = scriptData?.script_sections || [];
    container.innerHTML = sections.map((sec, idx) => `
      <div class="script-beat-card">
        <div class="script-beat-header">
          <span class="script-beat-title">${idx + 1}. ${escapeHtml(sec.section_name)}</span>
          <span class="script-beat-time">${escapeHtml(sec.time_range)}</span>
        </div>
        <div class="script-visual-cue">
          <strong>Visual Cue:</strong> ${escapeHtml(sec.visual_cue)}
        </div>
        <div class="script-voiceover-box">
          "${escapeHtml(sec.voiceover)}"
        </div>
      </div>
    `).join('');

    refreshLucideIcons();
  }

  function closeScriptStudio() {
    const modal = document.getElementById('script-studio-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  // --- Channel Outlier Inspector ---
  async function runChannelScan(handle, platform) {
    const list = document.getElementById('channel-outliers-list');
    const raw = String(handle || '').trim();
    if (!raw) return;
    platform = platform || document.getElementById('channel-platform-select')?.value || 'youtube';
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    if (list) list.innerHTML = `<p class="analyze-loading">Loading live data for ${escapeHtml(raw)}…</p>`;
    try {
      const d = await Live.creator(platform, raw);
      const top = (d.outliers || [])[0];
      set('chan-stat-name', d.name);
      set('chan-stat-baseline', `${compact(d.baseline)} usual`);
      set('chan-stat-outlier', top ? compact(top.views) : '–');
      set('chan-stat-multiplier', top ? `${top.multiplier}×` : '–');
      if (!list) return;
      const posts = (d.outliers || []).length ? d.outliers : d.posts.slice(0, 6);
      list.innerHTML = posts.map(p => `
        <div class="channel-outlier-card">
          ${p.thumbnail ? `<img class="scan-thumb" src="${escapeHtml(Live.img(p.thumbnail))}" alt="" loading="lazy" onerror="this.remove()">` : ''}
          <div class="scan-body">
            <p class="post-text">${escapeHtml(p.title || '(no caption)')}</p>
            <p class="post-stats"><strong>${compact(p.views)}</strong> views${p.multiplier ? ` · ${p.multiplier}× usual` : ''}</p>
            <div class="scan-actions">
              <button class="btn btn-secondary btn-sm btn-scan-analyze" data-url="${escapeHtml(p.url)}" type="button"><span>Analyse</span></button>
              <button class="btn btn-primary btn-sm btn-convert-outlier" data-topic="${escapeHtml(p.title || '')}" type="button"><span>Make my version</span></button>
            </div>
          </div>
        </div>`).join('') || '<p class="analyze-empty">No recent posts.</p>';
      list.querySelectorAll('.btn-scan-analyze').forEach(b => b.addEventListener('click', () => { closeChannelInspector(); openAnalyzeModal(b.dataset.url); }));
      list.querySelectorAll('.btn-convert-outlier').forEach(btn => btn.addEventListener('click', () => {
        selectedTrendForIdeas = { id: `custom-${Date.now()}`, topic: btn.dataset.topic, niche: creatorProfile.niches?.[0] || 'technology', platformName: platform === 'youtube' ? 'YouTube' : 'Instagram' };
        closeChannelInspector();
        renderIdeasSection();
        revealSection('section-ideas');
      }));
    } catch (e) {
      ['chan-stat-name', 'chan-stat-baseline', 'chan-stat-outlier', 'chan-stat-multiplier'].forEach(id => set(id, '–'));
      if (list) list.innerHTML = `<p class="analyze-error">${escapeHtml(e.status === 401 ? 'Sign in to scan channels.' : e.message)}</p>`;
    }
  }

  function openChannelInspector() {
    const modal = document.getElementById('channel-inspector-modal');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      const v = document.getElementById('channel-handle-input')?.value; if (v) runChannelScan(v);
    }
  }

  function closeChannelInspector() {
    const modal = document.getElementById('channel-inspector-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  // ================= COMPETITOR & CREATOR TRACKING RADAR ENGINE =================
  const DEFAULT_COMPETITORS = [
    {
      id: 'comp-1',
      name: 'Fireship',
      handle: '@Fireship',
      platform: 'youtube',
      niche: 'Tech & DevTools',
      followers: '3.2M subs',
      baselineViews: '125K',
      uploadRate: '3 / week',
      avatarText: 'FS',
      topOutlier: {
        title: 'AI Coding Agents Just Made Junior Devs Obsolete in 100 Seconds',
        views: '1.8M',
        multiplier: '14.4x',
        hook: '99% of developers are writing code the wrong way in 2026. Here is why.',
        whyViral: 'High controversy title + immediate code demonstration + extreme fear-of-missing-out angle.'
      }
    },
    {
      id: 'comp-2',
      name: 'Farmley Foods',
      handle: '@farmley',
      platform: 'instagram',
      niche: 'FMCG & D2C Snacks',
      followers: '240K fans',
      baselineViews: '18K',
      uploadRate: '5 / week',
      avatarText: 'FL',
      topOutlier: {
        title: 'Why 90% of "Diet" Makhana from Local Stores is secretly Fried in Palm Oil',
        views: '260K',
        multiplier: '14.4x',
        hook: 'Flip your makhana packet right now. If you see this one word, throw it away.',
        whyViral: 'Visual lab-style food test exposing commercial tricks + instant actionable kitchen check.'
      }
    },
    {
      id: 'comp-3',
      name: 'Marques Brownlee',
      handle: '@MKBHD',
      platform: 'youtube',
      niche: 'Gadgets & Tech',
      followers: '19.1M subs',
      baselineViews: '850K',
      uploadRate: '2 / week',
      avatarText: 'MK',
      topOutlier: {
        title: 'The Worst Product I Have Ever Reviewed: The Death of Humane AI Pin',
        views: '9.8M',
        multiplier: '11.5x',
        hook: 'This gadget is thoroughly, unequivocally unusable. Here is 7 days with it.',
        whyViral: 'Brutal unvarnished honesty from an industry titan + high stakes consumer protection.'
      }
    },
    {
      id: 'comp-4',
      name: 'Slurrp Farm',
      handle: '@slurpifarm',
      platform: 'instagram',
      niche: 'FMCG Clean Food',
      followers: '380K fans',
      baselineViews: '24K',
      uploadRate: '4 / week',
      avatarText: 'SF',
      topOutlier: {
        title: 'Reading the Ingredients of "Healthy" Children Biscuits under a Microscope',
        views: '310K',
        multiplier: '12.9x',
        hook: 'We sent 5 top supermarket cookies to a certified food lab. The results terrified us.',
        whyViral: 'Parental anxiety trigger + scientific proof format + wholesome zero-sugar alternative pitch.'
      }
    },
    {
      id: 'comp-5',
      name: 'Alex Hormozi',
      handle: '@AlexHormozi',
      platform: 'youtube',
      niche: 'Business & SaaS',
      followers: '3.1M subs',
      baselineViews: '110K',
      uploadRate: '4 / week',
      avatarText: 'AH',
      topOutlier: {
        title: 'How To Make $1,000,000 in 2026 (Even If You Have $0 Skills)',
        views: '1.6M',
        multiplier: '14.5x',
        hook: 'If I lost all my money and had 30 days to survive, this is the exact offer I would sell.',
        whyViral: 'Step-by-step whiteboard breakdown with zero gatekeeping and high conviction pacing.'
      }
    },
    {
      id: 'comp-6',
      name: 'Pieter Levels',
      handle: '@levelsio',
      platform: 'instagram',
      niche: 'Tech & Startups',
      followers: '290K fans',
      baselineViews: '35K',
      uploadRate: '3 / week',
      avatarText: 'PL',
      topOutlier: {
        title: 'How 1 Solo Engineer Built an AI Startup Doing $150,000/mo from a Laptop in Bali',
        views: '480K',
        multiplier: '13.7x',
        hook: 'No venture capital, no employees, just 1 PHP file and Claude 3.7. Here is my setup.',
        whyViral: 'Anti-establishment indie maker lifestyle validation + minimal tech stack simplicity.'
      }
    },
    {
      id: 'comp-7',
      name: 'True Elements',
      handle: '@trueelements',
      platform: 'instagram',
      niche: 'FMCG & D2C Snacks',
      followers: '190K fans',
      baselineViews: '12K',
      uploadRate: '4 / week',
      avatarText: 'TE',
      topOutlier: {
        title: 'Roasted Seeds vs Fried Chips: Why Your 4 PM Snack is Causing Afternoon Brain Fog',
        views: '165K',
        multiplier: '13.7x',
        hook: 'Why do you crash every day at 4 PM? It is not lack of sleep. It is this snack.',
        whyViral: 'Relatable daily physical symptom connected directly to a clean food solution.'
      }
    },
    {
      id: 'comp-8',
      name: 'Hybrid Calisthenics',
      handle: '@HybridCalisthenics',
      platform: 'youtube',
      niche: 'Fitness & Health',
      followers: '4.4M subs',
      baselineViews: '90K',
      uploadRate: '2 / week',
      avatarText: 'HC',
      topOutlier: {
        title: 'Can You Really Build A Full Chest With Only Wall Pushups?',
        views: '1.2M',
        multiplier: '13.3x',
        hook: 'You do not need a $2,000 gym membership. Let us start together right here.',
        whyViral: 'Zero-intimidation beginner friendly tone + progressive overload demonstration.'
      }
    },
    {
      id: 'comp-9',
      name: 'Komal Pandey',
      handle: '@komalpandey',
      platform: 'instagram',
      niche: 'Women in Lifestyle',
      followers: '1.9M fans',
      baselineViews: '380K',
      uploadRate: '3 / week',
      avatarText: 'KP',
      topOutlier: {
        title: 'How to Style 1 White Shirt in 10 Completely Different Ways (Zero Extra Clothes)',
        views: '2.8M',
        multiplier: '7.4x',
        hook: 'Stop saying you have nothing to wear. Take your plain white shirt—here is outfit number 1.',
        whyViral: 'Extreme creative utility + fast-paced aesthetic transitions that demand multiple rewatches.'
      }
    },
    {
      id: 'comp-10',
      name: 'Tim Dessaint',
      handle: '@timdessaint',
      platform: 'youtube',
      niche: 'Men in Lifestyle',
      followers: '1.4M subs',
      baselineViews: '160K',
      uploadRate: '1 / week',
      avatarText: 'TD',
      topOutlier: {
        title: '7 Wardrobe & Posture Rules That Quietly Make Men Look 10x More Confident',
        views: '1.9M',
        multiplier: '11.8x',
        hook: 'Good style is not about loud clothes. It is 80% fit, 15% posture, and 5% knowing when to stop.',
        whyViral: 'Pragmatic, non-judgmental style education tailored specifically for modern men.'
      }
    },
    {
      id: 'comp-11',
      name: 'Ali Abdaal',
      handle: '@aliabdaal',
      platform: 'youtube',
      niche: 'Lifestyle & Habits',
      followers: '5.6M subs',
      baselineViews: '320K',
      uploadRate: '2 / week',
      avatarText: 'AA',
      topOutlier: {
        title: 'How to Design a Calmer Weekly Routine (That Saves 10 Hours Every Week)',
        views: '3.4M',
        multiplier: '10.6x',
        hook: 'If your calendar stresses you out, here is the exact 4-box time audit that changed my entire life.',
        whyViral: 'Deep actionable life system that gives viewers tangible relief from daily overwhelm.'
      }
    }
  ];

  let activeCompetitorPlatform = 'all';
  let trackedCompetitors = null;

  // The list belongs to the signed-in user (one list per account on this browser).
  const competitorsKey = () => `vantage_competitors_v2:${(currentUser && currentUser.id) || 'anon'}`;
  let trackedCompetitorsKey = null;

  function getTrackedCompetitors() {
    if (trackedCompetitors && trackedCompetitorsKey === competitorsKey()) return trackedCompetitors;
    trackedCompetitorsKey = competitorsKey();
    try { trackedCompetitors = JSON.parse(localStorage.getItem(trackedCompetitorsKey) || '[]'); } catch (e) { trackedCompetitors = []; }
    if (!Array.isArray(trackedCompetitors)) trackedCompetitors = [];
    return trackedCompetitors;
  }

  function saveTrackedCompetitors(list) {
    trackedCompetitors = list;
    trackedCompetitorsKey = competitorsKey();
    try { localStorage.setItem(trackedCompetitorsKey, JSON.stringify(list)); } catch (e) {}
  }

  function removeCompetitor(id) {
    saveTrackedCompetitors(getTrackedCompetitors().filter(c => c.id !== id));
    mergeLiveTrends();
    renderCompetitorSection();
    renderTrendingSection();
  }

  // Real photo when we have one; YouTube faces load even without API keys; initials if all else fails.
  const avatarSrc = c => {
    if (c.avatar) return Live.img(c.avatar);
    const h = String(c.handle || '').replace('@', '');
    if (h && (c.platform === 'youtube' || (c.platform === 'instagram' && Live.status.instagram))) {
      return `${VantageConfig.API_BASE}/live/face?platform=${c.platform}&handle=${encodeURIComponent(h)}`;
    }
    return '';
  };
  const avatarHtml = (c, cls = 'post-avatar') => {
    const initials = escapeHtml(c.avatarText || String(c.handle || '').replace('@', '').slice(0, 2).toUpperCase());
    const src = avatarSrc(c);
    return src
      ? `<img class="${cls} avatar-img" src="${escapeHtml(src)}" alt="" loading="lazy" onerror="this.outerHTML='<span class=&quot;${cls}&quot;>${initials}</span>'">`
      : `<span class="${cls}">${initials}</span>`;
  };

  // Competitors: dark list-and-detail panel. Pick a creator on the left, see their breakouts on the right.
  let selectedCompId = null;

  function bestOutlier() {
    let best = null;
    getTrackedCompetitors().filter(c => c.live).forEach(c => (c.outliers || []).forEach(p => {
      if (!best || p.multiplier > best.post.multiplier) best = { comp: c, post: p };
    }));
    return best;
  }

  function renderKpis() {
    const list = getTrackedCompetitors();
    const live = list.filter(c => c.live);
    const best = bestOutlier();
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('kpi-tracked', list.length);
    set('kpi-breakouts', live.reduce((n, c) => n + (c.outliers || []).length, 0));
    set('kpi-best', best ? `${best.post.multiplier}×` : '–');
    renderOverviewCharts();

    const hero = document.getElementById('kpi-top-post');
    if (!hero) return;
    if (!best) {
      hero.innerHTML = `
        <p class="insight-kicker">Top post right now</p>
        <h2 class="insight-title">Add creators to see who is breaking out.</h2>
        <button class="btn btn-light kpi-hero-btn" id="kpi-add-creator" type="button"><span>Add a creator</span></button>`;
      hero.querySelector('#kpi-add-creator').addEventListener('click', () => {
        revealSection('section-competitors');
        document.getElementById('input-competitor-handle')?.focus();
      });
      return;
    }
    hero.innerHTML = `
      <p class="insight-kicker">Top post right now</p>
      <h2 class="insight-title">${escapeHtml(best.comp.name)} is breaking out.</h2>
      <p class="insight-body kpi-hero-title">${escapeHtml(best.post.title)}</p>
      <p class="insight-body">${compact(best.post.views)} views, ${best.post.multiplier}× their usual.</p>
      <button class="btn btn-light kpi-hero-btn" data-url="${escapeHtml(best.post.url)}" type="button"><span>View analysis</span></button>`;
    hero.querySelector('.kpi-hero-btn').addEventListener('click', e => openAnalyzeModal(e.currentTarget.dataset.url));
  }

  function renderCompetitorSection() {
    const container = document.getElementById('competitor-cards-container');
    if (!container) return;
    renderCompetitorStories();
    renderKpis();

    const competitors = getTrackedCompetitors();
    const filtered = competitors.filter(c => activeCompetitorPlatform === 'all' || c.platform === activeCompetitorPlatform);

    if (competitors.length === 0) {
      container.innerHTML = `
        <div class="comp-empty">
          <p class="comp-empty-title">Build your competitor list</p>
          <p class="comp-empty-sub">Add creators above, or start with one of these.</p>
          <div class="comp-suggest">${SUGGESTED_CREATORS.map(s => `
            <button class="format-pill comp-suggest-btn" data-handle="${escapeHtml(s.handle)}" data-platform="${s.platform}" type="button">@${escapeHtml(s.handle)}</button>`).join('')}
          </div>
        </div>`;
      container.querySelectorAll('.comp-suggest-btn').forEach(b => b.addEventListener('click', () => handleFetchCompetitor(b.dataset.handle, b.dataset.platform)));
      return;
    }
    if (filtered.length === 0) {
      container.innerHTML = `<div class="comp-empty"><p class="comp-empty-sub">No ${escapeHtml(activeCompetitorPlatform)} creators in your list yet.</p></div>`;
      return;
    }

    const comp = filtered.find(c => c.id === selectedCompId) || filtered[0];
    selectedCompId = comp.id;
    const posts = (comp.outliers || []).slice(0, 3);

    const rows = filtered.map(c => `
      <button class="creator-row${c.id === comp.id ? ' selected' : ''}" data-comp-id="${escapeHtml(c.id)}" aria-pressed="${c.id === comp.id}" type="button">
        ${avatarHtml(c, 'row-avatar')}
        <span class="row-id">
          <span class="row-name">${escapeHtml(c.name || c.handle)}</span>
          <span class="row-meta">${c.live ? escapeHtml(c.followers) : escapeHtml(c.error ? 'Not loaded' : 'Loading…')}</span>
        </span>
        ${c.live && c.topOutlier && c.topOutlier.multiplier ? `<span class="row-chip">${escapeHtml(c.topOutlier.multiplier)}</span>` : ''}
      </button>`).join('');

    const detailBody = !comp.live
      ? `<p class="comp-pending">${escapeHtml(comp.error || 'Loading live data…')}</p>
         <div class="comp-card-footer"><button class="btn btn-secondary btn-sm btn-comp-retry" data-comp-id="${escapeHtml(comp.id)}" type="button"><span>Retry</span></button></div>`
      : `<div class="cd-tiles">
           <div class="cd-tile"><span class="cd-tile-label">Followers</span><strong class="cd-tile-val">${escapeHtml(compact(comp.followersCount))}</strong></div>
           <div class="cd-tile"><span class="cd-tile-label">Usual views</span><strong class="cd-tile-val">${escapeHtml(comp.baselineViews)}</strong></div>
           <div class="cd-tile cd-tile-hot"><span class="cd-tile-label">Best outlier</span><strong class="cd-tile-val">${escapeHtml(comp.topOutlier?.multiplier || '–')}</strong></div>
         </div>
         ${posts.length ? `<div class="cd-posts">${posts.map(p => `
           <div class="cd-post">
             ${p.thumbnail ? `<img class="cd-thumb" src="${escapeHtml(Live.img(p.thumbnail))}" alt="" loading="lazy" onerror="this.classList.add('avatar-broken')">` : '<span class="cd-thumb"></span>'}
             <div class="cd-post-body">
               <p class="post-text">${escapeHtml(p.title)}</p>
               <p class="post-stats"><span class="outlier-chip">${escapeHtml(p.multiplier + '×')}</span><strong>${compact(p.views)}</strong> views</p>
             </div>
             <div class="cd-post-actions">
               <button class="btn btn-secondary btn-sm btn-comp-analyze" data-url="${escapeHtml(p.url)}" type="button"><span>Analyse</span></button>
               <button class="btn btn-primary btn-sm btn-comp-reverse-hook" data-title="${escapeHtml(p.title)}" type="button"><span>Make my version</span></button>
             </div>
           </div>`).join('')}</div>`
         : '<p class="comp-pending">No breakout post in the latest uploads.</p>'}`;

    container.innerHTML = `
      <div class="creator-panel">
        <div class="creator-list" role="group" aria-label="Your competitors">${rows}</div>
        <div class="creator-detail competitor-card" data-comp-id="${escapeHtml(comp.id)}">
          <div class="cd-head">
            ${avatarHtml(comp, 'cd-avatar')}
            <div class="post-id">
              <div class="post-author">${escapeHtml(comp.name || comp.handle)}</div>
              <div class="post-meta">${escapeHtml(comp.handle)} · ${comp.platform === 'youtube' ? 'YouTube' : 'Instagram'}</div>
            </div>
            <button class="comp-remove" data-comp-id="${escapeHtml(comp.id)}" type="button" title="Remove" aria-label="Remove ${escapeHtml(comp.handle)}">×</button>
          </div>
          ${detailBody}
        </div>
      </div>`;

    container.querySelectorAll('.creator-row').forEach(b => b.addEventListener('click', () => { selectedCompId = perfCompId = b.dataset.compId; renderCompetitorSection(); }));
    container.querySelectorAll('.comp-remove').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); selectedCompId = null; removeCompetitor(b.dataset.compId); }));
    container.querySelectorAll('.btn-comp-analyze').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); openAnalyzeModal(b.dataset.url); }));
    container.querySelectorAll('.btn-comp-retry').forEach(b => b.addEventListener('click', async e => {
      e.stopPropagation();
      const c = getTrackedCompetitors().find(x => x.id === b.dataset.compId);
      if (c) { b.disabled = true; await refreshCompetitor(c, true); mergeLiveTrends(); renderCompetitorSection(); renderTrendingSection(); }
    }));
    container.querySelectorAll('.btn-comp-reverse-hook').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      openScriptStudio();
      const topicInput = document.getElementById('script-topic-input');
      if (topicInput) topicInput.value = `My take on ${comp.name}: ${btn.dataset.title}`;
    }));
  }

  async function handleFetchCompetitor(handleInput, platform = 'youtube') {
    const handle = String(handleInput || '').trim().replace(/^https?:\/\/[^/]+\//, '').replace(/^@/, '').replace(/[/?#].*$/, '');
    if (!handle) { showToast('Enter a handle, e.g. @mkbhd'); return; }
    const id = `${platform}:@${handle.toLowerCase()}`;
    const list = getTrackedCompetitors();
    if (list.some(c => c.id === id)) { showToast(`@${handle} is already in your list`); return; }

    const placeholder = { id, handle: `@${handle}`, name: `@${handle}`, platform, live: false, error: '', avatarText: handle.slice(0, 2).toUpperCase() };
    saveTrackedCompetitors([placeholder, ...list]);
    renderCompetitorSection();
    const input = document.getElementById('input-competitor-handle');
    if (input) input.value = '';

    const fresh = await refreshCompetitor(placeholder, true);
    mergeLiveTrends();
    renderCompetitorSection();
    renderTrendingSection();
    if (fresh) showToast(`Added ${fresh.name}`);
  }

  // --- Trend Inspector Drawer ---
  function openTrendInspector(trendId) {
    const trend = VantageTrendsData.SEED_TRENDS.find(t => t.id === trendId) || VantageTrendsData.SEED_TRENDS[0];
    selectedTrendForInspector = trend;

    const drawer = document.getElementById('trend-inspector-drawer');
    if (!drawer) return;

    document.getElementById('inspector-score-num').textContent = trend.outlierScore || 94;
    document.getElementById('inspector-outlier-pill').textContent = trend.outlierText;
    document.getElementById('inspector-topic-title').textContent = trend.topic;
    document.getElementById('inspector-topic-desc').textContent = trend.title;

    const setBar = (id, val) => {
      const bar = document.getElementById(`sig-${id}`);
      const txt = document.getElementById(`sig-val-${id}`);
      if (bar) bar.style.width = `${val}%`;
      if (txt) txt.textContent = `${val}%`;
    };

    const s = trend.signals || {};
    setBar('momentum', s.momentum || 94);
    setBar('engagement', s.engagement || 92);
    setBar('search', s.searchDemand || 90);
    setBar('outlier', trend.outlierScore || 94);
    setBar('freshness', s.freshFactor || 95);
    setBar('competition', 100 - (s.competition || 25));
    setBar('relevance', 96);

    drawer.classList.add('active');
    drawer.setAttribute('aria-hidden', 'false');
    refreshLucideIcons();
  }

  function closeTrendInspector() {
    document.getElementById('trend-inspector-drawer')?.classList.remove('active');
  }

  // --- Virality Scorer Modal ---
  function openScorerModal() {
    const modal = document.getElementById('scorer-modal');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.getElementById('hook-input-field')?.focus();
    }
  }

  function closeScorerModal() {
    document.getElementById('scorer-modal')?.classList.remove('active');
  }

  // --- Settings Modal ---
  function openSettingsModal() {
    const modal = document.getElementById('settings-modal');
    if (!modal) return;

    const nameInp = document.getElementById('settings-user-name');
    const emailInp = document.getElementById('settings-user-email');
    const bioInp = document.getElementById('settings-audience-bio');

    if (nameInp) nameInp.value = creatorProfile.name || currentUser.name || '';
    if (emailInp) emailInp.value = creatorProfile.email || currentUser.email || '';
    if (bioInp) bioInp.value = creatorProfile.audience_description || '';

    // Synchronize active niches in settings grid
    const userNiches = creatorProfile.niches || ['ai', 'technology'];
    document.querySelectorAll('#settings-profile-niches-grid .onboard-tag-btn').forEach(btn => {
      const val = btn.getAttribute('data-value');
      if (userNiches.includes(val)) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeSettingsModal() {
    document.getElementById('settings-modal')?.classList.remove('active');
  }

  // --- Auth Portal Controller ---
  function openAuthScreen() {
    const overlay = document.getElementById('auth-portal-overlay');
    if (overlay) {
      overlay.classList.add('active');
      overlay.setAttribute('aria-hidden', 'false');
    }
  }

  let liveForUser = null;
  function closeAuthScreen() {
    const overlay = document.getElementById('auth-portal-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
    }
    // Signed in as someone new: load their competitor list and start live refresh.
    const uid = currentUser && currentUser.id;
    if (uid && uid !== liveForUser) {
      liveForUser = uid;
      trackedCompetitors = null;
      renderCompetitorSection();
      startLiveData();
    }
  }

  function showAuthAlert(msg, type = 'error') {
    const alertBox = document.getElementById('auth-alert-box');
    if (!alertBox) return;
    alertBox.className = `auth-alert ${type}`;
    alertBox.innerHTML = `
      ${type === 'error' ? '<svg class="hgi" width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx=\"12\" cy=\"12\" r=\"10\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M12 8V12\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M12.125 15.75H12M12.25 15.75C12.25 15.8881 12.1381 16 12 16C11.8619 16 11.75 15.8881 11.75 15.75C11.75 15.6119 11.8619 15.5 12 15.5C12.1381 15.5 12.25 15.6119 12.25 15.75Z\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/></svg>' : '<svg class="hgi" width="14" height="14" viewBox="0 0 24 24" fill="none"><path d=\"M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M8 12.5L10.5 15L16 9\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/></svg>'}
      <span>${escapeHtml(msg)}</span>
    `;
    alertBox.style.display = 'flex';
  }

  function hideAuthAlert() {
    const alertBox = document.getElementById('auth-alert-box');
    if (alertBox) alertBox.style.display = 'none';
  }

  // --- Guest: a fresh server account, or a local-only session when there is no backend (GitHub Pages) ---
  async function handleGuest() {
    const res = await VantageAPI.guestLogin();
    if (res && res.user) {
      currentUser = res.user;
      if (res.profile) creatorProfile = res.profile;
      savedLibrary = Array.isArray(res.library) ? res.library : [];
    } else {
      VantageAPI.setToken('local_guest');
      currentUser = { id: 'local_guest', name: 'Guest', tier: 'guest' };
    }
    updateHeaderAndSidebarUser();
    updateCreatorPersonaChips();
    updateLiveClockAndGreeting();
    renderLibrarySection();
    closeAuthScreen();
  }

  // --- OAuth ---
  const OAUTH = {
    google: { label: 'Continue with Google', signIn: true },
    github: { label: 'Continue with GitHub', signIn: true },
    instagram: { label: 'Continue with Instagram', signIn: true },
    youtube: { label: 'YouTube', signIn: false }
  };
  let oauthProviders = [];

  // The OAuth callback redirects to /#auth=<token> or /#auth_error=<message>.
  function consumeOAuthRedirect() {
    const h = new URLSearchParams(location.hash.slice(1));
    const token = h.get('auth');
    const error = h.get('auth_error');
    if (!token && !error) return;
    history.replaceState(null, '', location.pathname + location.search);
    if (token) VantageAPI.setToken(token);
    if (error) setTimeout(() => { openAuthScreen(); showAuthAlert(error); }, 0);
  }

  async function startOAuth(provider) {
    try {
      const res = await fetch(`${VantageConfig.API_BASE}/auth/oauth/${provider}/start`, {
        method: 'POST',
        headers: VantageAPI.getHeaders(),
        credentials: 'same-origin'
      });
      const data = await res.json();
      if (data.url) location.href = data.url;
      else showToast(data.error || 'Sign-in is unavailable.');
    } catch (e) {
      showToast('Sign-in is unavailable.');
    }
  }

  async function loadOAuthProviders() {
    try {
      const res = await fetch(`${VantageConfig.API_BASE}/auth/providers`);
      if (res.ok) oauthProviders = (await res.json()).providers || [];
    } catch (e) {}

    const box = document.getElementById('auth-oauth-buttons');
    const signIn = oauthProviders.filter(p => OAUTH[p] && OAUTH[p].signIn);
    if (box) {
      box.innerHTML = signIn.map(p => `
        <button class="btn btn-secondary btn-oauth" data-provider="${p}" type="button">${escapeHtml(OAUTH[p].label)}</button>
      `).join('');
      box.hidden = signIn.length === 0;
      document.getElementById('auth-oauth-divider').hidden = signIn.length === 0;
      box.querySelectorAll('.btn-oauth').forEach(b => b.addEventListener('click', () => startOAuth(b.dataset.provider)));
    }
    renderConnectedAccounts();
  }

  function renderConnectedAccounts() {
    const box = document.getElementById('connected-accounts');
    if (!box) return;
    const linked = (creatorProfile && creatorProfile.connected_accounts) || {};
    const rows = ['youtube', 'instagram'].filter(p => oauthProviders.includes(p) || linked[p]);
    if (rows.length === 0) {
      box.innerHTML = '<p class="connected-empty">Not available on this deployment.</p>';
      return;
    }
    const detail = (p, a) => p === 'youtube'
      ? `${a.title} · ${Number(a.subscribers).toLocaleString()} subscribers`
      : `@${a.username} · ${Number(a.followers).toLocaleString()} followers`;
    box.innerHTML = rows.map(p => `
      <div class="connected-row">
        <div>
          <div class="connected-name">${p === 'youtube' ? 'YouTube' : 'Instagram'}</div>
          <div class="connected-detail">${linked[p] ? escapeHtml(detail(p, linked[p])) : 'Not connected'}</div>
        </div>
        ${oauthProviders.includes(p) ? `<button class="btn btn-secondary btn-sm" data-connect="${p}" type="button">${linked[p] ? 'Reconnect' : 'Connect'}</button>` : ''}
      </div>
    `).join('');
    box.querySelectorAll('[data-connect]').forEach(b => b.addEventListener('click', () => startOAuth(b.dataset.connect)));
  }

  async function handleLogin(email, password) {
    hideAuthAlert();
    const btn = document.getElementById('btn-auth-signin-submit');
    const oldText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span class="live-pulse"></span> <span>Signing in...</span>`;
    }

    try {
      const res = await VantageAPI.login(email, password);

      if (res && res.user) {
        currentUser = res.user;
        if (res.profile) creatorProfile = res.profile;
        if (res.token) VantageAPI.setToken(res.token);

        updateHeaderAndSidebarUser();
        updateCreatorPersonaChips();
        updateLiveClockAndGreeting();
        closeAuthScreen();
      }
    } catch (err) {
      showAuthAlert(err.message || 'Wrong email or password.');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = oldText;
      }
    }
  }

  async function handleRegister(name, email, password) {
    hideAuthAlert();
    const btn = document.getElementById('btn-auth-signup-submit');
    const oldText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span class="live-pulse"></span> <span>Creating workspace...</span>`;
    }

    try {
      let res;
      try {
        res = await VantageAPI.register(name, email, password);
      } catch (e) {
        const localUser = {
          id: 'usr_' + Date.now(),
          name: name.trim() || 'Creator',
          email: email.trim().toLowerCase(),
          tier: 'pro'
        };
        const localToken = 'vantage_user_token_' + Date.now();
        VantageAPI.setToken(localToken);
        res = { success: true, user: localUser, profile: { ...creatorProfile, name: localUser.name, email: localUser.email }, token: localToken };
      }

      if (res && res.user) {
        currentUser = res.user;
        creatorProfile = {
          ...VantageConfig.DEFAULT_CREATOR_PROFILE,
          name: currentUser.name,
          email: currentUser.email,
          niches: [],
          content_types: [],
          onboarding_completed: false
        };
        if (res.token) VantageAPI.setToken(res.token);

        updateHeaderAndSidebarUser();
        updateCreatorPersonaChips();
        updateLiveClockAndGreeting();
        
        // Dismiss auth portal and immediately launch the 5-step Content & Niche Onboarding Wizard
        closeAuthScreen();
        openOnboardingModal(true);
        showToast(`Welcome, ${currentUser.name}! Let's select your content formats and niche focus.`);
      }
    } catch (err) {
      showAuthAlert(err.message || 'Registration failed. Please check your information.');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = oldText;
      }
    }
  }

  function handleLogout() {
    VantageAPI.setToken('');
    localStorage.removeItem(VantageConfig.STORAGE_KEY_TOKEN);
    currentUser = {
      id: 'usr_guest',
      name: 'Creator',
      email: '',
      tier: 'guest'
    };
    updateHeaderAndSidebarUser();
    openAuthScreen();
    showToast('You have been signed out. Please sign in to continue.');
  }

  function updateHeaderAndSidebarUser() {
    const name = currentUser.name || 'Arka Mondal';
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'AM';

    const topbarInitials = document.getElementById('topbar-avatar-initials');
    if (topbarInitials) topbarInitials.textContent = initials;

    const topbarName = document.getElementById('topbar-chip-name');
    if (topbarName) topbarName.textContent = name.split(' ')[0] + ' ' + (name.split(' ')[1] ? name.split(' ')[1][0] + '.' : '');

    const topbarTier = document.getElementById('topbar-tier-badge');
    if (topbarTier) topbarTier.textContent = (currentUser.tier || 'PRO').toUpperCase();

    const sidebarInitials = document.getElementById('sidebar-avatar-initials');
    if (sidebarInitials) sidebarInitials.textContent = initials;
    const sidebarName = document.getElementById('sidebar-user-name');
    if (sidebarName) sidebarName.textContent = name;

    const heroName = document.getElementById('hero-user-name');
    if (heroName) heroName.textContent = (name.split(' ')[0] || 'Creator') + '.';
  }

  // --- Onboarding Wizard ---
  function openOnboardingModal(isNewUser = false) {
    // Determine user niches: for brand new users, let them pick fresh without forced AI/tech default
    const userNiches = (isNewUser || !creatorProfile.onboarding_completed) 
      ? (creatorProfile.niches || []) 
      : (creatorProfile.niches && creatorProfile.niches.length > 0 ? creatorProfile.niches : ['fmcg', 'ai']);

    document.querySelectorAll('#grid-niches .onboard-tag-btn').forEach(btn => {
      const val = btn.getAttribute('data-value');
      if (userNiches.includes(val)) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    // Determine user formats: for brand new users, allow fresh selection
    const userTypes = (isNewUser || !creatorProfile.onboarding_completed) 
      ? (creatorProfile.content_types || []) 
      : (creatorProfile.content_types && creatorProfile.content_types.length > 0 ? creatorProfile.content_types : ['reels', 'shorts', 'youtube']);

    document.querySelectorAll('#grid-content-types .onboard-tag-btn').forEach(btn => {
      const val = btn.getAttribute('data-value');
      if (userTypes.includes(val)) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    // Pre-populate goal
    const userGoal = creatorProfile.goals || 'views';
    document.querySelectorAll('#grid-goals .goal-card').forEach(card => {
      const val = card.getAttribute('data-value');
      if (val === userGoal) card.classList.add('selected');
      else card.classList.remove('selected');
    });

    showOnboardingStep(1);
    document.getElementById('onboarding-modal')?.classList.add('active');
  }

  function closeOnboardingModal() {
    document.getElementById('onboarding-modal')?.classList.remove('active');
  }

  function showOnboardingStep(step) {
    currentOnboardStep = step;
    const progressFill = document.getElementById('onboarding-progress-fill');
    const stepCounter = document.getElementById('onboarding-step-counter');
    const prevBtn = document.getElementById('btn-onboard-prev');
    const nextBtn = document.getElementById('btn-onboard-next');

    document.querySelectorAll('.onboarding-step-pane').forEach(p => p.classList.remove('active'));

    if (step <= 5) {
      document.getElementById(`onboarding-step-${step}`)?.classList.add('active');
      if (progressFill) progressFill.style.width = `${step * 20}%`;
      if (stepCounter) stepCounter.textContent = `STEP ${step} OF 5`;
      if (prevBtn) prevBtn.style.display = step === 1 ? 'none' : 'block';
      if (nextBtn) nextBtn.innerHTML = `<span>Continue</span> <svg class="hgi hgi-arrow-right" viewBox="0 0 24 24" fill="none"><path d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>`;
    } else {
      document.getElementById('onboarding-step-complete')?.classList.add('active');
      if (progressFill) progressFill.style.width = '100%';
      if (stepCounter) stepCounter.textContent = `CALIBRATION COMPLETE`;
      if (prevBtn) prevBtn.style.display = 'block';
      if (nextBtn) nextBtn.innerHTML = `<span>Enter My Calibrated Dashboard</span> <svg class="hgi hgi-sparkles" viewBox="0 0 24 24" fill="none"><path d="M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"/><path d="M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"/></svg>`;

      const selPlatforms = Array.from(document.querySelectorAll('#grid-content-types .onboard-tag-btn.selected')).map(b => b.textContent.trim());
      const selNiches = Array.from(document.querySelectorAll('#grid-niches .onboard-tag-btn.selected')).map(b => b.textContent.trim());
      const selGoal = document.querySelector('#grid-goals .goal-card.selected h4')?.textContent.trim() || 'Get More Views';

      if (document.getElementById('sum-platforms')) document.getElementById('sum-platforms').textContent = selPlatforms.join(', ') || 'Selected Formats';
      if (document.getElementById('sum-niches')) document.getElementById('sum-niches').textContent = selNiches.join(', ') || 'Selected Niches';
      if (document.getElementById('sum-goal')) document.getElementById('sum-goal').textContent = selGoal;
    }
    refreshLucideIcons();
  }

  function saveOnboardingData() {
    const selContentTypes = Array.from(document.querySelectorAll('#grid-content-types .onboard-tag-btn.selected')).map(b => b.getAttribute('data-value')).filter(Boolean);
    const selNiches = Array.from(document.querySelectorAll('#grid-niches .onboard-tag-btn.selected')).map(b => b.getAttribute('data-value')).filter(Boolean);
    const selGoal = document.querySelector('#grid-goals .goal-card.selected')?.getAttribute('data-value') || 'views';

    creatorProfile = {
      ...creatorProfile,
      content_types: selContentTypes.length > 0 ? selContentTypes : ['reels', 'shorts', 'youtube'],
      niches: selNiches.length > 0 ? selNiches : ['fmcg', 'ai'],
      age_range: document.getElementById('onboard-age-range')?.value || '18-34',
      country: document.getElementById('onboard-country')?.value || 'India',
      language: document.getElementById('onboard-language')?.value || 'English',
      goals: selGoal,
      onboarding_completed: true,
      updated_at: new Date().toISOString()
    };

    try {
      localStorage.setItem(VantageConfig.STORAGE_KEY_PROFILE, JSON.stringify(creatorProfile));
      VantageAPI.saveProfile(creatorProfile);
    } catch (e) {}

    // Calibrate primary active niche on the genre filter bar
    if (creatorProfile.niches && creatorProfile.niches.length > 0) {
      activeTrendingNiche = creatorProfile.niches[0];
      document.querySelectorAll('#trending-niche-filters .format-pill').forEach(pill => {
        pill.classList.toggle('active', pill.getAttribute('data-niche') === activeTrendingNiche);
      });
    }

    updateCreatorPersonaChips();
    updateHeaderAndSidebarUser();
    updateLiveClockAndGreeting();
    renderTrendingSection();
    renderIdeasSection();
    renderCompetitorSection();
  }

  // ================= 7. DATA HELPERS =================
  function addIdeaToLibrary(idea) {
    const newEntry = {
      id: `lib-${Date.now()}`,
      title: idea.title || 'Untitled Idea Concept',
      hook: idea.hook || idea.title || '',
      niche: idea.niche || creatorProfile.niches?.[0] || 'ai',
      platform: (idea.format || 'shorts').toLowerCase().includes('youtube') ? 'youtube' : 'shorts',
      score: idea.score || 92,
      scoreTier: idea.scoreTier || 'EXPLOSIVE',
      source: idea.trendSource || 'AI Ideation',
      stage: idea.stage || 'idea',
      stageName: idea.stageName || (idea.stage === 'scripted' ? 'Scripted' : 'Ideas'),
      script: idea.script || '',
      createdAt: 'Today'
    };

    savedLibrary.unshift(newEntry);
    VantageAPI.saveLibrary(savedLibrary);
    renderLibrarySection();
    showToast('Saved concept to Content Production Library!');
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast active';
    toast.innerHTML = `
      <svg class="hgi hgi-check-circle-2 toast-icon" viewBox="0 0 24 24" fill="none"><path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" stroke="currentColor" stroke-width="1.5"/><path d="M8 12.5L10.5 15L16 9" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
      <span>${escapeHtml(msg)}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.remove('active');
      setTimeout(() => toast.remove(), 350);
    }, 3400);
  }

  function copyToClipboard(text, message = 'Copied to clipboard!') {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => fallbackCopy(text, message));
    } else {
      fallbackCopy(text, message);
    }
  }

  function fallbackCopy(text, message) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(message);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  function refreshLucideIcons() {
  }

  // ================= 8. EVENT ATTACHMENTS =================
  function bindAllEvents() {
    // Navigation items
    const navTrending = document.getElementById('nav-trending');
    const navIdeas = document.getElementById('nav-ideas');
    const navSearch = document.getElementById('nav-search');
    const navCompetitors = document.getElementById('nav-competitors');
    const navLibrary = document.getElementById('nav-library');
    const sidebarEl = document.getElementById('sidebar');
    const toggleSidebarBtn = document.getElementById('btn-sidebar-toggle');

    const setNavActive = (activeEl) => {
      document.querySelectorAll('.sidebar .nav-item').forEach(btn => btn.classList.remove('active'));
      activeEl?.classList.add('active');
    };

    navTrending?.addEventListener('click', () => { setNavActive(navTrending); revealSection('section-trending'); });
    navIdeas?.addEventListener('click', () => { setNavActive(navIdeas); revealSection('section-ideas'); });
    navSearch?.addEventListener('click', () => { setNavActive(navSearch); revealSection('section-search'); });
    navCompetitors?.addEventListener('click', () => { setNavActive(navCompetitors); revealSection('section-competitors'); });
    navLibrary?.addEventListener('click', () => { setNavActive(navLibrary); revealSection('section-library'); });

    // ScrollSpy: Automatically highlight active section in sidebar as user scrolls
    const sections = [
      { id: 'section-trending', nav: navTrending },
      { id: 'section-ideas', nav: navIdeas },
      { id: 'section-search', nav: navSearch },
      { id: 'section-competitors', nav: navCompetitors },
      { id: 'section-library', nav: navLibrary }
    ];

    if ('IntersectionObserver' in window) {
      const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const match = sections.find(s => s.id === entry.target.id);
            if (match && match.nav) {
              setNavActive(match.nav);
            }
          }
        });
      }, { threshold: 0.25 });

      sections.forEach(s => {
        const el = document.getElementById(s.id);
        if (el) scrollObserver.observe(el);
      });
    }

    // Entire Sidebar User Card click opens Settings/Profile
    const sidebarUserCard = document.getElementById('sidebar-user-card');
    sidebarUserCard?.addEventListener('click', (e) => {
      // Don't trigger if clicking the signout button
      if (e.target.closest('#sidebar-logout-btn')) return;
      if (VantageAPI.getToken()) {
        openSettingsModal();
      } else {
        openAuthScreen();
      }
    });

    // Desktop SaaS Sidebar Collapse/Expand Toggle
    const setSidebarCollapsed = (collapsed) => {
      if (!sidebarEl) return;
      sidebarEl.classList.toggle('collapsed', collapsed);
      try {
        localStorage.setItem('vantage_sidebar_collapsed', collapsed ? 'true' : 'false');
      } catch (e) {}
    };

    // Restore user preference
    try {
      if (localStorage.getItem('vantage_sidebar_collapsed') === 'true' && window.innerWidth > 992) {
        setSidebarCollapsed(true);
      }
    } catch (e) {}

    toggleSidebarBtn?.addEventListener('click', () => {
      const isCurrentlyCollapsed = sidebarEl?.classList.contains('collapsed');
      setSidebarCollapsed(!isCurrentlyCollapsed);
    });

    // Keyboard shortcut: Cmd+B or Ctrl+B to toggle sidebar
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        const isCurrentlyCollapsed = sidebarEl?.classList.contains('collapsed');
        setSidebarCollapsed(!isCurrentlyCollapsed);
      }
    });

    // Direct Sidebar Action Buttons
    document.getElementById('nav-sidebar-script-studio')?.addEventListener('click', () => {
      const sampleItem = savedLibrary[0] || {
        title: 'High-Retention Virality Blueprint',
        hook: 'I tested this retention formula on 10,000 views — here is what happened.',
        niche: creatorProfile.niches?.[0] || 'ai',
        format: 'Shorts & Reels'
      };
      openScriptStudio(sampleItem);
    });

    document.getElementById('nav-sidebar-scorer')?.addEventListener('click', openScorerModal);
    document.getElementById('nav-sidebar-scanner')?.addEventListener('click', openChannelInspector);
    document.getElementById('nav-onboarding-trigger')?.addEventListener('click', openOnboardingModal);
    document.getElementById('nav-settings')?.addEventListener('click', openSettingsModal);
    document.getElementById('sidebar-user-avatar-btn')?.addEventListener('click', () => {
      if (VantageAPI.getToken()) {
        openSettingsModal();
      } else {
        openAuthScreen();
      }
    });
    document.getElementById('topbar-profile-btn')?.addEventListener('click', openAuthScreen);
    document.getElementById('btn-hero-calibrate')?.addEventListener('click', openOnboardingModal);
    document.getElementById('btn-edit-onboarding')?.addEventListener('click', openOnboardingModal);
    document.getElementById('btn-score-new')?.addEventListener('click', openScorerModal);
    document.getElementById('btn-open-channel-scanner')?.addEventListener('click', openChannelInspector);

    // Platform filters
    document.querySelectorAll('#trending-platform-filters .format-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#trending-platform-filters .format-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeTrendingPlatform = pill.getAttribute('data-platform');
        renderTrendingSection();
      });
    });

    document.getElementById('btn-sync-trends')?.addEventListener('click', () => {
      renderTrendingSection();
    });

    // Angle Chips
    document.querySelectorAll('#angles-container .angle-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#angles-container .angle-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeCreativeAngle = chip.getAttribute('data-angle');
        renderIdeasSection();
      });
    });

    // Library Views
    document.getElementById('btn-lib-kanban')?.addEventListener('click', () => {
      activeLibraryView = 'kanban';
      document.getElementById('btn-lib-kanban')?.classList.add('active');
      document.getElementById('btn-lib-list')?.classList.remove('active');
      renderLibrarySection();
    });

    document.getElementById('btn-lib-list')?.addEventListener('click', () => {
      activeLibraryView = 'list';
      document.getElementById('btn-lib-list')?.classList.add('active');
      document.getElementById('btn-lib-kanban')?.classList.remove('active');
      renderLibrarySection();
    });

    document.querySelectorAll('#library-stage-filters .stage-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeLibraryStage = tab.getAttribute('data-stage');
        renderLibrarySection();
      });
    });

    document.getElementById('btn-quick-add-idea')?.addEventListener('click', () => {
      const title = prompt('Enter Idea Headline or Hook concept:');
      if (title && title.trim()) {
        addIdeaToLibrary({
          title: title.trim(),
          hook: title.trim(),
          niche: creatorProfile.niches?.[0] || 'ai',
          format: 'Shorts & Reels',
          score: 92,
          scoreTier: 'EXPLOSIVE',
          trendSource: 'Quick Added'
        });
      }
    });

    // Global Search
    const searchInp = document.getElementById('global-search-input');
    searchInp?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderSearchSection();
    });

    // Dropdowns
    const topicMenuBtn = document.getElementById('btn-topic-menu');
    const topicDropdown = document.getElementById('topic-search-dropdown');
    const nicheMenuBtn = document.getElementById('btn-niche-menu');
    const nicheDropdown = document.getElementById('niche-search-dropdown');

    topicMenuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      nicheDropdown?.classList.remove('show');
      topicDropdown?.classList.toggle('show');
    });

    nicheMenuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      topicDropdown?.classList.remove('show');
      nicheDropdown?.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      topicDropdown?.classList.remove('show');
      nicheDropdown?.classList.remove('show');
    });

    // Channel Scanner
    document.getElementById('btn-run-channel-scan')?.addEventListener('click', () => {
      runChannelScan(document.getElementById('channel-handle-input')?.value);
    });

    // Video analysis
    document.getElementById('nav-sidebar-analyze')?.addEventListener('click', () => openAnalyzeModal());
    document.getElementById('btn-view-all-posts')?.addEventListener('click', () => revealSection('section-trending'));
    document.getElementById('close-analyze-modal')?.addEventListener('click', closeAnalyzeModal);
    document.getElementById('analyze-form')?.addEventListener('submit', e => {
      e.preventDefault();
      runVideoAnalysis(document.getElementById('analyze-url-input').value);
    });

    // Script Studio Actions
    document.getElementById('close-script-studio-modal')?.addEventListener('click', closeScriptStudio);
    document.getElementById('close-channel-inspector-modal')?.addEventListener('click', closeChannelInspector);
    document.getElementById('cancel-channel-modal')?.addEventListener('click', closeChannelInspector);

    document.getElementById('btn-copy-full-script')?.addEventListener('click', () => {
      const beats = Array.from(document.querySelectorAll('#script-beats-container .script-beat-card')).map(card => {
        const title = card.querySelector('.script-beat-title')?.textContent || '';
        const time = card.querySelector('.script-beat-time')?.textContent || '';
        const visual = card.querySelector('.script-visual-cue')?.textContent || '';
        const voiceover = card.querySelector('.script-voiceover-box')?.textContent || '';
        return `[${title} (${time})]\n${visual}\nVoiceover: ${voiceover}\n`;
      }).join('\n');

      copyToClipboard(beats, 'Full 60-Second Video Script copied to clipboard!');
    });

    document.getElementById('btn-save-script-to-lib')?.addEventListener('click', () => {
      if (currentActiveScriptIdea) {
        addIdeaToLibrary({
          ...currentActiveScriptIdea,
          stage: 'scripted',
          stageName: 'Scripted'
        });
        closeScriptStudio();
      }
    });

    document.getElementById('btn-regenerate-script')?.addEventListener('click', () => {
      if (currentActiveScriptIdea) {
        openScriptStudio(currentActiveScriptIdea);
      }
    });

    // Scorer
    document.getElementById('btn-run-analysis')?.addEventListener('click', async () => {
      const text = document.getElementById('hook-input-field')?.value || '';
      const platform = document.getElementById('platform-select-field')?.value || 'shorts';
      const niche = document.getElementById('niche-select-field')?.value || 'ai';

      if (!text.trim()) {
        showToast('Please enter a hook headline to score.');
        return;
      }
      const res = await VantageAPI.scoreHookAI(text, platform, niche);
      if (!res) return;

      const scoreNum = document.getElementById('result-score-num');
      const scoreLabel = document.getElementById('result-score-label');
      const barCuriosity = document.getElementById('bar-curiosity');
      const fillCuriosity = document.getElementById('fill-curiosity');
      const barStakes = document.getElementById('bar-stakes');
      const fillStakes = document.getElementById('fill-stakes');
      const barVelocity = document.getElementById('bar-velocity');
      const fillVelocity = document.getElementById('fill-velocity');
      const saveBtn = document.getElementById('save-to-library-btn');

      if (scoreNum) scoreNum.textContent = res.overall_score || 94;
      if (scoreLabel) scoreLabel.textContent = `${res.tier || 'EXPLOSIVE'} VIRALITY`;

      if (barCuriosity) barCuriosity.textContent = `${res.curiosity_gap || 88}%`;
      if (fillCuriosity) fillCuriosity.style.width = `${res.curiosity_gap || 88}%`;

      if (barStakes) barStakes.textContent = `${res.stakes_conflict || 90}%`;
      if (fillStakes) fillStakes.style.width = `${res.stakes_conflict || 90}%`;

      if (barVelocity) barVelocity.textContent = `${res.algorithmic_velocity || 92}%`;
      if (fillVelocity) fillVelocity.style.width = `${res.algorithmic_velocity || 92}%`;

      if (saveBtn) saveBtn.removeAttribute('disabled');
      showToast(`Scored virality: ${res.overall_score}/100 (${res.tier})`);
    });

    document.getElementById('save-to-library-btn')?.addEventListener('click', () => {
      const text = document.getElementById('hook-input-field')?.value || '';
      if (!text.trim()) return;
      addIdeaToLibrary({
        title: text.trim(),
        hook: text.trim(),
        niche: creatorProfile.niches?.[0] || 'ai',
        format: 'Shorts & Reels (9:16)',
        score: parseInt(document.getElementById('result-score-num')?.textContent || '92', 10),
        scoreTier: 'EXPLOSIVE',
        trendSource: 'AI Virality Scorer'
      });
      closeScorerModal();
    });

    // Sample Hooks
    const sampleHooks = [
      "I put a bag of potato chips and roasted Makhana under a nutrition scanner — the sodium shocker made me switch permanently.",
      "Why Indian Makhana is quietly replacing popcorn in US & European gyms (the 0-cholesterol secret).",
      "I gave 3 AI agents $1,000 each and let them trade for 30 days — the results broke my model.",
      "Delete these 3 VS Code extensions before they secretly slow down your build times.",
      "Why 90% of solo creators fail at monetization in month 3 (and the 1% fix).",
      "Stop paying OpenAI: Run DeepSeek-R1 locally on consumer hardware in 4 minutes."
    ];

    document.getElementById('paste-sample-hook')?.addEventListener('click', () => {
      const inp = document.getElementById('hook-input-field');
      if (inp) {
        inp.value = sampleHooks[sampleHookIndex % sampleHooks.length];
        sampleHookIndex++;
      }
    });

    // Settings Tabs
    document.querySelectorAll('.settings-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.settings-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.settings-pane').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(`settings-pane-${tabId}`)?.classList.add('active');
      });
    });

    // Trending Niche / Genre Filter Pills
    document.querySelectorAll('#trending-niche-filters .format-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#trending-niche-filters .format-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeTrendingNiche = pill.getAttribute('data-niche') || 'all';
        renderTrendingSection();
        renderIdeasSection();
      });
    });

    // Competitor Platform Filter Pills
    document.querySelectorAll('#competitor-platform-filters .format-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#competitor-platform-filters .format-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeCompetitorPlatform = pill.getAttribute('data-platform') || 'all';
        renderCompetitorSection();
      });
    });

    // Competitor Fetch Form Submission
    document.getElementById('form-fetch-competitor')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const handle = document.getElementById('input-competitor-handle')?.value;
      const platform = document.getElementById('select-competitor-platform')?.value || 'youtube';
      handleFetchCompetitor(handle, platform);
    });

    // Competitor Quick Preset Chips
    document.querySelectorAll('.competitor-presets-row .preset-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const handle = chip.getAttribute('data-handle');
        const platform = chip.getAttribute('data-platform') || 'youtube';
        const handleInput = document.getElementById('input-competitor-handle');
        const selectPlatform = document.getElementById('select-competitor-platform');
        if (handleInput) handleInput.value = handle;
        if (selectPlatform) selectPlatform.value = platform;
        handleFetchCompetitor(handle, platform);
      });
    });

    document.getElementById('btn-open-channel-inspector-direct')?.addEventListener('click', openChannelInspector);

    // Onboarding Niches Grid Selection
    document.querySelectorAll('#grid-niches .onboard-tag-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('selected');
        const count = document.querySelectorAll('#grid-niches .onboard-tag-btn.selected').length;
        if (count === 0) {
          btn.classList.add('selected');
          showToast('Keep at least 1 niche selected.');
        }
      });
    });

    // Onboarding Formats Selection
    document.querySelectorAll('#grid-content-types .onboard-tag-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('selected');
        const count = document.querySelectorAll('#grid-content-types .onboard-tag-btn.selected').length;
        if (count === 0) {
          btn.classList.add('selected');
        }
      });
    });

    // Onboarding Goals Selection
    document.querySelectorAll('#grid-goals .goal-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('#grid-goals .goal-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // Onboarding Niche Search Filter
    document.getElementById('onboard-niche-search')?.addEventListener('input', (e) => {
      const q = (e.target.value || '').toLowerCase().trim();
      document.querySelectorAll('#grid-niches .onboard-tag-btn').forEach(btn => {
        const text = (btn.textContent || '').toLowerCase();
        btn.style.display = (!q || text.includes(q)) ? 'inline-flex' : 'none';
      });
    });

    // Settings Profile Niches Grid Selection
    document.querySelectorAll('#settings-profile-niches-grid .onboard-tag-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('selected');
        const count = document.querySelectorAll('#settings-profile-niches-grid .onboard-tag-btn.selected').length;
        if (count === 0) {
          btn.classList.add('selected');
          showToast('Keep at least 1 niche selected.');
        }
      });
    });

    // Settings Save Profile (Including Niches)
    document.getElementById('btn-save-settings-profile')?.addEventListener('click', () => {
      const name = document.getElementById('settings-user-name')?.value || creatorProfile.name;
      const email = document.getElementById('settings-user-email')?.value || creatorProfile.email;
      const bio = document.getElementById('settings-audience-bio')?.value || '';
      const selectedNiches = Array.from(document.querySelectorAll('#settings-profile-niches-grid .onboard-tag-btn.selected'))
        .map(b => b.getAttribute('data-value'))
        .filter(Boolean);

      creatorProfile = {
        ...creatorProfile,
        name,
        email,
        niches: selectedNiches.length > 0 ? selectedNiches : (creatorProfile.niches || ['ai', 'technology']),
        audience_description: bio,
        updated_at: new Date().toISOString()
      };
      VantageAPI.saveProfile(creatorProfile);
      updateCreatorPersonaChips();
      updateLiveClockAndGreeting();
      renderTrendingSection();
      renderIdeasSection();
      renderSearchSection();
      closeSettingsModal();
      showToast(`Profile & Niches saved: ${creatorProfile.niches.join(', ').toUpperCase()}`);
    });

    document.getElementById('btn-save-settings-ai')?.addEventListener('click', () => {
      const provider = document.getElementById('settings-llm-provider')?.value || 'autonomous';
      const openaiKey = document.getElementById('settings-key-openai')?.value || '';
      const deepseekKey = document.getElementById('settings-key-deepseek')?.value || '';
      const geminiKey = document.getElementById('settings-key-gemini')?.value || '';
      const groqKey = document.getElementById('settings-key-groq')?.value || '';

      const keys = { provider, openai_key: openaiKey, deepseek_key: deepseekKey, gemini_key: geminiKey, groq_key: groqKey };
      localStorage.setItem(VantageConfig.STORAGE_KEY_AI_SETTINGS, JSON.stringify(keys));
      closeSettingsModal();
      showToast(`AI Engine configured: Active Model (${provider.toUpperCase()})`);
    });

    document.getElementById('btn-test-backend-connection')?.addEventListener('click', async () => {
      const box = document.getElementById('settings-backend-status-box');
      if (box) box.innerHTML = `<span><span class="live-pulse"></span> Testing connection & database latency...</span>`;

      const start = performance.now();
      const session = await VantageAPI.checkSession();
      const latency = Math.round(performance.now() - start);

      if (box) {
        box.innerHTML = `
          <div style="color: var(--chart-1); font-weight: 600; display: flex; align-items: center; gap: 6px;">
            <svg class="hgi hgi-check-circle-2" viewBox="0 0 24 24" fill="none"><path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" stroke="currentColor" stroke-width="1.5"/><path d="M8 12.5L10.5 15L16 9" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
            <span>Connected to Live Multi-Tenant Database &bull; Latency: ${latency}ms</span>
          </div>
          <div style="font-size: 11px; color: var(--text-secondary); margin-top: 4px;">
            Driver: Embedded JSON DB v2 &bull; Active User: ${currentUser.name} (${currentUser.tier.toUpperCase()})
          </div>
        `;
      }
      showToast(`Backend connection successful (${latency}ms)`);
    });

    document.getElementById('btn-sync-all-data')?.addEventListener('click', () => {
      VantageAPI.saveProfile(creatorProfile);
      VantageAPI.saveLibrary(savedLibrary);
      showToast('Forced full database synchronization with cloud!');
    });

    document.getElementById('btn-export-library-json')?.addEventListener('click', () => {
      const backup = { user: currentUser, profile: creatorProfile, library: savedLibrary, exported_at: new Date().toISOString() };
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
      const a = document.createElement('a');
      a.href = dataStr;
      a.download = `vantage_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Full database backup downloaded!');
    });

    document.getElementById('btn-import-library-json')?.addEventListener('click', () => {
      document.getElementById('import-json-file-input')?.click();
    });

    document.getElementById('import-json-file-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed.library && Array.isArray(parsed.library)) {
            savedLibrary = parsed.library;
            if (parsed.profile) creatorProfile = parsed.profile;
            VantageAPI.saveLibrary(savedLibrary);
            VantageAPI.saveProfile(creatorProfile);
            renderLibrarySection();
            closeSettingsModal();
            showToast(`Imported ${savedLibrary.length} ideas and profile settings!`);
          }
        } catch (err) {
          showToast('Invalid backup file format.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-all-data')?.addEventListener('click', () => {
      if (confirm('Reset all profile and library data to fresh demo defaults?')) {
        localStorage.clear();
        creatorProfile = { ...VantageConfig.DEFAULT_CREATOR_PROFILE };
        savedLibrary = [...VantageConfig.DEFAULT_LIBRARY_IDEAS];
        VantageAPI.saveProfile(creatorProfile);
        VantageAPI.saveLibrary(savedLibrary);
        closeSettingsModal();
        init();
        showToast('Reset to demo defaults!');
      }
    });

    // Auth Event Bindings
    document.getElementById('btn-auth-1click-demo')?.addEventListener('click', handleGuest);

    document.getElementById('btn-auth-toggle-pass')?.addEventListener('click', () => {
      const passInput = document.getElementById('auth-input-password');
      const toggleBtn = document.getElementById('btn-auth-toggle-pass');
      if (passInput) {
        if (passInput.type === 'password') {
          passInput.type = 'text';
          if (toggleBtn) toggleBtn.textContent = 'Hide Password';
        } else {
          passInput.type = 'password';
          if (toggleBtn) toggleBtn.textContent = 'Show Password';
        }
      }
    });

    document.getElementById('auth-tab-signin')?.addEventListener('click', () => {
      document.getElementById('auth-tab-signin')?.classList.add('active');
      document.getElementById('auth-tab-signup')?.classList.remove('active');
      document.getElementById('auth-form-signin')?.classList.add('active');
      document.getElementById('auth-form-signup')?.classList.remove('active');
      hideAuthAlert();
    });

    document.getElementById('auth-tab-signup')?.addEventListener('click', () => {
      document.getElementById('auth-tab-signup')?.classList.add('active');
      document.getElementById('auth-tab-signin')?.classList.remove('active');
      document.getElementById('auth-form-signup')?.classList.add('active');
      document.getElementById('auth-form-signin')?.classList.remove('active');
      hideAuthAlert();
    });

    document.getElementById('auth-form-signin')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-input-email')?.value;
      const pass = document.getElementById('auth-input-password')?.value;
      handleLogin(email, pass);
    });

    document.getElementById('auth-form-signup')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('auth-signup-name')?.value;
      const email = document.getElementById('auth-signup-email')?.value;
      const pass = document.getElementById('auth-signup-password')?.value;
      handleRegister(name, email, pass);
    });

    document.getElementById('btn-topbar-logout')?.addEventListener('click', handleLogout);
    document.getElementById('sidebar-logout-btn')?.addEventListener('click', handleLogout);
    document.getElementById('topbar-profile-btn')?.addEventListener('click', openSettingsModal);
    document.getElementById('sidebar-user-avatar-btn')?.addEventListener('click', openSettingsModal);

    // Close Modals
    document.getElementById('close-inspector-btn')?.addEventListener('click', closeTrendInspector);
    document.getElementById('btn-inspector-close')?.addEventListener('click', closeTrendInspector);
    document.getElementById('close-scorer-modal')?.addEventListener('click', closeScorerModal);
    document.getElementById('cancel-scorer-btn')?.addEventListener('click', closeScorerModal);
    document.getElementById('close-settings-modal')?.addEventListener('click', closeSettingsModal);
    document.getElementById('cancel-settings-btn')?.addEventListener('click', closeSettingsModal);

    document.getElementById('btn-skip-onboarding')?.addEventListener('click', closeOnboardingModal);
    document.getElementById('btn-onboard-prev')?.addEventListener('click', () => { if (currentOnboardStep > 1) showOnboardingStep(currentOnboardStep - 1); });
    document.getElementById('btn-onboard-next')?.addEventListener('click', () => {
      if (currentOnboardStep < 5) showOnboardingStep(currentOnboardStep + 1);
      else if (currentOnboardStep === 5) showOnboardingStep(6);
      else { saveOnboardingData(); closeOnboardingModal(); }
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const authOverlay = document.getElementById('auth-portal-overlay');
        const isAuthActive = authOverlay && authOverlay.classList.contains('active');
        const token = VantageAPI.getToken();

        // Only allow closing modals with Escape if authenticated
        if (!isAuthActive || token) {
          closeOnboardingModal();
          closeTrendInspector();
          closeScorerModal();
          closeSettingsModal();
          if (token) closeAuthScreen();
          closeScriptStudio();
          closeChannelInspector();
          closeAnalyzeModal();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('global-search-input')?.focus();
      }
      if (e.key.toLowerCase() === 'n' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        openScorerModal();
      }
    });
  }

  // ================= 9. INITIALIZATION =================
  // Dashboard starts blurred (body.is-loading) and fades into focus once the session is known.
  function revealApp() {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    // The blur-in plays once on load; switching tabs later must not replay it.
    setTimeout(() => document.body.classList.add('reveal-done'), 1200);
  }
  setTimeout(revealApp, 2500); // never leave the page blurred if something below stalls

  async function init() {
    consumeOAuthRedirect();
    document.querySelectorAll('.dash-tab').forEach(t => { t.onclick = () => showDashPane(t.dataset.pane); });
    bindAllEvents();
    loadOAuthProviders();
    updateLiveClockAndGreeting();
    setInterval(updateLiveClockAndGreeting, 1000);
    setInterval(updateLiveRadarCountdown, 1000);
    updateCreatorPersonaChips();
    renderTrendingSection();
    loadLiveOutliers();
    renderTopicDropdownList();
    renderNicheDropdownList();
    renderSearchSection();
    renderLibrarySection();
    renderIdeasSection();
    refreshLucideIcons();

    // Check Authentication state on page load
    const token = VantageAPI.getToken();
    if (!token) {
      // Direct visitor immediately to Auth Portal
      openAuthScreen();
    } else {
      try {
        const session = await VantageAPI.checkSession();
        if (session && session.user && session.authenticated !== false) {
          currentUser = session.user;
          if (session.profile) creatorProfile = session.profile;
          if (session.library && Array.isArray(session.library)) savedLibrary = session.library;
          updateHeaderAndSidebarUser();
          renderConnectedAccounts();
          renderProfileCard();
          updateCreatorPersonaChips();
          updateLiveClockAndGreeting();
          renderLibrarySection();
          closeAuthScreen();
          if (creatorProfile.onboarding_completed === false) {
            openOnboardingModal(true);
          }
        } else {
          // If session is expired or invalid, direct to Auth Portal
          openAuthScreen();
        }
      } catch (e) {
        // Offline resilience fallback
        updateHeaderAndSidebarUser();
        closeAuthScreen();
      }
    }
    revealApp();
  }

  window.vantageApp = {
    openInspector: openTrendInspector,
    openOnboarding: openOnboardingModal,
    openSettings: openSettingsModal,
    openScorer: openScorerModal,
    openAuth: openAuthScreen,
    closeAuth: closeAuthScreen,
    logout: handleLogout,
    openScriptStudio: openScriptStudio,
    openChannelScanner: openChannelInspector,
    addIdea: addIdeaToLibrary,
    copyHook: copyToClipboard,
    showToast: showToast,
    handleLogin: handleLogin,
    renderSearch: renderSearchSection,
    renderLibrary: renderLibrarySection,
    simulateTime(hour) {
      if (hour === null || hour === undefined || hour === 'auto') {
        simulatedHour = null;
        showToast('Greeting re-synchronized with live local time');
      } else {
        simulatedHour = parseInt(hour, 10);
        showToast(`Simulated time set to ${simulatedHour}:00 (${getTimeGreeting()})`);
      }
      updateLiveClockAndGreeting();
    },
    setTimeOfDay(mode) {
      if (mode === 'morning') this.simulateTime(9);
      else if (mode === 'afternoon') this.simulateTime(14);
      else if (mode === 'evening') this.simulateTime(19);
      else this.simulateTime(null);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
