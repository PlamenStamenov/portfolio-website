import { existsSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import App from './App';
import { clientSites, contact, projects } from './content';

const send = vi.hoisted(() => vi.fn());
vi.mock('@emailjs/browser', () => ({ default: { send } }));

// Braces matter: Vitest runs a function returned from beforeEach as cleanup.
beforeEach(() => {
    send.mockReset().mockResolvedValue({ status: 200 });
});

const fill = async (user) => {
    await user.type(screen.getByLabelText('Name'), 'Ana');
    await user.type(screen.getByLabelText('Email'), 'ana@example.com');
    await user.type(screen.getByLabelText('Subject'), 'Hello');
    await user.type(screen.getByLabelText('Message'), 'A question');
    await user.click(screen.getByRole('button', { name: 'Send message' }));
};

it('points to pictures and a CV that exist', () => {
    const files = [...projects, ...clientSites].map(({ image }) => `./assets/work/${image}.jpg`);
    for (const file of [...files, contact.cv]) expect(existsSync(`public/${file}`), file).toBe(true);
});

it('explains missing details and moves to the first one', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Send message' }));
    expect(screen.getByLabelText('Name')).toHaveFocus();
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Enter your email address.');
    expect(send).not.toHaveBeenCalled();
});

it('sends a message and clears the form', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fill(user);
    expect(await screen.findByText('Thank you. Your message was sent.')).toBeInTheDocument();
    expect(send.mock.calls[0][2]).toMatchObject({ from_name: 'Ana', from_email: 'ana@example.com' });
    expect(screen.getByLabelText('Message')).toHaveValue('');
});

it('keeps the message and offers email when sending fails', async () => {
    send.mockRejectedValue(new Error('offline'));
    const user = userEvent.setup();
    render(<App />);
    await fill(user);
    expect(await screen.findByText(/was not sent/)).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toHaveValue('A question');
});
