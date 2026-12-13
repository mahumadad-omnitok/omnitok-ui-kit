import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Button } from '@omnitok/ui';
import { Plus, Trash2, Send, Check, Info, X } from 'lucide-react';
import { withAppearance } from './helpers/appearance';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'accent',
        'neutral',
        'accept',
        'danger',
        'info',
        'violet',
        'rose',
        'teal',
        'outline',
        'outline-neutral',
      ],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'icon-xs'],
    },
    ghost: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const Principales: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="neutral">Neutral</Button>
    </div>
  ),
};

export const Especiales: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="neutral" ghost>Ghost</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="outline-neutral">Outline neutral</Button>
    </div>
  ),
};

export const Auxiliares: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="violet">Violet</Button>
      <Button variant="rose">Rose</Button>
      <Button variant="teal">Teal</Button>
    </div>
  ),
};

export const Ghost: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <Button variant="primary" ghost>Primary</Button>
        <Button variant="accent" ghost>Accent</Button>
        <Button variant="neutral" ghost>Neutral</Button>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button variant="accept" ghost>Accept</Button>
        <Button variant="danger" ghost>Danger</Button>
        <Button variant="info" ghost>Info</Button>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button variant="violet" ghost>Violet</Button>
        <Button variant="rose" ghost>Rose</Button>
        <Button variant="teal" ghost>Teal</Button>
      </div>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary" leftIcon={<Plus size={16} />}>
        Create New
      </Button>
      <Button variant="primary" rightIcon={<Send size={16} />}>
        Send Message
      </Button>
    </div>
  ),
};

export const Funcionales: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="accept" leftIcon={<Check size={16} />}>
        Aceptar
      </Button>
      <Button variant="danger" leftIcon={<Trash2 size={16} />}>
        Eliminar
      </Button>
      <Button variant="info" leftIcon={<Info size={16} />}>
        Info
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="primary" loading>
          Sending...
        </Button>
        <Button variant="accent" loading>
          Loading...
        </Button>
        <Button variant="neutral" loading>
          Saving...
        </Button>
        <Button variant="accept" loading>
          Accepting...
        </Button>
        <Button variant="danger" loading>
          Deleting...
        </Button>
        <Button variant="info" loading>
          Updating...
        </Button>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="violet" loading>
          Creating...
        </Button>
        <Button variant="rose" loading>
          Verifying...
        </Button>
        <Button variant="teal" loading>
          Confirming...
        </Button>
        <Button variant="neutral" ghost loading>
          Ghosting...
        </Button>
        <Button variant="outline" loading>
          Outlining...
        </Button>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="primary" disabled>
          Primary
        </Button>
        <Button variant="accent" disabled>
          Accent
        </Button>
        <Button variant="neutral" disabled>
          Neutral
        </Button>
        <Button variant="accept" disabled>
          Accept
        </Button>
        <Button variant="danger" disabled>
          Danger
        </Button>
        <Button variant="info" disabled>
          Info
        </Button>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="violet" disabled>
          Violet
        </Button>
        <Button variant="rose" disabled>
          Rose
        </Button>
        <Button variant="teal" disabled>
          Teal
        </Button>
        <Button variant="neutral" ghost disabled>
          Ghost
        </Button>
        <Button variant="outline" disabled>
          Outline
        </Button>
      </div>
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    variant: 'primary',
    children: 'Full Width Button',
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Button size="xs">Extra Small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex items-center gap-4">
        <Button size="xs" leftIcon={<Plus size={12} />}>Extra Small</Button>
        <Button size="sm" rightIcon={<Plus size={14} />}>Small</Button>
        <Button size="md" leftIcon={<Plus size={16} />}>Medium</Button>
        <Button size="lg" rightIcon={<Plus size={20} />}>Large</Button>
      </div>
      <div className="flex items-center gap-4">
        <Button size="xs" loading>
          Extra Small
        </Button>
        <Button size="sm" loading>
          Small
        </Button>
        <Button size="md" loading>
          Medium
        </Button>
        <Button size="lg" loading>
          Large
        </Button>
      </div>
    </div>
  ),
};

const OutlineNeutralStates = () => (
  <div className="flex flex-wrap items-center gap-4">
    <Button variant="outline-neutral" size="sm">Cancelar</Button>
    <Button variant="outline-neutral" size="sm" leftIcon={<Plus size={14} />}>Con icono</Button>
    <Button variant="outline-neutral" size="sm" loading>Cargando</Button>
    <Button variant="outline-neutral" size="sm" disabled>Deshabilitado</Button>
  </div>
);

/**
 * Botón secundario de borde gris neutro (el `border-neutral-400 bg-white` de admin-ui).
 * No reemplaza a `outline`, que es de borde primary de 2 px y se rellena al hover.
 * Usa los tokens `control-*` (`--omk-control-border`, `-surface`, `-surface-foreground`,
 * `-hover`), así que cambia con `data-appearance`. Para la altura táctil de 44 px
 * de admin-ui agrega `className="min-h-11"`.
 */
export const OutlineNeutral: Story = {
  render: () => <OutlineNeutralStates />,
};

export const OutlineNeutralMarca2026: Story = {
  name: 'Outline neutral · Marca 2026',
  render: () => <OutlineNeutralStates />,
  decorators: [withAppearance('marca-2026')],
  parameters: { docs: { story: { inline: false, iframeHeight: 120 } } },
};

const Chip = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-sm text-neutral-800">
    {children}
    <Button size="icon-xs" variant="neutral" ghost aria-label={label}>
      <X />
    </Button>
  </span>
);

/**
 * Tamaño `icon-xs`: la X chica que quita una etiqueta o limpia un buscador.
 * La caja es de 16 px con un icono de 12 px (el `svg` interno se fija en `size-3`),
 * y el área táctil se extiende a 32 px con un pseudo-elemento, sin agrandar el chip.
 *
 * **`aria-label` es obligatorio**: el botón no tiene texto, así que sin él un lector de
 * pantalla anuncia solo "botón". Que diga qué quita ("Quitar etiqueta Zapatos"), no "X".
 *
 * El tamaño fija `position: relative` (ancla el área táctil). Para posicionarlo con `absolute`,
 * envuélvelo en un elemento, como en el buscador de abajo.
 */
export const IconXs: Story = {
  name: 'Size icon-xs',
  render: () => (
    <div className="flex flex-col items-start gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Chip label="Quitar etiqueta Zapatos">Zapatos</Chip>
        <Chip label="Quitar etiqueta Verano">Verano</Chip>
      </div>
      <div className="relative w-64">
        <input
          aria-label="Buscar"
          defaultValue="zapatillas"
          className="h-10 w-full rounded-md border border-neutral-300 pl-3 pr-9 text-sm"
        />
        {/* icon-xs ya es position: relative (ancla su área táctil): para posicionarlo, envuélvelo */}
        <span className="absolute right-3 top-3 flex">
          <Button size="icon-xs" variant="neutral" ghost aria-label="Limpiar búsqueda">
            <X />
          </Button>
        </span>
      </div>
    </div>
  ),
};
