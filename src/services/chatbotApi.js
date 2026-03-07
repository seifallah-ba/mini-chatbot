import responses from '../mocks/botResponses.json';
import { detectKeywords } from '../utils/detectKeywords';

export async function fetchBotReply(message) {
    await new Promise((resolve) => setTimeout(resolve, Math.floor(Math.random() * 2500)));

    // Simulate random errors (20% chance)
    if (Math.random() < 0.2) {
        console.log('error');
        throw new Error('Network error');
    }
    const botReply = detectKeywords(message, responses);

    return botReply;
}
