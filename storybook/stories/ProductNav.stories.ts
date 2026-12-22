import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/product-nav';
import { renderElement } from './helpers';

const meta = {
  title: 'Components/ProductNav',
  component: 'st-product-nav',
  tags: ['autodocs'],
  args: {
    brandPrefix: 'Acme-',
    brandName: 'suite',
    brandTagline: 'by Example Co.',
    label: 'Acme suite',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Docs', href: 'https://example.com/docs' }
    ],
    actionLabel: 'Open app',
    href: 'https://example.com/app'
  },
  render: renderElement('st-product-nav')
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};

/** Pins the bar to the top of the viewport. */
export const Sticky: Story = { args: { sticky: true } };

/** A button that fires `product-nav-site-menu` for the host header. */
export const WithSiteMenuButton: Story = { args: { siteMenuLabel: 'Site menu' } };
