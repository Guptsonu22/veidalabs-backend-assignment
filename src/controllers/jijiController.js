import { supabase } from '../config/supabaseClient.js';
import { getMockAIResponse } from '../utils/aiMock.js';
import { z } from 'zod';

const jijiSchema = z.object({
    query: z.string().min(3, { message: 'Query must be at least 3 characters long.' }),
    user_id: z.string().uuid().optional(), // In production, get this from JWT
});

export const askJiji = async (req, res) => {
    try {
        // 1. Validate Input
        const result = jijiSchema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({ error: result.error.issues[0].message });
        }

        const { query, user_id } = result.data;

        // 2. Fetch AI Answer (Mocked)
        const aiResponse = await getMockAIResponse(query);

        // 3. Fetch Relevant Resources from Supabase
        // Using a simple LIKE query for demo purposes.
        // In production, use pgvector for semantic search.
        let resourcesData = [];

        // Search for resources matching suggested keywords or the user query
        const searchTerms = [query, ...aiResponse.suggestedResources];

        // Construct a filter string for .or()
        // Example: title.ilike.%query%,title.ilike.%mock_keyword%
        // Only search first keyword from mock for simplicity
        const searchTerm = aiResponse.suggestedResources[0] || query;

        const { data: resources, error: resourceError } = await supabase
            .from('resources')
            .select('*')
            .ilike('title', `%${searchTerm}%`)
            .limit(5);

        if (resourceError) {
            console.error('Error fetching resources:', resourceError);
            // We can still return the answer even if resource fetching fails
        } else {
            resourcesData = resources || [];
        }

        // 4. Log the query and response to Supabase (if user_id is provided)
        if (user_id) {
            const { error: logError } = await supabase
                .from('queries')
                .insert({
                    user_id,
                    query_text: query,
                    response_text: aiResponse.answer
                });

            if (logError) console.error('Error logging query:', logError);
        }

        // 5. Return Structured Response
        return res.status(200).json({
            answer: aiResponse.answer,
            resources: resourcesData.map(r => ({
                id: r.id,
                title: r.title,
                type: r.type,
                url: r.url, // This could be a presigned URL if bucket is private
                description: r.description
            }))
        });

    } catch (error) {
        console.error('Server Error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
