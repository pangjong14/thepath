import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { prompt } = req.body ?? {};
    if (!prompt) {
      res.status(400).json({ error: 'Missing prompt query.' });
      return;
    }

    const ai = getAIClient();

    if (!ai) {
      res.status(200).json({
        reply:
          "Hello! I am operating on a structured advisory fallback. For civil services coaching in Kohima, the Kohima Institute of Civil Services (KICS) provides an extensive NPSC & UPSC preparation curriculum. For software and IT skills, the Dimapur IT & Coding Academy offers practical 6-month web development bootcamps. Which of these career streams are you interested in?",
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction:
          "You are the primary academic counselor on 'ThePath' educational platform, specialized in coaching centers and vocational training academies in Nagaland, India. Students come to you to compare exam preps (NPSC/UPSC), IT coding, language academies (Tenyidie/Ao), aviation grooming, and trade certifications. Help them make structured, realistic decisions about tuition fees (in Rupees), study durations, locations (Kohima, Dimapur, Chümoukedima), and career outcomes in India. Be professional, supportive, highly practical, and keep your answer under 120 words.",
      },
    });

    res.status(200).json({ reply: response.text });
  } catch (error: any) {
    console.error('Error with Gemini Advisor API Call:', error);
    res.status(500).json({ error: error.message || 'Error processing AI counsel.' });
  }
}
