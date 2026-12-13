import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof DropdownMenuContent> = {
  title: 'Components/Overlays/DropdownMenu',
  component: DropdownMenuContent,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof DropdownMenuContent>;

const render: Story['render'] = (args) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="outline">Acciones</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent {...args}>
      <DropdownMenuLabel>Ficha</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        Editar <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem disabled>Archivar</DropdownMenuItem>
      <DropdownMenuCheckboxItem checked>Visible</DropdownMenuCheckboxItem>
      <DropdownMenuRadioGroup value="a">
        <DropdownMenuRadioItem value="a">Opción A</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="b">Opción B</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Mover a</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Carpeta 1</DropdownMenuItem>
          <DropdownMenuItem>Carpeta 2</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </DropdownMenuContent>
  </DropdownMenu>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
