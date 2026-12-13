import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof Command> = {
  title: 'Components/Overlays/Command',
  component: Command,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof Command>;

const render: Story['render'] = (args) => (
  <div className="w-96 rounded-lg border border-overlay-border shadow-md">
    <Command {...args}>
      <CommandInput placeholder="Buscar..." />
      <CommandList>
        <CommandEmpty>Sin resultados</CommandEmpty>
        <CommandGroup heading="Fichas">
          <CommandItem>Calendario</CommandItem>
          <CommandItem>
            Calculadora <CommandShortcut>⌘K</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Ajustes">
          <CommandItem>Perfil</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  </div>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
