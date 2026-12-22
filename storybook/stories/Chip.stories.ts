import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/chip';
import { renderElement, wrapWith } from './helpers';

const meta = {
  title: 'Components/Chip',
  component: 'st-chip',
  tags: ['autodocs'],
  args: { tone: 'neutral', size: 'md' },
  render: renderElement('st-chip', 'Label')
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Neutral: Story = {};

export const Accent: Story = { args: { tone: 'accent' } };

export const Success: Story = { args: { tone: 'success', dot: true } };

export const Warning: Story = { args: { tone: 'warning', dot: true } };

export const Danger: Story = { args: { tone: 'danger', dot: true } };

export const Small: Story = { args: { size: 'sm' } };

/** A see-through white pill for a chip on a coloured card. */
export const Translucent: Story = {
  args: { translucent: true },
  decorators: [wrapWith('background:#1e3a8a;padding:24px')]
};
