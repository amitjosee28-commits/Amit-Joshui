import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Simple per-IP in-memory rate limiter for AI endpoint
interface RateEntry {
  count: number;
  resetAt: number;
}
const rateLimitMap = new Map<string, RateEntry>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);
  if (!existing || now > existing.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true };
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return { allowed: false, retryAfterSec: Math.ceil((existing.resetAt - now) / 1000) };
  }
  existing.count += 1;
  return { allowed: true };
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0),
    });
  });

  app.post('/api/cover-letter/generate', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        code: 'RATE_LIMITED',
        message: `Too many requests. Please wait ${rate.retryAfterSec ?? 60} seconds before generating another draft.`,
      });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        code: 'AI_UNAVAILABLE',
        message: 'AI-assisted drafting is currently unavailable in this environment. You can continue using all 5 built-in ready-made templates.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const applicantName = sanitizeText(body.applicantName, 120);
    const applicantEmail = sanitizeText(body.applicantEmail, 160);
    const applicantPhone = sanitizeText(body.applicantPhone, 50);
    const applicantLocation = sanitizeText(body.applicantLocation, 120);
    const jobTitle = sanitizeText(body.jobTitle, 140);
    const companyName = sanitizeText(body.companyName, 140);
    const hiringManager = sanitizeText(body.hiringManager, 120);
    const background = sanitizeText(body.background, 1500);
    const keySkills = sanitizeText(body.keySkills, 600);
    const motivation = sanitizeText(body.motivation, 800);
    const toneRaw = sanitizeText(body.tone, 40);
    const tone = ['formal', 'student-friendly', 'concise'].includes(toneRaw)
      ? toneRaw
      : 'student-friendly';

    if (!applicantName || !jobTitle) {
      res.status(400).json({
        code: 'INVALID_INPUT',
        message: 'Please provide at least your name and target job or internship title.',
      });
      return;
    }

    const prompt = [
      'You are helping a student or early-career applicant draft a clean, truthful, ready-to-edit cover letter.',
      'STRICT RULES:',
      '1. NEVER invent qualifications, degrees, years of experience, past employers, metrics, certificates, or awards that were not explicitly provided below.',
      '2. NEVER invent details about the target company.',
      '3. Where specific details are not provided (such as hiring manager name, company details, or specific achievements), insert clear editable bracket placeholders like [Company Name], [Hiring Manager Name], or [Specific Project / Coursework].',
      '4. Output ONLY the plain-text cover letter body (including greeting and sign-off), with no markdown code fences or extra commentary.',
      `5. Tone: ${tone}. Keep length clear, professional, and under 380 words.`,
      '',
      'APPLICANT DETAILS PROVIDED:',
      `- Name: ${applicantName}`,
      applicantEmail ? `- Email: ${applicantEmail}` : '',
      applicantPhone ? `- Phone: ${applicantPhone}` : '',
      applicantLocation ? `- Location: ${applicantLocation}` : '',
      `- Target Role: ${jobTitle}`,
      `- Company: ${companyName || '[Company Name]'}`,
      `- Recipient: ${hiringManager || 'Hiring Manager'}`,
      background ? `- Education / Background: ${background}` : '- Education / Background: Not specified (use bracket placeholders where needed)',
      keySkills ? `- Key Skills: ${keySkills}` : '- Key Skills: Not specified (keep general or use placeholder)',
      motivation ? `- Motivation / Why this role: ${motivation}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          temperature: 0.45,
          maxOutputTokens: 900,
        },
      });

      const draft = (response.text || '').trim();
      if (!draft) {
        res.status(502).json({
          code: 'EMPTY_RESPONSE',
          message: 'No draft text was returned. Please try again or switch to a ready-made template.',
        });
        return;
      }

      res.json({ draft });
    } catch (err) {
      console.error('Cover letter generation error:', err instanceof Error ? err.message : err);
      res.status(502).json({
        code: 'GENERATION_FAILED',
        message: 'Could not reach the writing service right now. Please try again shortly or use a ready-made template.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
