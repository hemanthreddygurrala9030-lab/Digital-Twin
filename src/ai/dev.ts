import { config } from 'dotenv';
config({ path: '.env.local' });

import '@/ai/flows/categorize-digital-activities.ts';
import '@/ai/flows/generate-personalized-insights.ts';
import '@/ai/flows/chat.ts';
