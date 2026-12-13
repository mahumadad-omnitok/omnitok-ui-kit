import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof PopoverContent> = {
  title: 'Components/Overlays/Popover',
  component: PopoverContent,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof PopoverContent>;

const render: Story['render'] = (args) => (
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline">Filtros</Button>
    </PopoverTrigger>
    <PopoverContent {...args}>
      <p className="text-sm font-semibold">Filtros rápidos</p>
      <p className="mt-1 text-sm">Contenido libre: formularios cortos, selectores de fecha, ayudas.</p>
    </PopoverContent>
  </Popover>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
