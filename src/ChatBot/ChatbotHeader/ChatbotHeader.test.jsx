import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ChatbotProvider } from '../../context/ChatbotContext';
import ChatbotHeader from './ChatbotHeader';

describe('ChatbotHeader', () => {
    it('should display logo, title, and close the chatbot on click', async () => {
        const title = 'Support Team';
        const logo = 'support-logo.png';
        const mockSetIsOpen = vi.fn();

        render(
            <ChatbotProvider title={title} logo={logo}>
                <ChatbotHeader setIsOpen={mockSetIsOpen} />
            </ChatbotProvider>
        );

        // Verify Title exists
        expect(screen.getByText(title)).toBeInTheDocument();

        // Verify Logo exists
        const images = screen.getAllByRole('img', { hidden: true });
        const logoImg = images.find((img) => img.getAttribute('src') === logo);
        expect(logoImg).toBeInTheDocument();

        // Verify arrow down / close button exists
        const chevronImg = images.find((img) => img.getAttribute('src').includes('chevron'));
        expect(chevronImg).toBeInTheDocument();

        // Target the span that acts as a close button
        // Since we didn't add an explicit aria-label or role, we click the parent span or the chevron icon directly
        if (chevronImg) {
            await userEvent.click(chevronImg);
            // It should call setIsOpen(false) when closed
            expect(mockSetIsOpen).toHaveBeenCalledWith(false);
        }
    });
});
