import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Initialize Supabase client
let supabase;

if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
} else {
    console.warn('WARNING: Missing SUPABASE_URL or SUPABASE_KEY. Using mock client for demonstration.');
    // Mock client implementation for testing without credentials
    supabase = {
        from: () => ({
            select: () => ({
                ilike: () => ({
                    limit: async () => ({
                        data: [
                            {
                                id: 'mock-id-1',
                                title: 'Mocked Presentation on RAG',
                                type: 'ppt',
                                url: 'https://filesampleshub.com/download/document/pptx/sample1.pptx',
                                description: 'This is a sample PowerPoint presentation returned by the mock client.'
                            },
                            {
                                id: 'mock-id-2',
                                title: 'Mocked Video on AI',
                                type: 'video',
                                url: 'https://www.youtube.com/watch?v=T-D1OfcDW1M',
                                description: 'This is a sample Video resource returned by the mock client.'
                            }
                        ],
                        error: null
                    })
                })
            }),
            insert: async () => ({ error: null })
        })
    };
}

export { supabase };
