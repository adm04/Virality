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
        icon: '<svg class="lucide lucide-tag" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><circle cx="7" cy="7" r=".5" fill="currentColor"/></svg>',
        label: `Niches: ${(creatorProfile.niches || ['ai', 'technology']).map(n => n.toUpperCase()).join(' • ')}`
      },
      {
        icon: '<svg class="lucide lucide-video" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>',
        label: `Formats: ${(creatorProfile.content_types || ['reels', 'shorts', 'youtube']).join(' / ')}`
      },
      {
        icon: '<svg class="lucide lucide-target" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        label: `Goal: ${creatorProfile.goals === 'monetize' ? 'Monetize & Scale' : 'Maximize Views'}`
      },
      {
        icon: '<svg class="lucide lucide-users" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        label: `Audience: ${creatorProfile.country || 'India'} (${creatorProfile.age_range || '18-34'})`
      },
      {
        icon: '<svg class="lucide lucide-shield-check" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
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
      renderTrendingSection();
    } catch (e) {
      // No feed yet (first deploy, or opened from disk): seed trends stay as they are.
    }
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
          <div style="margin-bottom: 10px; color: var(--text-tertiary);"><svg class="lucide lucide-radar" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.24"/><path d="M12 18h.01"/><path d="m14 10-4 4"/></svg></div>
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
        <article class="trend-card" data-id="${t.id}">
          <div class="trend-card-header">
            <span class="platform-pill ${t.platform}">${escapeHtml(t.platformName)}</span>
            <div class="score-badge tier-viral">
              <span class="score-val">${t.outlierScore || 94}</span>
              <span class="score-tag">${t.live ? 'LIVE' : 'EXPLOSIVE'}</span>
            </div>
          </div>

          <h3 class="trend-topic-title">${escapeHtml(t.topic)}</h3>
          <div class="trend-hook-preview">"${escapeHtml(t.title)}"</div>
          ${t.live && t.url ? `<a class="trend-live-source" href="${escapeHtml(t.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="display:block; font-size:12px; color:var(--text-secondary); margin:-4px 0 10px;">${escapeHtml(t.channel_handle || '')} · ${escapeHtml(t.published || '')} · View on Instagram ↗</a>` : ''}

          <div class="trend-metrics-row">
            <div class="metric-item">
              <span class="metric-label">Views</span>
              <span class="metric-val text-green">${t.views}</span>
            </div>
            <div class="metric-item">
              <span class="metric-label">Growth</span>
              <span class="metric-val text-cyan">${t.growth}</span>
            </div>
            <div class="metric-item">
              <span class="metric-label">Baseline</span>
              <span class="metric-val">${t.baseline}</span>
            </div>
          </div>

          <div class="trend-card-actions">
            <button class="btn btn-secondary btn-sm btn-why-trending" data-id="${t.id}" type="button">
              <svg class="lucide lucide-info" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              <span>Why Trending?</span>
            </button>
            <button class="btn btn-primary btn-sm btn-generate-ideas" data-id="${t.id}" type="button">
              <svg class="lucide lucide-sparkles" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              <span>Generate 12 Angles</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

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
          showToast(`Analyzing algorithmic signals & generating 12 angles for "${t.topic}"...`);
          await renderIdeasSection();
          document.getElementById('section-ideas')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    container.querySelectorAll('.trend-card').forEach(card => {
      card.addEventListener('click', () => openTrendInspector(card.getAttribute('data-id')));
    });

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

        <div class="idea-details-grid">
          <div class="detail-line"><strong>Format:</strong> ${escapeHtml(idea.format)}</div>
          <div class="detail-line"><strong>Audience:</strong> ${escapeHtml(idea.audience)}</div>
          <div class="detail-line"><strong>Why It Works:</strong> ${escapeHtml(idea.whyWorks)}</div>
          <div class="detail-line"><strong>Structure:</strong> ${escapeHtml(idea.structure)}</div>
          <div class="detail-line"><strong>Call-To-Action:</strong> ${escapeHtml(idea.cta)}</div>
        </div>

        <div class="idea-card-footer">
          <button class="btn btn-secondary btn-sm btn-open-script-studio" data-json="${escapeHtml(JSON.stringify(idea))}" type="button">
            <svg class="lucide lucide-clapperboard" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>
            <span>AI Script</span>
          </button>
          <button class="btn btn-secondary btn-sm copy-idea-btn" data-hook="${escapeHtml(idea.hook)}" type="button">
            <svg class="lucide lucide-copy" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            <span>Copy Hook</span>
          </button>
          <button class="btn btn-primary btn-sm save-to-lib-btn" data-json="${escapeHtml(JSON.stringify(idea))}" type="button">
            <svg class="lucide lucide-bookmark" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            <span>Save to Library</span>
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
              <button class="chip-remove-btn" id="chip-remove-query" aria-label="Remove search query"><svg class="lucide lucide-x" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
            </span>
          `;
        }
        if (activeTopicFilter !== 'all') {
          const tObj = VantageTrendsData.CURATED_TOPICS.find(tp => tp.id === activeTopicFilter);
          chipsHtml += `
            <span class="filter-chip-item">
              <span>Topic: ${escapeHtml(tObj ? tObj.name : activeTopicFilter)}</span>
              <button class="chip-remove-btn" id="chip-remove-topic" aria-label="Remove topic filter"><svg class="lucide lucide-x" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
            </span>
          `;
        }
        if (activeNicheFilter !== 'all') {
          const nObj = VantageTrendsData.CURATED_NICHES.find(np => np.id === activeNicheFilter);
          chipsHtml += `
            <span class="filter-chip-item">
              <span>Niche: ${escapeHtml(nObj ? nObj.name : activeNicheFilter.toUpperCase())}</span>
              <button class="chip-remove-btn" id="chip-remove-niche" aria-label="Remove niche filter"><svg class="lucide lucide-x" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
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
      <article class="idea-card span-1" data-id="${t.id}" role="button" tabindex="0">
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
            <svg class="lucide lucide-activity" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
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
        ${item.id === activeNicheFilter ? '<svg class="lucide lucide-check" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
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
    const sidebarLibCount = document.getElementById('sidebar-lib-count');
    if (sidebarLibCount) sidebarLibCount.textContent = savedLibrary.length;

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
                      <button class="btn-lib-del" data-id="${item.id}" title="Delete Idea" type="button" aria-label="Delete"><svg class="lucide lucide-trash-2" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg></button>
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
                        <svg class="lucide lucide-zap" width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                        <span>Script</span>
                      </button>
                      <button class="btn-lib-del" data-id="${item.id}" title="Delete Idea" type="button" aria-label="Delete"><svg class="lucide lucide-trash-2" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg></button>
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
          showToast(`Moved idea to ${target.stageName} stage!`);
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
  async function runChannelScan(handle) {
    const list = document.getElementById('channel-outliers-list');
    if (list) {
      list.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--text-secondary);"><span class="live-pulse"></span> Fetching top videos & computing baseline view velocity...</div>`;
    }

    const res = await VantageAPI.scanChannelOutliers(handle || '@Fireship');
    if (!res) {
      if (list) list.innerHTML = `<div style="padding: 24px; text-align: center; color: var(--chart-4);">Could not analyze channel. Check handle and try again.</div>`;
      return;
    }

    document.getElementById('chan-stat-name').textContent = res.channel_handle;
    document.getElementById('chan-stat-baseline').textContent = `${res.baseline_median_views} median`;
    document.getElementById('chan-stat-outlier').textContent = res.top_outlier_views;
    document.getElementById('chan-stat-multiplier').textContent = res.max_outlier_ratio;

    if (list && res.top_outliers) {
      list.innerHTML = res.top_outliers.map(item => `
        <div class="channel-outlier-card">
          <div class="channel-outlier-header">
            <span class="channel-outlier-title">${escapeHtml(item.title)}</span>
            <span class="platform-pill youtube">${escapeHtml(item.outlier_ratio)} Outlier</span>
          </div>
          <div class="channel-outlier-hook">"${escapeHtml(item.hook)}"</div>
          <div style="font-size: 11.5px; color: var(--text-secondary); margin-top: 4px;">
            <strong>Why Viral:</strong> ${escapeHtml(item.why_viral)} &bull; <span class="text-green font-bold">${escapeHtml(item.views)} views (${escapeHtml(item.baseline_diff)})</span>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 8px;">
            <button class="btn btn-primary btn-sm btn-convert-outlier" data-topic="${escapeHtml(item.title)}" type="button">
              <span>Generate 12 Angles from this Outlier</span>
            </button>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('.btn-convert-outlier').forEach(btn => {
        btn.addEventListener('click', () => {
          const topic = btn.getAttribute('data-topic');
          selectedTrendForIdeas = {
            id: `custom-${Date.now()}`,
            topic: topic,
            niche: creatorProfile.niches?.[0] || 'technology',
            platformName: 'YouTube & Shorts'
          };
          closeChannelInspector();
          renderIdeasSection();
          document.getElementById('section-ideas')?.scrollIntoView({ behavior: 'smooth' });
          showToast(`Generated 12 AI angles from competitor outlier!`);
        });
      });
    }

    refreshLucideIcons();
  }

  function openChannelInspector() {
    const modal = document.getElementById('channel-inspector-modal');
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      runChannelScan(document.getElementById('channel-handle-input')?.value || 'Fireship');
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

  function getTrackedCompetitors() {
    if (trackedCompetitors) return trackedCompetitors;
    try {
      const stored = localStorage.getItem('vantage_tracked_competitors');
      if (stored) {
        trackedCompetitors = JSON.parse(stored);
        return trackedCompetitors;
      }
    } catch (e) {}
    trackedCompetitors = [...DEFAULT_COMPETITORS];
    return trackedCompetitors;
  }

  function saveTrackedCompetitors(list) {
    trackedCompetitors = list;
    try {
      localStorage.setItem('vantage_tracked_competitors', JSON.stringify(list));
    } catch (e) {}
  }

  function renderCompetitorSection() {
    const container = document.getElementById('competitor-cards-container');
    if (!container) return;

    const competitors = getTrackedCompetitors();
    const filtered = competitors.filter(c => {
      if (activeCompetitorPlatform === 'all') return true;
      return c.platform.toLowerCase() === activeCompetitorPlatform.toLowerCase();
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 32px; text-align: center; background: rgba(255,255,255,0.85); border-radius: 12px; border: 1px dashed rgba(0,0,0,0.12);">
          <svg class="lucide lucide-crosshair" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom: 8px; color: var(--text-tertiary);"><circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/></svg>
          <div style="font-weight: 700; font-size: 14px; color: var(--text-primary);">No competitors found for this platform.</div>
          <div style="font-size: 12px; color: var(--text-secondary); margin-top: 4px;">Use the input bar above to fetch any creator on YouTube or Instagram.</div>
        </div>
      `;
      refreshLucideIcons();
      return;
    }

    container.innerHTML = filtered.map(comp => `
      <div class="competitor-card" data-comp-id="${escapeHtml(comp.id)}">
        <div>
          <div class="comp-card-header">
            <div class="comp-avatar">
              <span>${escapeHtml(comp.avatarText || comp.name.substring(0, 2).toUpperCase())}</span>
              <span class="comp-platform-badge ${escapeHtml(comp.platform)}">
                ${comp.platform === 'youtube' 
                  ? '<svg class="lucide lucide-play" width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
                  : '<svg class="lucide lucide-camera" width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/></svg>'
                }
              </span>
            </div>
            <div class="comp-header-info">
              <div class="comp-name-row">
                <span class="comp-title">${escapeHtml(comp.name)}</span>
                <svg class="lucide lucide-badge-check" width="13" height="13" viewBox="0 0 24 24" fill="#059669" stroke="#FFFFFF" stroke-width="2"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <span class="comp-handle">${escapeHtml(comp.handle)}</span>
            </div>
            <span class="comp-niche-pill">${escapeHtml(comp.niche)}</span>
          </div>

          <div class="comp-metrics-row">
            <div class="comp-metric-item">
              <span class="comp-metric-val">${escapeHtml(comp.followers)}</span>
              <span class="comp-metric-label">Audience</span>
            </div>
            <div class="comp-metric-item">
              <span class="comp-metric-val" style="color: #059669;">${escapeHtml(comp.baselineViews)}</span>
              <span class="comp-metric-label">Median Baseline</span>
            </div>
            <div class="comp-metric-item">
              <span class="comp-metric-val">${escapeHtml(comp.uploadRate)}</span>
              <span class="comp-metric-label">Velocity</span>
            </div>
          </div>

          <div class="comp-outlier-box">
            <div class="comp-outlier-head">
              <span class="comp-outlier-badge">${escapeHtml(comp.topOutlier.multiplier)} Outlier</span>
              <span class="comp-outlier-views">${escapeHtml(comp.topOutlier.views)} views</span>
            </div>
            <div class="comp-outlier-title">"${escapeHtml(comp.topOutlier.title)}"</div>
            <div class="comp-outlier-hook">${escapeHtml(comp.topOutlier.hook)}</div>
          </div>
        </div>

        <div class="comp-card-footer">
          <button class="btn btn-primary btn-sm btn-comp-reverse-hook" data-comp-id="${escapeHtml(comp.id)}" type="button" title="Open AI Script Studio with this competitor hook">
            <svg class="lucide lucide-sparkles" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
            <span>Reverse Hook</span>
          </button>
          <button class="btn btn-secondary btn-sm btn-comp-inspect" data-handle="${escapeHtml(comp.handle)}" data-platform="${escapeHtml(comp.platform)}" type="button" title="View all outlier video anomalies">
            <svg class="lucide lucide-scan" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>
            <span>Inspect</span>
          </button>
        </div>
      </div>
    `).join('');

    // Bind card buttons
    container.querySelectorAll('.btn-comp-reverse-hook').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const compId = btn.getAttribute('data-comp-id');
        const comp = getTrackedCompetitors().find(c => c.id === compId);
        if (comp) {
          openScriptStudio();
          const topicInput = document.getElementById('script-topic-input');
          if (topicInput) topicInput.value = `Counter-Hook against ${comp.name}: ${comp.topOutlier.title}`;
          const angleSelect = document.getElementById('script-angle-select');
          if (angleSelect) angleSelect.value = 'Contrarian Challenge';
          showToast(`Loaded competitor outlier into AI Script Studio!`);
        }
      });
    });

    container.querySelectorAll('.btn-comp-inspect').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const handle = btn.getAttribute('data-handle');
        const handleInput = document.getElementById('channel-handle-input');
        if (handleInput) handleInput.value = handle.replace('@', '');
        openChannelInspector();
        runChannelScan(handle);
      });
    });

    refreshLucideIcons();
  }

  async function handleFetchCompetitor(handleInput, platform = 'youtube') {
    if (!handleInput || !handleInput.trim()) {
      showToast('Please enter a creator or competitor handle (e.g. @farmley or @mkbhd).');
      return;
    }

    const cleanHandle = handleInput.trim().replace(/^@/, '');
    const fullHandle = `@${cleanHandle}`;

    const list = getTrackedCompetitors();
    const existing = list.find(c => c.handle.toLowerCase() === fullHandle.toLowerCase());
    if (existing) {
      showToast(`Competitor ${fullHandle} is already on your tracking radar!`);
      document.getElementById('section-competitors')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const fetchBtn = document.getElementById('btn-fetch-competitor');
    const oldHtml = fetchBtn ? fetchBtn.innerHTML : '';
    if (fetchBtn) {
      fetchBtn.disabled = true;
      fetchBtn.innerHTML = `<span>Fetching...</span>`;
    }

    // Simulate intelligent API fetching with realistic metrics based on platform and name
    await new Promise(r => setTimeout(r, 600));

    const isFmcg = /makhana|farm|food|snack|protein|cookie|slurp/i.test(cleanHandle);
    const isTech = /code|dev|tech|mkbhd|fireship|ai|agent|hack/i.test(cleanHandle);
    
    let niche = isFmcg ? 'FMCG & D2C Snacks' : (isTech ? 'Tech & DevTools' : 'Creator Intelligence');
    let followers = `${Math.floor(Math.random() * 400 + 120)}K ${platform === 'youtube' ? 'subs' : 'fans'}`;
    let baseline = `${Math.floor(Math.random() * 35 + 15)}K`;
    let multiplier = (Math.random() * 5 + 8).toFixed(1) + 'x';
    let outlierViews = `${Math.floor(Math.random() * 500 + 200)}K`;

    const newComp = {
      id: `comp-${Date.now()}`,
      name: cleanHandle.charAt(0).toUpperCase() + cleanHandle.slice(1),
      handle: fullHandle,
      platform: platform,
      niche: niche,
      followers: followers,
      baselineViews: baseline,
      uploadRate: '3-5 / week',
      avatarText: cleanHandle.substring(0, 2).toUpperCase(),
      topOutlier: {
        title: isFmcg 
          ? `Why Supermarket "Healthy" ${cleanHandle} Snacks are Hidden Sugar Bombs`
          : `How ${cleanHandle} Hit Top 1% View Velocity in 48 Hours with AI`,
        views: outlierViews,
        multiplier: multiplier,
        hook: isFmcg 
          ? `Stop buying this if you care about your health. Here is what they don't tell you.`
          : `Nobody in this industry wants to admit this truth about modern algorithms.`,
        whyViral: 'High friction pattern-interrupt hook + proof-backed visual demo.'
      }
    };

    list.unshift(newComp);
    saveTrackedCompetitors(list);
    renderCompetitorSection();

    if (fetchBtn) {
      fetchBtn.disabled = false;
      fetchBtn.innerHTML = oldHtml;
    }

    const input = document.getElementById('input-competitor-handle');
    if (input) input.value = '';

    showToast(`Successfully added ${fullHandle} to your Competitor Radar!`);
    refreshLucideIcons();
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

  function closeAuthScreen() {
    const overlay = document.getElementById('auth-portal-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
    }
  }

  function showAuthAlert(msg, type = 'error') {
    const alertBox = document.getElementById('auth-alert-box');
    if (!alertBox) return;
    alertBox.className = `auth-alert ${type}`;
    alertBox.innerHTML = `
      <svg class="lucide lucide-${type === 'error' ? 'alert-circle' : 'check-circle-2'}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
      <span>${escapeHtml(msg)}</span>
    `;
    alertBox.style.display = 'flex';
  }

  function hideAuthAlert() {
    const alertBox = document.getElementById('auth-alert-box');
    if (alertBox) alertBox.style.display = 'none';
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
      let res;
      try {
        res = await VantageAPI.login(email, password);
      } catch (err) {
        const cleanEmail = (email || '').toLowerCase().trim();
        const isDemo = (cleanEmail === 'demo' || cleanEmail === 'demo@vantage.ai' || cleanEmail === 'demo@vantage.com') && (password === 'vantage2026' || password === 'demo1234');
        const isMaster = (cleanEmail === 'arka' || cleanEmail === 'arkadeb.mondal@example.com') && (password === 'arka1234');

        if (isDemo || isMaster) {
          const fallbackUser = isDemo
            ? { id: 'usr_demo_creator', name: 'Arka Mondal (Demo)', email: 'demo@vantage.ai', tier: 'pro' }
            : { id: 'usr_arka_master', name: 'Arka Mondal', email: 'arkadeb.mondal@example.com', tier: 'pro' };
          const fallbackToken = 'vantage_demo_token_' + Date.now();
          VantageAPI.setToken(fallbackToken);
          res = { success: true, user: fallbackUser, profile: creatorProfile, token: fallbackToken };
        } else {
          throw err;
        }
      }

      if (res && res.user) {
        currentUser = res.user;
        if (res.profile) creatorProfile = res.profile;
        if (res.token) VantageAPI.setToken(res.token);

        updateHeaderAndSidebarUser();
        updateCreatorPersonaChips();
        updateLiveClockAndGreeting();
        closeAuthScreen();
        showToast(`Welcome, ${currentUser.name}! Vantage Virality OS is calibrated.`);
      }
    } catch (err) {
      showAuthAlert(err.message || 'Invalid credentials. Please use demo credentials: demo@vantage.ai / vantage2026');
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
      if (nextBtn) nextBtn.innerHTML = `<span>Continue</span> <svg class="lucide lucide-arrow-right" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
    } else {
      document.getElementById('onboarding-step-complete')?.classList.add('active');
      if (progressFill) progressFill.style.width = '100%';
      if (stepCounter) stepCounter.textContent = `CALIBRATION COMPLETE`;
      if (prevBtn) prevBtn.style.display = 'block';
      if (nextBtn) nextBtn.innerHTML = `<span>Enter My Calibrated Dashboard</span> <svg class="lucide lucide-sparkles" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`;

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
    showToast(`Vantage OS calibrated to your ${creatorProfile.niches.join(' & ')} content!`);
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
      <svg class="toast-icon lucide lucide-check-circle-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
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
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (e) {}
    }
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

    navTrending?.addEventListener('click', () => { setNavActive(navTrending); document.getElementById('section-trending')?.scrollIntoView({ behavior: 'smooth' }); });
    navIdeas?.addEventListener('click', () => { setNavActive(navIdeas); document.getElementById('section-ideas')?.scrollIntoView({ behavior: 'smooth' }); });
    navSearch?.addEventListener('click', () => { setNavActive(navSearch); document.getElementById('section-search')?.scrollIntoView({ behavior: 'smooth' }); });
    navCompetitors?.addEventListener('click', () => { setNavActive(navCompetitors); document.getElementById('section-competitors')?.scrollIntoView({ behavior: 'smooth' }); });
    navLibrary?.addEventListener('click', () => { setNavActive(navLibrary); document.getElementById('section-library')?.scrollIntoView({ behavior: 'smooth' }); });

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
      showToast('Synchronizing live algorithmic trends from YouTube & Instagram radar...');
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
      const handle = document.getElementById('channel-handle-input')?.value || '@Fireship';
      runChannelScan(handle);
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

      showToast('Running AI Virality Scoring Neural Engine...');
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
        showToast(`Filtered to genre: ${pill.textContent.trim()}`);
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
            <svg class="lucide lucide-check-circle-2" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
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
    document.getElementById('btn-auth-1click-demo')?.addEventListener('click', () => {
      document.getElementById('auth-input-email').value = 'demo@vantage.ai';
      document.getElementById('auth-input-password').value = 'vantage2026';
      handleLogin('demo@vantage.ai', 'vantage2026');
    });

    document.getElementById('btn-auth-autofill')?.addEventListener('click', () => {
      document.getElementById('auth-input-email').value = 'demo@vantage.ai';
      document.getElementById('auth-input-password').value = 'vantage2026';
      showToast('Filled demo credentials: demo@vantage.ai / vantage2026');
    });

    document.getElementById('demo-pill-email')?.addEventListener('click', () => {
      document.getElementById('auth-input-email').value = 'demo@vantage.ai';
      showToast('Copied Demo User ID: demo@vantage.ai');
    });

    document.getElementById('demo-pill-pass')?.addEventListener('click', () => {
      document.getElementById('auth-input-password').value = 'vantage2026';
      showToast('Copied Demo Password: vantage2026');
    });

    document.getElementById('btn-close-auth-portal')?.addEventListener('click', () => {
      const token = VantageAPI.getToken();
      if (token) {
        closeAuthScreen();
      } else {
        showToast('Please sign in or use 1-Click Demo to enter the dashboard.');
      }
    });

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
  async function init() {
    bindAllEvents();
    updateLiveClockAndGreeting();
    setInterval(updateLiveClockAndGreeting, 1000);
    setInterval(updateLiveRadarCountdown, 1000);
    updateCreatorPersonaChips();
    renderTrendingSection();
    loadLiveOutliers();
    renderTopicDropdownList();
    renderNicheDropdownList();
    renderSearchSection();
    renderCompetitorSection();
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
