const fallback = 'Could you rephrase your question?';

export function detectKeywords(text, responses) {
    const formattedText = text.toLowerCase();

    const matchedResponse = responses.find((resp) =>
        resp.keywords.some((keyword) => formattedText.includes(keyword))
    );

    return matchedResponse?.response ?? fallback;
}
