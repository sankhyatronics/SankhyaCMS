import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/segmented-control';
import { renderElement } from './helpers';

const meta = {
  title: 'Components/SegmentedControl',
  component: 'st-segmented-control',
  tags: ['autodocs'],
  args: {
    groupLabel: 'Billing period',
    value: 'monthly',
    options: [
      { value: 'monthly', label: 'Monthly' },
      { value: 'quarterly', label: 'Quarterly' },
      { value: 'yearly', label: 'Yearly' }
    ]
  },
  render: renderElement('st-segmented-control')
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const TwoOptions: Story = {
  args: { groupLabel: 'View', value: 'list', options: [{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }] }
};
