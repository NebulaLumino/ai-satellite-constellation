import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || '', baseURL: process.env.OPENAI_API_KEY ? undefined : 'https://api.deepseek.com/v1' });
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { coverageArea, altitudePreference, latencyRequirement, bandwidthNeeds, satelliteCountPreference, orbitalShellType, orbitalDecayTolerance } = body;
    const prompt = `You are an expert satellite systems engineer. Generate a comprehensive satellite constellation design and coverage analysis report.

## Constellation Parameters
- Coverage Area: ${coverageArea}
- Altitude Preference: ${altitudePreference}
- Latency Requirement: ${latencyRequirement}
- Bandwidth Needs: ${bandwidthNeeds}
- Satellite Count Preference: ${satelliteCountPreference}
- Orbital Shell Type: ${orbitalShellType}
- Orbital Decay Tolerance: ${orbitalDecayTolerance}

Generate a detailed report with:
# 🛰️ SATELLITE CONSTELLATION DESIGN REPORT

## 1. Constellation Configuration
[Orbital architecture, shell design, inclination optimization, Walker star/delta patterns]

## 2. Coverage Map Analysis
[Global coverage percentage, regional overlap, revisit time analysis, gap assessment]

## 3. Link Budget Summary
[Uplink/downlink budgets, EIRP requirements, G/T ratios, fade margins]

## 4. Latency Analysis
[End-to-end latency by orbit type, handover frequency, constellation switch analysis]

## 5. Deployment Timeline
[Launch sequence, phasing strategy, coverage ramp-up schedule]

## 6. Cost Estimation Framework
[Satellite unit cost, launch cost, ground segment, operations cost]

Format as professional markdown.`;
    const model = process.env.OPENAI_API_KEY ? 'gpt-4o' : 'deepseek-chat';
    const completion = await openai.chat.completions.create({ model, messages: [{ role: 'user', content: prompt }], max_tokens: 3000 });
    return NextResponse.json({ report: completion.choices[0]?.message?.content || 'Error generating report.' });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
