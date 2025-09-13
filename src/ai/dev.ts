import {config} from 'dotenv';
config({path: '.env.local'});
// Important: Await the execution of this file.
import('@/ai/flows/categorize-digital-activities.ts');
import('@/ai/flows/generate-personalized-insights.ts');
import('@/ai/flows/chat.ts');
