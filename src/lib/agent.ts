import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { ChatOpenAI } from '@langchain/openai';
import { z } from 'zod';
import { CompanyResearchResult, getMockResearch } from './mock-data';

// Define the response schema using Zod
const researchSchema = z.object({
  companyName: z.string().describe('Full name of the company'),
  ticker: z.string().describe('Stock ticker/symbol'),
  sector: z.string().describe('Industry sector of the company'),
  summary: z.string().describe('1-2 sentence high-level summary of the company business model'),
  recommendation: z.enum(['INVEST', 'PASS']).describe('Final investment recommendation: INVEST or PASS'),
  confidenceScore: z.number().min(0).max(100).describe('Confidence score from 0 to 100 on this decision'),
  financialMetrics: z.object({
    marketCap: z.string().describe('Market Cap, e.g. "$3.2T" or "₹1.5 Lakh Cr"'),
    peRatio: z.string().describe('Price to Earnings Ratio, e.g. "25.4" or "N/A"'),
    revenueGrowthYoY: z.string().describe('Year over Year revenue growth, e.g. "+15%"'),
    grossMargin: z.string().describe('Gross profit margin, e.g. "45%"'),
    netMargin: z.string().describe('Net profit margin, e.g. "12%"'),
    debtToEquity: z.string().describe('Debt-to-equity ratio, e.g. "0.45"'),
    revenueHistory: z.array(z.object({
      year: z.string().describe('Fiscal year, e.g. "2023"'),
      revenue: z.number().describe('Revenue in billions (USD) or crores (INR)'),
      netIncome: z.number().describe('Net Income in billions (USD) or crores (INR)'),
    })).describe('List of past 3-4 years of revenue and net income')
  }),
  swot: z.object({
    strengths: z.array(z.string()).min(2).max(5).describe('Key strengths and moats'),
    weaknesses: z.array(z.string()).min(2).max(5).describe('Key internal weaknesses or limitations'),
    opportunities: z.array(z.string()).min(2).max(5).describe('Market growth opportunities'),
    threats: z.array(z.string()).min(2).max(5).describe('Competitive or macroeconomic threats')
  }),
  sentiment: z.object({
    score: z.number().min(-100).max(100).describe('Overall sentiment score from -100 (highly bearish) to 100 (highly bullish)'),
    bullishPercent: z.number().min(0).max(100).describe('Percentage of bullish outlooks'),
    bearishPercent: z.number().min(0).max(100).describe('Percentage of bearish outlooks'),
    neutralPercent: z.number().min(0).max(100).describe('Percentage of neutral outlooks'),
    recentNewsSentiment: z.string().describe('Summary of recent news stories and market perception')
  }),
  investmentThesis: z.object({
    coreArguments: z.array(z.string()).min(2).max(4).describe('Key arguments supporting the INVEST/PASS decision'),
    keyRisks: z.array(z.object({
      risk: z.string().describe('Description of the risk'),
      severity: z.enum(['HIGH', 'MEDIUM', 'LOW']).describe('Severity of the risk'),
      mitigation: z.string().describe('How the company mitigates this risk or how an investor cushions it')
    })).min(2).max(4).describe('Key risks identified and their severity/mitigations'),
    valuationCommentary: z.string().describe('Commentary on company valuation relative to growth (e.g. PEG, PE)'),
    finalVerdictDetails: z.string().describe('Detailed explanation of why the final recommendation was made')
  })
});

// Helper function to call Tavily Search API
async function performSearch(query: string, apiKey?: string): Promise<string> {
  if (!apiKey) {
    console.log('No Tavily key found. Using mock search fallback.');
    return `Search result for "${query}": Mock information indicating general trends, market cap growth, and industry status. Please configure TAVILY_API_KEY in .env.local to search live.`;
  }

  try {
    const res = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: 'basic',
        max_results: 5,
      }),
    });

    if (!res.ok) {
      throw new Error(`Tavily search failed with status ${res.status}`);
    }

    const data = await res.json();
    return data.results.map((r: any) => `[Source: ${r.url}]\nTitle: ${r.title}\nContent: ${r.content}`).join('\n\n');
  } catch (error) {
    console.error('Tavily search API error:', error);
    return `Search failed for "${query}". Fallback info used.`;
  }
}

export async function runInvestmentResearch(
  companyName: string,
  mode: 'live' | 'mock' = 'mock'
): Promise<CompanyResearchResult> {
  const isMock = mode === 'mock' || 
                 (!process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY);

  if (isMock) {
    console.log('Running in MOCK mode.');
    return getMockResearch(companyName);
  }

  const steps: string[] = [];
  steps.push(`Initialized live research agent for company: ${companyName}`);

  // Retrieve API Keys
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const tavilyKey = process.env.TAVILY_API_KEY;

  // Initialize model based on availability
  let model: any;
  if (geminiKey) {
    steps.push('Using Google Gemini model (gemini-1.5-flash) for Investment Committee analysis.');
    model = new ChatGoogleGenerativeAI({
      apiKey: geminiKey,
      model: 'gemini-1.5-flash',
      temperature: 0.1,
    });
  } else if (openaiKey) {
    steps.push('Using OpenAI model (gpt-4o-mini) for Investment Committee analysis.');
    model = new ChatOpenAI({
      apiKey: openaiKey,
      modelName: 'gpt-4o-mini',
      temperature: 0.1,
    });
  }

  // 1. Gather general information
  steps.push(`Searching web for: "${companyName} business model revenue growth key financials"...`);
  const generalSearch = await performSearch(
    `${companyName} business model revenue growth key financials market cap P/E ratio`,
    tavilyKey
  );
  steps.push('Extracted core business model and financial indicators.');

  // 2. Gather recent news & risks
  steps.push(`Searching web for: "${companyName} recent news controversies competitors risks"...`);
  const riskSearch = await performSearch(
    `${companyName} recent news controversies competitors risks SWOT`,
    tavilyKey
  );
  steps.push('Scanned recent news sentiment and risk vectors.');

  // 3. Compile prompt
  steps.push('Aggregating gathered data and passing it to the Investment Committee model...');
  const prompt = `You are a Senior Investment Research Analyst and Venture Capital partner. 
Analyze the following web search data for the company "${companyName}" and determine whether to INVEST or PASS. 
Provide a structured, data-driven report based EXACTLY on the facts. Be conservative, realistic, and thorough.

---
GATHERED SEARCH RESULTS:
${generalSearch}

---
GATHERED RISK & COMPETITION SEARCH RESULTS:
${riskSearch}
---

Your response MUST match the schema requirements. If some financials are missing, estimate or use standard metrics (like 'N/A' for P/E if pre-profit, but make a best-effort calculation). 
Provide a complete history of the past 3-4 years of revenue and net income. (Note: use crores for Indian companies or billions for US/Global companies based on search details).`;

  try {
    const structuredModel = model.withStructuredOutput(researchSchema);
    const result = await structuredModel.invoke([
      ['system', 'You are an objective financial analysis agent. You compile research papers and return structured investment verdicts.'],
      ['user', prompt]
    ]);

    steps.push(`Decision formulated: ${result.recommendation} (Confidence Score: ${result.confidenceScore}%)`);
    steps.push('Research completed successfully.');

    return {
      ...result,
      steps
    } as CompanyResearchResult;
  } catch (error) {
    console.error('LLM generation error:', error);
    steps.push('Error during LLM analysis. Falling back to semantic mock data.');
    const fallback = await getMockResearch(companyName);
    return {
      ...fallback,
      steps: [...steps, ...fallback.steps]
    };
  }
}
