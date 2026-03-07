import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import * as chatbotApi from '../services/chatbotApi';
import { useChat } from './useChatbot';

vi.mock('../services/chatbotApi', () => ({
    fetchBotReply: vi.fn(),
}));

describe('useChat hook', () => {
    beforeEach(() => {
        // Mock crypto.randomUUID for tests since it might not be available in straight jsdom environments
        vi.stubGlobal('crypto', {
            randomUUID: () => Math.random().toString(36).substring(2, 9),
        });
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('should initialize with default state', () => {
        const { result } = renderHook(() => useChat());

        expect(result.current.messages).toHaveLength(1);
        expect(result.current.messages[0].content).toBe('hello there!');
        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBeNull();
    });

    it('should successfully send a message and receive a bot reply', async () => {
        chatbotApi.fetchBotReply.mockResolvedValue('Hello from bot!');

        const { result } = renderHook(() => useChat());

        // Initial messages length (depends on your initialState, let's say it's 1 default message)
        const initialCount = result.current.messages.length;

        await act(async () => {
            await result.current.sendMessage('Hello');
        });

        // It should add 1 user message and 1 bot message
        expect(result.current.messages).toHaveLength(initialCount + 2);

        // Check the newly added user message
        const userMessage = result.current.messages[initialCount];
        expect(userMessage.role).toBe('user');
        expect(userMessage.content).toBe('Hello');

        // Check the bot's reply
        const botMessage = result.current.messages[initialCount + 1];
        expect(botMessage.role).toBe('bot');
        expect(botMessage.content).toBe('Hello from bot!');

        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBeNull();
    });

    it('should handle errors when fetchBotReply fails', async () => {
        chatbotApi.fetchBotReply.mockRejectedValue(new Error('Network error'));

        const { result } = renderHook(() => useChat());

        const initialCount = result.current.messages.length;

        await act(async () => {
            await result.current.sendMessage('Hello');
        });

        // When it errors, usually the 'Thinking...' message is removed.
        expect(result.current.messages).toHaveLength(initialCount + 1);

        const userMessage = result.current.messages[initialCount];
        expect(userMessage.role).toBe('user');
        expect(userMessage.content).toBe('Hello');

        // Check error and loading state
        expect(result.current.error).toBe('Bot failed to respond');
        expect(result.current.loading).toBe(false);
    });
});
