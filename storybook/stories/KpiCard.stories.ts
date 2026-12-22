import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/kpi-card';
import '@sankhyatronics/sankhya-cms/chip';
import { renderElement } from './helpers';

const inner = `
  <span slot="icon">₹</span>
  <span slot="chips"><st-chip tone="success" dot>On track</st-chip> <st-chip tone="accent">FY 2025</st-chip></span>`;

const meta = {
  title: 'Components/KpiCard',
  component: 'st-kpi-card',
  tags: ['autodocs'],
  args: { label: 'Total revenue', value: '25.88', unit: 'lakh', sub: '₹25,88,000 this year' },
  render: renderElement('st-kpi-card', inner)
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};

/** The blue gradient card for the headline figure. */
export const Hero: Story = { args: { hero: true } };

export const Minimal: Story = { args: { unit: '', sub: '' }, render: renderElement('st-kpi-card') };
