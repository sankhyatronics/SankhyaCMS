import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/screenshot-tour';
import { renderElement } from './helpers';

/** A plain placeholder image, so the story needs no network. */
const shot = (text: string, colour: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700"><rect width="100%" height="100%" fill="${colour}"/><text x="50%" y="50%" fill="#fff" font-size="48" font-family="sans-serif" text-anchor="middle">${text}</text></svg>`
  )}`;

const meta = {
  title: 'Components/ScreenshotTour',
  component: 'st-screenshot-tour',
  tags: ['autodocs'],
  args: {
    label: 'Product tour',
    items: [
      { label: 'Dashboard', step: 'Step 1', title: 'See everything at a glance', caption: 'Key figures on one screen.', src: shot('Dashboard', '#1e3a8a'), alt: 'Dashboard screen' },
      { label: 'Reports', step: 'Step 2', title: 'Build reports', caption: 'Filter, group and export.', src: shot('Reports', '#0f766e'), alt: 'Reports screen' },
      { label: 'Settings', step: 'Step 3', title: 'Make it yours', caption: 'Themes, users and roles.', src: shot('Settings', '#7c2d12'), alt: 'Settings screen' }
    ]
  },
  render: renderElement('st-screenshot-tour')
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {};
