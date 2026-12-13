import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof SheetContent> = {
  title: 'Components/Overlays/Sheet',
  component: SheetContent,
  parameters: { layout: 'centered' },
  argTypes: { side: { control: 'select', options: ['right', 'left', 'top', 'bottom'] } },
};
export default meta;

type Story = StoryObj<typeof SheetContent>;

const render: Story['render'] = (args) => (
  <Sheet>
    <SheetTrigger asChild>
      <Button>Abrir panel</Button>
    </SheetTrigger>
    <SheetContent {...args}>
      <SheetHeader>
        <SheetTitle>Filtros</SheetTitle>
        <SheetDescription>Acota la lista de fichas.</SheetDescription>
      </SheetHeader>
      <div className="py-4 text-sm">Contenido del panel lateral.</div>
      <SheetFooter>
        <SheetClose asChild>
          <Button>Aplicar</Button>
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
);

export const Default: Story = { args: { side: 'right' }, render };

export const Marca2026: Story = {
  args: { side: 'right' },
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
