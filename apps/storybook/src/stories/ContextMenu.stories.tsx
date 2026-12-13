import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof ContextMenuContent> = {
  title: 'Components/Overlays/ContextMenu',
  component: ContextMenuContent,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof ContextMenuContent>;

const render: Story['render'] = (args) => (
  <ContextMenu>
    <ContextMenuTrigger className="flex h-32 w-72 items-center justify-center rounded-lg border border-dashed border-neutral-300 text-sm">
      Clic derecho aquí
    </ContextMenuTrigger>
    <ContextMenuContent {...args}>
      <ContextMenuLabel>Opciones</ContextMenuLabel>
      <ContextMenuSeparator />
      <ContextMenuItem>
        Copiar <ContextMenuShortcut>⌘C</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem>Duplicar</ContextMenuItem>
      <ContextMenuCheckboxItem checked>Fijar</ContextMenuCheckboxItem>
    </ContextMenuContent>
  </ContextMenu>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
