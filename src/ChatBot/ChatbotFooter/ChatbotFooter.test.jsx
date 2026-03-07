import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChatbotFooter from './ChatbotFooter';
import { describe, it, expect, vi } from 'vitest';

describe('ChatbotFooter', () => {
    it('should ensure the input is required and empty messages cannot be sent', async () => {
        const mockSendMessage = vi.fn();
        render(<ChatbotFooter loading={false} sendMessage={mockSendMessage} />);
        
        const input = screen.getByPlaceholderText('Type your message...');
        const sendButton = screen.getByRole('button', { name: 'Send' });

        // 1. Check if the input element has the required attribute
        expect(input).toBeRequired();

        // 2. Try submitting without typing anything
        await userEvent.click(sendButton);

        // Ensure sendMessage was not triggered for an empty submission
        expect(mockSendMessage).not.toHaveBeenCalled();
        
        // 3. Try submitting with just whitespaces
        await userEvent.type(input, '    ');
        await userEvent.click(sendButton);
        
        expect(mockSendMessage).not.toHaveBeenCalled();
    });

    it('should call sendMessage and verify elements become disabled when loading is true', async () => {
        const mockSendMessage = vi.fn();
        const { rerender } = render(<ChatbotFooter loading={false} sendMessage={mockSendMessage} />);
        
        const input = screen.getByPlaceholderText('Type your message...');
        const sendButton = screen.getByRole('button', { name: 'Send' });

        // User types a message and clicks send
        await userEvent.type(input, 'Hello support!');
        await userEvent.click(sendButton);

        // Ensure sendMessage is triggered with the correct text
        expect(mockSendMessage).toHaveBeenCalledWith('Hello support!');
        expect(mockSendMessage).toHaveBeenCalledTimes(1);

        // Input should be cleared after successful submission
        expect(input).toHaveValue('');

        // Simulate the parent component passing loading={true} during API request
        rerender(<ChatbotFooter loading={true} sendMessage={mockSendMessage} />);

        // Verify both the input and the send button are disabled
        expect(input).toBeDisabled();
        expect(sendButton).toBeDisabled();
    });
});
