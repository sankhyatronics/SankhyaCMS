import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/tooltip';
import { renderElement, wrapWith } from './helpers';

const meta = {
  title: 'Components/Tooltip',
  component: 'st-tooltip',
  tags: ['autodocs'],
  args: { text: 'Save changes' },
  decorators: [wrapWith('padding:80px 24px')],
  render: renderElement('st-tooltip', '<button type="button" aria-label="Save changes">Save</button>')
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** Shows after a short rest on hover, and at once on keyboard focus. */
export const Default: Story = {};

/** Use `aria-disabled`, not `disabled`, so the control stays hoverable and focusable. */
export const ExplainingADisabledControl: Story = {
  args: { text: 'You need edit access to save' },
  render: renderElement('st-tooltip', '<button type="button" aria-disabled="true" aria-label="You need edit access to save">Save</button>')
};
