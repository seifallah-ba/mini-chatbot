import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ChatbotProvider } from '../../context/ChatbotContext';
import ChatbotBody from './ChatbotBody';

describe('ChatbotBody', () => {
    it('should render the default bot message and logo', () => {
        const mockGroupedMessages = [
            [
                {
                    id: 'msg-1',
                    content: 'hello there!',
                    role: 'bot',
                    timestamp: new Date().toISOString(),
                },
            ],
        ];

        render(
            <ChatbotProvider title="Support" logo="logo.png">
                <ChatbotBody chatMessages={mockGroupedMessages} />
            </ChatbotProvider>
        );

        const messageText = screen.getByText('hello there!');
        expect(messageText).toBeInTheDocument();

        const bubbleImg = screen
            .getAllByRole('img', { hidden: true })
            .find((img) => img.alt === 'bot logo');
        expect(bubbleImg).toBeInTheDocument();
    });
});
