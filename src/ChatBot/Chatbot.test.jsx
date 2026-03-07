import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { useChat } from '../hooks/useChatbot';
import Chatbot from './Chatbot';

// Mock the tricky hooks so they don't perform actual API requests or complex side effects
vi.mock('../hooks/useChatbot', () => ({
    useChat: vi.fn(),
}));

// No longer mocking ChatbotBody so we can test the real integration inside the widget

describe('Chatbot', () => {
    it('should have the default logo and toggle opened/closed', async () => {
        // Mock state: the bot is not loading, has no errors, has one message.
        useChat.mockReturnValue({
            messages: [],
            sendMessage: vi.fn(),
            loading: false,
            error: null,
        });

        render(<Chatbot title="Test Support" logo="/test-logo.svg" />);

        // The widget usually renders with a logo inside the button
        const toggleButton = screen.getByTestId('chatbot-toggle');
        expect(toggleButton).toBeInTheDocument();

        // Check if the logo is present
        let icons = screen.getAllByRole('img', { hidden: true });

        // At launch the chatbot defaults to true initially (isOpen = true) based on Chatbot.jsx configuration
        // In your implementation isOpen starts as `true`. Let's toggle it to closed:
        await userEvent.click(toggleButton);

        // Once closed, the user must be able to see the passed logo inside the toggle button
        icons = screen.getAllByRole('img', { hidden: true });
        const supportLogoIcon = icons.find(
            (icon) =>
                icon.src.includes('test-logo.svg') ||
                icon.getAttribute('src')?.includes('test-logo.svg')
        );
        expect(supportLogoIcon).toBeInTheDocument();

        // Now open it again
        await userEvent.click(toggleButton);

        // When open, the icon should swap to 'chevronDown'
        icons = screen.getAllByRole('img', { hidden: true });
        const chevronIcon = icons.find(
            (icon) => icon.src.includes('chevron') || icon.getAttribute('src')?.includes('chevron')
        );
        expect(chevronIcon).toBeInTheDocument();
    });

    it('should send a user message and display it correctly in the chatbot body', async () => {
        // Simulate useChat maintaining some internal state mimicking the real hook
        let currentMessages = [];
        const mockSendMessage = vi.fn((text) => {
            // Simulate adding the message to the state
            currentMessages = [
                ...currentMessages,
                { id: 'usr-1', content: text, role: 'user', timestamp: new Date().toISOString() },
            ];
            // Update the mock so the next render receives the new messages
            useChat.mockReturnValue({
                messages: currentMessages,
                sendMessage: mockSendMessage,
                loading: false,
                error: null,
            });
        });

        useChat.mockReturnValue({
            messages: currentMessages,
            sendMessage: mockSendMessage,
            loading: false,
            error: null,
        });

        const { rerender } = render(<Chatbot title="Test Support" logo="/test-logo.svg" />);

        const input = screen.getByPlaceholderText('Type your message...');
        const sendButton = screen.getByRole('button', { name: 'Send' });

        // User types in a message
        await userEvent.type(input, 'Hello integration test!');
        await userEvent.click(sendButton);

        // Ensure our mock function executed properly
        expect(mockSendMessage).toHaveBeenCalledWith('Hello integration test!');

        // Trigger a rerender to pass down the new array mocked into `useChat`
        rerender(<Chatbot title="Test Support" logo="/test-logo.svg" />);

        // Assert the message actually renders down through the ChatbotBody -> ChatbotBubble component
        const displayedMessage = screen.getByText('Hello integration test!');
        expect(displayedMessage).toBeInTheDocument();
    });
});
