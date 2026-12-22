import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/bar-chart';
import { renderElement } from './helpers';

const meta = {
  title: 'Components/BarChart',
  component: 'st-bar-chart',
  tags: ['autodocs'],
  args: {
    chartLabel: 'Monthly revenue',
    bars: [
      { label: 'Jan', value: 40, valueLabel: '40' },
      { label: 'Feb', value: 65, valueLabel: '65' },
      { label: 'Mar', value: 52, valueLabel: '52' },
      { label: 'Apr', value: 80, valueLabel: '80', current: true },
      { label: 'May', value: null },
      { label: 'Jun', value: null }
    ]
  },
  render: renderElement('st-bar-chart')
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};

export const WithGridlines: Story = {
  args: {
    max: 100,
    ticks: [
      { value: 0, label: '0' },
      { value: 50, label: '50' },
      { value: 100, label: '100' }
    ]
  }
};

export const Tall: Story = { args: { plotHeight: 320 } };
