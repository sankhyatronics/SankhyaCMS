import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/plan-cards';
import '@sankhyatronics/sankhya-cms/quote-dialog';
import { renderElement } from './helpers';

const items = [
  {
    id: 'starter',
    icon: 'mdi:rocket-launch',
    title: 'Starter',
    description: 'For small teams getting going.',
    bullets: ['Up to 10 users', 'Email support', 'Basic reports'],
    actionLabel: 'Get started',
    href: '#starter'
  },
  {
    id: 'business',
    icon: 'mdi:domain',
    title: 'Business',
    badge: 'Most popular',
    badgeTone: 'highlight',
    description: 'For growing organisations.',
    bullets: ['Up to 100 users', 'Priority support', 'Advanced reports'],
    actionLabel: 'Choose Business',
    href: '#business',
    featured: true
  },
  {
    id: 'enterprise',
    icon: 'mdi:shield-star',
    title: 'Enterprise',
    description: 'For large deployments.',
    bullets: ['Unlimited users', 'Dedicated support', 'Custom integrations'],
    actionLabel: 'Contact us',
    href: '#enterprise'
  }
];

const meta = {
  title: 'Components/PlanCards',
  component: 'st-plan-cards',
  tags: ['autodocs'],
  args: {
    eyebrow: 'Plans',
    title: 'Choose a plan',
    subtitle: 'Start small and grow when you need to.',
    items,
    footnote: 'Not sure which fits? {action}',
    footnoteActionLabel: 'Tell us what you need'
  },
  render: renderElement('st-plan-cards')
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** Buttons link to each card's `href`. */
export const Default: Story = {};

/** With `quote-dialog` set, the buttons open the `st-quote-dialog` with that id instead of linking. */
export const WithQuoteDialog: Story = {
  args: { quoteDialog: 'plan-quote' },
  render: args => {
    const root = document.createElement('div');
    const cards = document.createElement('st-plan-cards');
    Object.assign(cards, args);
    const dialog = document.createElement('st-quote-dialog');
    Object.assign(dialog, {
      id: 'plan-quote',
      title: 'Request a quote',
      options: items.map(({ id, title }) => ({ id, label: title })),
      successText: 'Thanks. We will get back to you about {option}.'
    });
    root.append(cards, dialog);
    return root;
  }
};
