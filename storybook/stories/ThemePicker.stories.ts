import type { Meta, StoryObj } from '@storybook/web-components-vite';
import '@sankhyatronics/sankhya-cms/theme-picker';
import { applyTheme } from '@sankhyatronics/sankhya-cms/theming';
import { renderElement, wrapWith } from './helpers';

/** The picker is controlled: apply the chosen theme here, as a host app would. */
function render(args: Record<string, unknown>): HTMLElement {
  const picker = renderElement('st-theme-picker')(args);
  picker.addEventListener('theme-change', event => {
    const { value } = (event as CustomEvent<{ value: string }>).detail;
    (picker as HTMLElement & { value: string }).value = applyTheme(value);
  });
  return picker;
}

const meta = {
  title: 'Components/ThemePicker',
  component: 'st-theme-picker',
  tags: ['autodocs'],
  args: { label: 'Change theme' },
  decorators: [wrapWith('padding:24px 24px 320px;display:flex;justify-content:flex-end')],
  render
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** The trigger is the current theme's colour strip, for a header's utility slot. */
export const Icon: Story = {};

/** Looks like a select, for a settings form. */
export const Field: Story = { args: { variant: 'field', label: 'Theme', align: 'left' } };
