export const getMockAIResponse = async (query) => {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 500));

    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('rag')) {
        return {
            answer: `Retrieval-Augmented Generation (RAG) is a technique that enhances the accuracy and reliability of generative AI models by fetching data from external sources. It combines the power of large language models (LLMs) with your own data, allowing the model to generate responses based on up-to-date information rather than just what it was trained on.`,
            suggestedResources: ['RAG', 'Retrieval']
        };
    } else if (lowerQuery.includes('ai')) {
        return {
            answer: `Artificial Intelligence (AI) refers to the simulation of human intelligence in machines that are programmed to think like humans and mimic their actions. The term may also be applied to any machine that exhibits traits associated with a human mind such as learning and problem-solving.`,
            suggestedResources: ['AI', 'Basics']
        };
    } else {
        return {
            answer: `That's an interesting question! Based on my knowledge base, I recommend exploring our learning modules to get a detailed understanding.`,
            suggestedResources: []
        };
    }
};
