import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/attention-panel';
import { renderElement } from './helpers';

const inner = `
  <span slot="icon">!</span>
  Invoice #1042 is due in 3 days.
  <a slot="action" href="#pay">Review invoice</a>`;

const meta = {
  title: 'Components/AttentionPanel',
  component: 'st-attention-panel',
  tags: ['autodocs'],
  args: { heading: 'Payment due soon' },
  render: renderElement('st-attention-panel', inner)
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Accent: Story = { args: { tone: 'accent', heading: 'Finish setting up your account' } };

export const Warning: Story = { args: { tone: 'warning' } };

export const Danger: Story = { args: { tone: 'danger', heading: 'Payment overdue' } };
