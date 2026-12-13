import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof HoverCardContent> = {
  title: 'Components/Overlays/HoverCard',
  component: HoverCardContent,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof HoverCardContent>;

const render: Story['render'] = (args) => (
  <HoverCard>
    <HoverCardTrigger asChild>
      <a href="#perfil" className="text-sm font-semibold text-primary underline">
        @omnitok
      </a>
    </HoverCardTrigger>
    <HoverCardContent {...args}>
      <p className="text-sm font-semibold">Omnitok</p>
      <p className="mt-1 text-sm">Vista previa al pasar el cursor o enfocar con teclado.</p>
    </HoverCardContent>
  </HoverCard>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
