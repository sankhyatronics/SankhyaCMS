import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/quote-dialog';
import { renderElement } from './helpers';

/** The dialog opens when a window `st-quote-open` event names its id (`st-plan-cards` fires it). */
function withOpener(args: Record<string, unknown>): HTMLElement {
  const root = document.createElement('div');
  root.style.padding = '24px';
  const dialog = renderElement('st-quote-dialog')({ ...args, id: 'quote-demo' });
  const button = document.createElement('button');
  button.textContent = 'Request a quote';
  button.addEventListener('click', () =>
    window.dispatchEvent(new CustomEvent('st-quote-open', { detail: { dialog: 'quote-demo', option: 'business', trigger: button } }))
  );
  root.append(button, dialog);
  return root;
}

const meta = {
  title: 'Components/QuoteDialog',
  component: 'st-quote-dialog',
  tags: ['autodocs'],
  args: {
    title: 'Request a quote',
    subtitle: 'Tell us a little about your needs.',
    options: [
      { id: 'starter', label: 'Starter', hint: 'Small teams' },
      { id: 'business', label: 'Business', hint: 'Growing organisations' },
      { id: 'enterprise', label: 'Enterprise', hint: 'Large deployments' }
    ],
    successText: 'Thank you. We will reply about {option} soon.'
  },
  render: withOpener
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};

/** With `mailto`, submitting builds a request e-mail for the visitor to send. */
export const WithMailto: Story = {
  args: { mailto: 'sales@example.com', subject: 'Quote request: {option}', mailtoNote: 'Send the e-mail to {email}.' }
};
