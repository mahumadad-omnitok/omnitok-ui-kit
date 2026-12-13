import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof DialogContent> = {
  title: 'Components/Overlays/Dialog',
  component: DialogContent,
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'] },
    showClose: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof DialogContent>;

const render: Story['render'] = (args) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button>Abrir dialog</Button>
    </DialogTrigger>
    <DialogContent {...args}>
      <DialogHeader>
        <DialogTitle>Editar ficha</DialogTitle>
        <DialogDescription>Los cambios se aplican a todas las variantes.</DialogDescription>
      </DialogHeader>
      <div className="space-y-3 py-4 text-sm">
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>Contenido de ejemplo {i + 1}: el cuerpo hace scroll y el header y el footer quedan fijos.</p>
        ))}
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="neutral">Cancelar</Button>
        </DialogClose>
        <Button>Guardar</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export const Default: Story = { args: { size: 'lg', showClose: true }, render };

export const Marca2026: Story = {
  args: { size: 'lg', showClose: true },
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
