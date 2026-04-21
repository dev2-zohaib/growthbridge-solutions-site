import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from '@/components/contact-form';

describe('ContactForm', () => {
  it('shows validation errors when required fields are missing', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole('button', { name: /validate inquiry/i }));

    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a service area/i)).toBeInTheDocument();
  });

  it('shows success state when the form is valid', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText(/name/i), 'Alex Rivera');
    await user.type(screen.getByLabelText(/work email/i), 'alex@example.com');
    await user.selectOptions(screen.getByLabelText(/primary interest/i), 'Marketing analytics');
    await user.type(screen.getByLabelText(/message/i), 'We need better attribution and lifecycle automation across multiple campaigns.');
    await user.click(screen.getByRole('button', { name: /validate inquiry/i }));

    expect(screen.getByText(/thanks — your inquiry is ready to send/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open email draft/i })).toHaveAttribute('href', expect.stringContaining('mailto:hello@growthbridge-solutions.com'));
  });
});
