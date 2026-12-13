import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof TooltipContent> = {
  title: 'Components/Overlays/Tooltip',
  component: TooltipContent,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof TooltipContent>;

const render: Story['render'] = (args) => (
  <TooltipProvider delayDuration={100}>
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Pasa el cursor</Button>
      </TooltipTrigger>
      <TooltipContent {...args}>Texto de ayuda</TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
