import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@omnitok/ui/overlays';
import { Button } from '@omnitok/ui';
import { ownFrame, withAppearance } from './helpers/appearance';

const meta: Meta<typeof AlertDialogContent> = {
  title: 'Components/Overlays/AlertDialog',
  component: AlertDialogContent,
  parameters: { layout: 'centered' },
};
export default meta;

type Story = StoryObj<typeof AlertDialogContent>;

const render: Story['render'] = (args) => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button variant="danger">Eliminar ficha</Button>
    </AlertDialogTrigger>
    <AlertDialogContent {...args}>
      <AlertDialogHeader>
        <AlertDialogTitle>¿Eliminar la ficha?</AlertDialogTitle>
        <AlertDialogDescription>Esta acción no se puede deshacer.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction>Eliminar</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

export const Default: Story = { render };

export const Marca2026: Story = {
  render,
  decorators: [withAppearance('marca-2026')],
  parameters: ownFrame,
};
