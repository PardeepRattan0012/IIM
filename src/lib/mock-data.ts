export interface RevenueYear {
  year: string;
  revenue: number; // in Billions or Crores
  netIncome: number;
}

export interface RiskItem {
  risk: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  mitigation: string;
}

export interface CompanyResearchResult {
  companyName: string;
  ticker: string;
  sector: string;
  summary: string;
  recommendation: 'INVEST' | 'PASS';
  confidenceScore: number;
  financialMetrics: {
    marketCap: string;
    peRatio: string;
    revenueGrowthYoY: string;
    grossMargin: string;
    netMargin: string;
    debtToEquity: string;
    revenueHistory: RevenueYear[];
  };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  sentiment: {
    score: number; // -100 to 100
    bullishPercent: number;
    bearishPercent: number;
    neutralPercent: number;
    recentNewsSentiment: string;
  };
  investmentThesis: {
    coreArguments: string[];
    keyRisks: RiskItem[];
    valuationCommentary: string;
    finalVerdictDetails: string;
  };
  steps: string[];
}

const PRESET_COMPANIES: Record<string, CompanyResearchResult> = {
  nvidia: {
    companyName: 'NVIDIA Corporation',
    ticker: 'NVDA',
    sector: 'Semiconductors & AI Hardware',
    summary: 'NVIDIA is the undisputed leader in accelerated computing and AI hardware, design of graphics processing units (GPUs), and APIs for data science and high-performance computing.',
    recommendation: 'INVEST',
    confidenceScore: 88,
    financialMetrics: {
      marketCap: '$3.22 Trillion',
      peRatio: '68.5',
      revenueGrowthYoY: '+262%',
      grossMargin: '78.4%',
      netMargin: '53.1%',
      debtToEquity: '0.12',
      revenueHistory: [
        { year: '2022', revenue: 26.9, netIncome: 9.7 },
        { year: '2023', revenue: 27.0, netIncome: 4.4 },
        { year: '2024', revenue: 60.9, netIncome: 29.8 },
        { year: '2025 (Est.)', revenue: 120.8, netIncome: 64.2 },
      ]
    },
    swot: {
      strengths: [
        'Monopolistic 90%+ share in AI data center GPUs.',
        'CUDA software ecosystem acts as a massive developer lock-in moat.',
        'Industry-leading gross margins approaching 80%.',
        'Strong capital allocation with virtually zero net debt.'
      ],
      weaknesses: [
        'High client concentration (top 4 cloud providers constitute ~40% of revenue).',
        'Vulnerability to global supply chain disruptions (highly reliant on TSMC).',
        'Short-term cyclicality risk in chip demand.'
      ],
      opportunities: [
        'Expansion into AI enterprise software and proprietary cloud services (DGX Cloud).',
        'Autonomous vehicles, robotics, and industrial digital twins (Omniverse).',
        'Sovereign AI initiatives where countries build national computing clusters.'
      ],
      threats: [
        'Increasing in-house chip design by major hyperscalers (Google TPU, AWS Trainium).',
        'US-China export controls limiting sales to the massive Chinese market.',
        'Aggressive competitive pushes from AMD (MI300 series) and Intel.'
      ]
    },
    sentiment: {
      score: 82,
      bullishPercent: 78,
      bearishPercent: 10,
      neutralPercent: 12,
      recentNewsSentiment: 'Highly Bullish. Wall Street analysts continue to revise target prices upwards following blow-out earnings reports and strong visibility of Blackwell architecture orders.'
    },
    investmentThesis: {
      coreArguments: [
        'NVIDIA is the primary arms merchant of the AI gold rush, capturing the highest value share.',
        'The CUDA software stack creates a high switching cost, making it extremely difficult for developers to migrate to alternative hardware.',
        'Operating leverage is exceptionally strong, leading to hyper-scale margins.'
      ],
      keyRisks: [
        {
          risk: 'Blackwell production delays or engineering flaws.',
          severity: 'HIGH',
          mitigation: 'NVIDIA has historically resolved packaging issues quickly and has strong co-engineering support from TSMC.'
        },
        {
          risk: 'Hyperscaler capex digestion period (demand pause).',
          severity: 'MEDIUM',
          mitigation: 'Expanding client base to tier-2 clouds, enterprise, and national governments cushions the reliance on major hyperscalers.'
        },
        {
          risk: 'Taiwan geopolitical escalations.',
          severity: 'HIGH',
          mitigation: 'Exploring multi-fab sourcing strategies (e.g., TSMC Arizona, Intel foundry outsourcing) in the long term.'
        }
      ],
      valuationCommentary: 'Trading at a high forward P/E, but when adjusted for the triple-digit earnings growth rate (PEG ratio ~ 1.1), the valuation is reasonable relative to its growth runway.',
      finalVerdictDetails: 'NVIDIA represents a high-conviction buy. While market hype is high, its actual financial performance backs up the valuation. We recommend an INVEST decision with a 12-month horizon.'
    },
    steps: [
      'Initialized research agent for company: NVIDIA Corporation (Ticker: NVDA)',
      'Fetching web search results for "NVIDIA Q1 2026 earnings report and guidance"...',
      'Extracted market cap: $3.22T, gross margins: 78.4%, and EPS growth: +262%.',
      'Searching web for "AMD MI300 vs Blackwell benchmarks and market feedback"...',
      'Searching for news sentiment and geopolitical risks regarding Taiwan TSMC supply chain...',
      'Synthesized SWOT quadrant data based on developer surveys and market reports.',
      'Analyzing competitor capex budgets (Microsoft, Meta, Google, AWS)...',
      'Drafting final Investment Committee thesis and calculating risk metrics.',
      'Decision formulated: INVEST (Confidence Score: 88%)'
    ]
  },
  zomato: {
    companyName: 'Zomato Limited',
    ticker: 'ZOMATO',
    sector: 'Consumer Technology & Food Delivery',
    summary: 'Zomato is India’s leading food delivery and quick-commerce platform (Blinkit), providing restaurant discovery, food ordering, and grocery delivery services.',
    recommendation: 'INVEST',
    confidenceScore: 78,
    financialMetrics: {
      marketCap: '₹1.98 Lakh Crores',
      peRatio: '115.2',
      revenueGrowthYoY: '+73%',
      grossMargin: '31.2%',
      netMargin: '5.4%',
      debtToEquity: '0.00',
      revenueHistory: [
        { year: '2022', revenue: 4192, netIncome: -1222 },
        { year: '2023', revenue: 7079, netIncome: -971 },
        { year: '2024', revenue: 12114, netIncome: 351 },
        { year: '2025 (Est.)', revenue: 19800, netIncome: 1250 },
      ]
    },
    swot: {
      strengths: [
        'Duopoly market structure in Indian food delivery (with Swiggy).',
        'Hyper-growth in quick commerce (Blinkit) outperforming competitors (Zepto, Instamart).',
        'Strong cash reserves (over ₹11,000 crores) with zero debt.',
        'High customer brand loyalty and ecosystem lock-in via Zomato Gold.'
      ],
      weaknesses: [
        'Low take rates and wafer-thin net margins in core food delivery.',
        'High attrition rate and rising gig-worker wages / fuel costs.',
        'High dependence on top metro cities for order density.'
      ],
      opportunities: [
        'Cross-selling dining-out tickets, events, and business-to-business supplies (Hyperpure).',
        'Private label expansion and monetization via advertising on Blinkit and main app.',
        'Expansion into tier 2 and tier 3 cities with specialized local cuisine networks.'
      ],
      threats: [
        'Intense price wars and aggressive customer acquisition spending by Swiggy post-IPO and Zepto.',
        'Direct delivery initiatives by restaurants and ONDC (Open Network for Digital Commerce).',
        'Potential regulations on gig economy worker benefits increasing operating costs.'
      ]
    },
    sentiment: {
      score: 72,
      bullishPercent: 68,
      bearishPercent: 12,
      neutralPercent: 20,
      recentNewsSentiment: 'Bullish. The street is heavily reacting to Blinkit’s path to profitability and dominant position in the quick commerce race. Market share gains against Swiggy are driving target upgrades.'
    },
    investmentThesis: {
      coreArguments: [
        'Blinkit is transforming the retail landscape in India, creating a multi-billion dollar quick commerce industry.',
        'Achieved structural profitability (positive PAT) in FY24, proving the business model is scalable.',
        'High operating leverage as order value density increases in existing dark stores.'
      ],
      keyRisks: [
        {
          risk: 'Intense competition in quick-commerce.',
          severity: 'HIGH',
          mitigation: 'Blinkit has first-mover scale advantage, superior supply chain integration, and higher average order value (AOV).'
        },
        {
          risk: 'Regulatory changes in gig-worker welfare.',
          severity: 'MEDIUM',
          mitigation: 'Zomato is proactively rolling out insurance and safety benefits, easing transition friction.'
        },
        {
          risk: 'Hyperpure B2B margins compression.',
          severity: 'LOW',
          mitigation: 'Hyperpure acts as a lock-in mechanism for restaurant partners, driving core delivery volumes.'
        }
      ],
      valuationCommentary: 'Trading at premium multiples (P/E > 100x), but justified by 60%+ top-line CAGR and rapid margin expansion in Blinkit.',
      finalVerdictDetails: 'Zomato is India’s premium consumer tech growth play. Its operational execution has been top-tier. We recommend INVEST for long-term growth portfolios.'
    },
    steps: [
      'Initialized research agent for company: Zomato Limited (Ticker: ZOMATO)',
      'Scraping Indian stock exchanges (BSE/NSE) for Zomato metrics...',
      'Analyzing Blinkit revenue growth vs Zepto and Swiggy Instamart...',
      'Searching for ONDC adoption rates and direct delivery threats...',
      'Reviewing recent Q4 event filings and Hyperpure growth numbers...',
      'Running SWOT analysis on India quick commerce dynamics...',
      'Calculating blended unit economics (contribution margin per order)...',
      'Synthesizing investment committee report.',
      'Decision formulated: INVEST (Confidence Score: 78%)'
    ]
  },
  tesla: {
    companyName: 'Tesla, Inc.',
    ticker: 'TSLA',
    sector: 'Automotive & Clean Energy',
    summary: 'Tesla designs, develops, manufactures, sells, and leases fully electric vehicles, energy generation and storage systems, and offers services related to its products.',
    recommendation: 'PASS',
    confidenceScore: 55,
    financialMetrics: {
      marketCap: '$580 Billion',
      peRatio: '55.4',
      revenueGrowthYoY: '-3%',
      grossMargin: '17.4%',
      netMargin: '9.2%',
      debtToEquity: '0.08',
      revenueHistory: [
        { year: '2022', revenue: 81.4, netIncome: 12.6 },
        { year: '2023', revenue: 96.7, netIncome: 15.0 },
        { year: '2024', revenue: 94.8, netIncome: 8.7 },
        { year: '2025 (Est.)', revenue: 98.2, netIncome: 9.1 },
      ]
    },
    swot: {
      strengths: [
        'Global brand synonymity with Electric Vehicles (EVs).',
        'Industry-leading battery manufacturing, cost efficiency, and Supercharger network.',
        'High-margin energy storage division (Megapack) growing at triple digits.',
        'Vast data advantage for autonomous driving neural network training (FSD).'
      ],
      weaknesses: [
        'Aging vehicle lineup (Model 3 and Y represent ~90% of sales).',
        'Declining automotive gross margins due to frequent global price cuts.',
        'Erratic leadership style and key executive departures.'
      ],
      opportunities: [
        'Full Self-Driving (FSD) licensing and Robotaxi network launch.',
        'Next-generation cheap EV platform ($25k car) to capture mass markets.',
        'Tesla Optimus humanoid robot development for industrial automation.'
      ],
      threats: [
        'Severe price war in China with highly competitive local players like BYD, Xiaomi, and Geely.',
        'Slowing global EV adoption rate and resurgence of hybrids (Toyota).',
        'Regulatory probes into Autopilot/FSD safety claims.'
      ]
    },
    sentiment: {
      score: -10,
      bullishPercent: 38,
      bearishPercent: 42,
      neutralPercent: 20,
      recentNewsSentiment: 'Mixed to Bearish. Focus is shifting from core car sales to AI and robotics. However, negative automotive sales growth and margin erosion are putting heavy pressure on short-term stock performance.'
    },
    investmentThesis: {
      coreArguments: [
        'Tesla is transitioning from an automobile manufacturer to an AI and robotics company, which carries high valuation uncertainty.',
        'Automotive margins have compressed from 28% to 17%, converging closer to legacy automakers than high-margin tech companies.',
        'FSD software revenue has not scaled fast enough to offset the decline in hardware margins.'
      ],
      keyRisks: [
        {
          risk: 'Delay in next-gen low-cost vehicle platform.',
          severity: 'HIGH',
          mitigation: 'Tesla plans to adapt existing assembly lines to launch cheaper models earlier than expected, though with less cost reduction.'
        },
        {
          risk: 'Regulatory hurdles for fully driverless FSD.',
          severity: 'HIGH',
          mitigation: 'Attempting to collect data milestones to prove FSD is safer than human drivers to regulatory bodies.'
        },
        {
          risk: 'Over-reliance on Elon Musk as CEO.',
          severity: 'MEDIUM',
          mitigation: 'Board compensation restructuring aims to lock in his attention, though his external ventures remain a distraction.'
        }
      ],
      valuationCommentary: 'Trading at 55x earnings with negative earnings growth. A PEG ratio of over 3 indicates the stock is highly overvalued based on current cash flows.',
      finalVerdictDetails: 'Tesla is currently a PASS. The valuation is priced as a high-margin AI software company, but 85% of revenue still comes from a highly competitive, cyclical, and low-margin automobile manufacturing business. We recommend waiting for stabilizing automotive margins or clear FSD regulatory approvals before investing.'
    },
    steps: [
      'Initialized research agent for company: Tesla, Inc. (Ticker: TSLA)',
      'Fetching global EV delivery numbers for the current quarter...',
      'Analyzing automotive gross margins compression trend...',
      'Searching for BYD sales volume comparison in European and Chinese markets...',
      'Reviewing Megapack energy division growth stats (+125% YoY)...',
      'Assessing FSD version 12 adoption rate and regulatory filings in California...',
      'Running SWOT analysis on EV vs Hybrid global consumer preferences...',
      'Compiling final Investment Committee scorecard.',
      'Decision formulated: PASS (Confidence Score: 55%)'
    ]
  }
};

export function getMockResearch(companyName: string): Promise<CompanyResearchResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const normalized = companyName.toLowerCase().trim();
      
      // Look for a partial or exact match in our preset database
      const matchedKey = Object.keys(PRESET_COMPANIES).find(
        key => normalized.includes(key) || key.includes(normalized)
      );

      if (matchedKey) {
        resolve(PRESET_COMPANIES[matchedKey]);
        return;
      }

      // Generate dynamic high-fidelity mock data if no preset exists
      const hash = companyName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const isInvest = hash % 2 === 0;
      const confidenceScore = 55 + (hash % 35); // 55 to 90
      const ticker = (companyName.replace(/[^a-zA-Z]/g, '').substring(0, 4).toUpperCase()) || 'TICK';
      
      const sectors = ['Technology & Software', 'Consumer Discretionary', 'Renewable Energy & Utilities', 'Healthcare & Biotech', 'Financial Services', 'Industrial Manufacturing'];
      const sector = sectors[hash % sectors.length];
      
      const marketCaps = ['$84.2 Billion', '₹1.15 Lakh Crores', '$240.5 Billion', '$12.4 Billion', '₹45,000 Crores'];
      const marketCap = marketCaps[hash % marketCaps.length];
      
      const pe = (15 + (hash % 85)).toFixed(1);
      const growth = `+${10 + (hash % 45)}%`;
      
      const years = ['2023', '2024', '2025', '2026 (Est.)'];
      let baseRevenue = 10 + (hash % 90);
      let baseProfit = baseRevenue * (0.05 + (hash % 20)/100);
      const revenueHistory: RevenueYear[] = years.map((year, i) => {
        const factor = 1 + (i * (0.1 + (hash % 15)/100));
        return {
          year,
          revenue: Math.round(baseRevenue * factor * 10) / 10,
          netIncome: Math.round(baseProfit * factor * (isInvest ? 1.1 : 0.9) * 10) / 10
        };
      });

      const recommendation = isInvest ? 'INVEST' : 'PASS';

      const strengths = [
        `Highly specialized intellectual property and strong competitive advantage in ${sector}.`,
        `Experienced founder-led management team with a solid track record of execution.`,
        'Improving cash flow generation profiles and strong balance sheet metrics.',
        `First-mover advantage in high-growth niches within the ${sector} industry.`
      ];

      const weaknesses = [
        'Higher operational expenditure resulting from aggressive customer acquisition and marketing.',
        'High client concentration or reliance on narrow product portfolios.',
        'Exposure to international currency fluctuations and trade tariffs.'
      ];

      const opportunities = [
        'Untapped markets in APAC and Latin American regions.',
        'Leveraging AI/ML to optimize internal operational efficiencies and lower service delivery costs.',
        'Strategic mergers and acquisitions (M&A) to quickly build out missing capabilities.'
      ];

      const threats = [
        'Evolving local and international data security and anti-trust regulations.',
        'Entry of larger, well-capitalized tech giants offering bundled alternatives at discount rates.',
        'Rising capital costs and macroeconomic inflationary pressures.'
      ];

      const bullishPercent = isInvest ? 65 + (hash % 20) : 30 + (hash % 15);
      const bearishPercent = isInvest ? 10 + (hash % 10) : 45 + (hash % 20);
      const neutralPercent = 100 - bullishPercent - bearishPercent;
      const sentimentScore = bullishPercent - bearishPercent;

      const dynamicResult: CompanyResearchResult = {
        companyName,
        ticker,
        sector,
        summary: `${companyName} is a prominent player in the ${sector} sector, known for its innovative approaches to solving complex market problems and scaling infrastructure.`,
        recommendation,
        confidenceScore,
        financialMetrics: {
          marketCap,
          peRatio: pe,
          revenueGrowthYoY: growth,
          grossMargin: `${40 + (hash % 40)}%`,
          netMargin: `${5 + (hash % 15)}%`,
          debtToEquity: ( (hash % 100) / 150).toFixed(2),
          revenueHistory
        },
        swot: {
          strengths: strengths.slice(0, 3 + (hash % 2)),
          weaknesses: weaknesses.slice(0, 2 + (hash % 2)),
          opportunities: opportunities.slice(0, 2 + (hash % 2)),
          threats: threats.slice(0, 2 + (hash % 2))
        },
        sentiment: {
          score: sentimentScore,
          bullishPercent,
          bearishPercent,
          neutralPercent,
          recentNewsSentiment: isInvest 
            ? `Bullish. Sentiment surrounding ${companyName} is positive, driven by accelerating revenue growth, strong market demand, and favorable product reviews.` 
            : `Neutral to Bearish. The market is concerned about ${companyName}'s rising operating costs and margins compression, despite maintaining a decent top-line performance.`
        },
        investmentThesis: {
          coreArguments: isInvest ? [
            `Strong revenue tailwinds in ${sector} position the company for double-digit CAGR over the next 3-5 years.`,
            'High operational leverage will enable net income to grow at 2x the rate of revenue growth.',
            'The company has created a durable moat that protects its market share from legacy incumbents.'
          ] : [
            'Operational costs are escalating faster than revenue growth, indicating lack of pricing power.',
            'Geopolitical and macroeconomic factors pose severe downside risks to the supply chain.',
            'Valuation multiples are overly rich compared to the growth rate and cash flow potential.'
          ],
          keyRisks: [
            {
              risk: 'Slowing economic cycles affecting customer budgets.',
              severity: 'MEDIUM',
              mitigation: 'Expanding customer acquisition to diversified recession-proof sectors.'
            },
            {
              risk: 'High dependency on technical talent acquisition.',
              severity: 'LOW',
              mitigation: 'Establishing global talent hubs and offering attractive long-term stock-based incentives.'
            },
            {
              risk: 'Aggressive pricing moves by larger incumbents.',
              severity: isInvest ? 'MEDIUM' : 'HIGH',
              mitigation: 'Relying on product quality, custom integration support, and ecosystem lock-in.'
            }
          ],
          valuationCommentary: isInvest 
            ? `Trading at a reasonable PEG ratio of ${(1.0 + (hash % 5)/10).toFixed(2)}x, making it an attractive valuation entry point.` 
            : `Currently trading at a steep valuation (P/E of ${pe}x) that leaves no margin of safety for investors.`,
          finalVerdictDetails: isInvest 
            ? `We recommend an INVEST decision on ${companyName}. The fundamental metrics are robust, market sentiment is highly supportive, and the company has shown a clean path to scaling margins.` 
            : `We recommend a PASS decision on ${companyName}. Investors should wait for a better price entry point or wait until management demonstrates control over rising operating expenses.`
        },
        steps: [
          `Initialized research agent for company: ${companyName} (Ticker: ${ticker})`,
          `Querying web search indices for '${companyName} latest financials and earnings news'...`,
          `Extracting financial statistics: Market Cap ${marketCap}, P/E Ratio ${pe}, Growth ${growth}`,
          `Analyzing sentiment on social media, finance blogs, and press releases for ${companyName}...`,
          `Synthesizing SWOT quadrants based on product feedback and market structure...`,
          `Evaluating VC checklist, risk factors, and valuation multiples...`,
          `Drafting investment thesis and scoring decision model...`,
          `Decision formulated: ${recommendation} (Confidence Score: ${confidenceScore}%)`
        ]
      };
      
      resolve(dynamicResult);
    }, 1500); // 1.5 second artificial delay to simulate "thinking"
  });
}
