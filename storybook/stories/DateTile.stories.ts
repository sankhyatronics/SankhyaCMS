import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/date-tile';
import { renderElement } from './helpers';

const meta = {
  title: 'Components/DateTile',
  component: 'st-date-tile',
  tags: ['autodocs'],
  args: { month: 'NOV', day: '11' },
  render: renderElement('st-date-tile')
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const Warning: Story = { args: { tone: 'warning' } };

export const Danger: Story = { args: { tone: 'danger' } };
