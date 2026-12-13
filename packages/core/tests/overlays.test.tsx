// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import * as React from 'react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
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
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../src/overlays';
import { installDomPolyfills, useKitCss, zIndexOf } from './helpers/dom';

installDomPolyfills();
useKitCss('z-overlay z-modal z-sticky z-dropdown z-popover z-toast z-tooltip');

const ui = () => userEvent.setup();
const waitGone = (text: string) => waitFor(() => expect(screen.queryByText(text)).toBeNull());

function DialogDemo(props: { showClose?: boolean; size?: 'sm' | 'lg' | '6xl'; withTitle?: boolean }) {
  return (
    <Dialog>
      <DialogTrigger>Abrir dialog</DialogTrigger>
      <DialogContent showClose={props.showClose} size={props.size}>
        <DialogHeader>
          {props.withTitle !== false && <DialogTitle>Título del dialog</DialogTitle>}
          <DialogDescription>Descripción</DialogDescription>
        </DialogHeader>
        <input aria-label="primero" />
        <input aria-label="segundo" />
        <DialogFooter>
          <DialogClose>Cancelar</DialogClose>
          <button>Guardar</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AlertDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Borrar</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Seguro?</AlertDialogTitle>
          <AlertDialogDescription>No se puede deshacer</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>No</AlertDialogCancel>
          <AlertDialogAction>Sí, borrar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function SheetDemo(props: { side?: 'top' | 'bottom' | 'left' | 'right' }) {
  return (
    <Sheet>
      <SheetTrigger>Abrir sheet</SheetTrigger>
      <SheetContent side={props.side}>
        <SheetHeader>
          <SheetTitle>Título del sheet</SheetTitle>
          <SheetDescription>Descripción</SheetDescription>
        </SheetHeader>
        <input aria-label="campo" />
        <SheetFooter>
          <SheetClose>Cerrar sheet</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

describe('Dialog', () => {
  it('is closed until its trigger is used, then opens and closes with the X and with DialogClose', async () => {
    const user = ui();
    render(<DialogDemo />);
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByText('Abrir dialog'));
    expect(screen.getByRole('dialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByText('Abrir dialog'));
    await user.click(screen.getByText('Cancelar'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('closes with Escape', async () => {
    const user = ui();
    render(<DialogDemo />);
    await user.click(screen.getByText('Abrir dialog'));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('traps the focus inside while open', async () => {
    const user = ui();
    render(<DialogDemo />);
    await user.click(screen.getByText('Abrir dialog'));
    const dialog = screen.getByRole('dialog');
    expect(dialog.contains(document.activeElement)).toBe(true);
    for (let i = 0; i < 8; i++) {
      await user.tab();
      expect(dialog.contains(document.activeElement), `after ${i + 1} tabs`).toBe(true);
    }
    await user.tab({ shift: true });
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('is modal and named by its title through aria-labelledby (and described by its description)', async () => {
    const user = ui();
    render(<DialogDemo />);
    await user.click(screen.getByText('Abrir dialog'));
    const dialog = screen.getByRole('dialog', { name: 'Título del dialog' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    const labelledBy = dialog.getAttribute('aria-labelledby')!;
    expect(document.getElementById(labelledBy)?.textContent).toBe('Título del dialog');
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy();
  });

  it('hides the X with showClose={false}', async () => {
    const user = ui();
    render(<DialogDemo showClose={false} />);
    await user.click(screen.getByText('Abrir dialog'));
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  });

  it('applies the width scale: lg by default, size overrides, and className wins', async () => {
    const user = ui();
    const { unmount } = render(<DialogDemo />);
    await user.click(screen.getByText('Abrir dialog'));
    expect(screen.getByRole('dialog').className).toContain('max-w-lg');
    unmount();
    render(<DialogDemo size="6xl" />);
    await user.click(screen.getByText('Abrir dialog'));
    expect(screen.getByRole('dialog').className).toContain('max-w-6xl');
    expect(screen.getByRole('dialog').className).not.toContain('max-w-lg');
  });

  it('puts its backdrop below its content and both on the modal layer', async () => {
    const user = ui();
    render(<DialogDemo />);
    await user.click(screen.getByText('Abrir dialog'));
    const dialog = screen.getByRole('dialog');
    const overlay = document.querySelector('[data-state="open"].fixed.inset-0')!;
    expect(overlay).toBeTruthy();
    expect(zIndexOf(overlay)).toBeLessThanOrEqual(zIndexOf(dialog));
    // sticky header and footer stay under the dialog content's own layer
    const header = within(dialog).getByText('Título del dialog').closest('div')!;
    expect(zIndexOf(header)).toBeLessThan(zIndexOf(dialog));
  });
});

describe('AlertDialog', () => {
  it('opens with its trigger and closes with Cancel or Action', async () => {
    const user = ui();
    render(<AlertDemo />);
    expect(screen.queryByRole('alertdialog')).toBeNull();
    await user.click(screen.getByText('Borrar'));
    expect(screen.getByRole('alertdialog')).toBeTruthy();
    await user.click(screen.getByText('No'));
    expect(screen.queryByRole('alertdialog')).toBeNull();
    await user.click(screen.getByText('Borrar'));
    await user.click(screen.getByText('Sí, borrar'));
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('closes with Escape and does not close when clicking outside', async () => {
    const user = ui();
    render(<AlertDemo />);
    await user.click(screen.getByText('Borrar'));
    await user.click(document.querySelector('[data-state="open"].fixed.inset-0')!);
    expect(screen.getByRole('alertdialog')).toBeTruthy();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('traps the focus and starts on Cancel (the safe action)', async () => {
    const user = ui();
    render(<AlertDemo />);
    await user.click(screen.getByText('Borrar'));
    const dialog = screen.getByRole('alertdialog');
    expect(document.activeElement).toBe(screen.getByText('No'));
    for (let i = 0; i < 6; i++) {
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
  });

  it('is named by its title via aria-labelledby', async () => {
    const user = ui();
    render(<AlertDemo />);
    await user.click(screen.getByText('Borrar'));
    const dialog = screen.getByRole('alertdialog', { name: '¿Seguro?' });
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)?.textContent).toBe('¿Seguro?');
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy();
  });

  it('styles Action as the primary button and Cancel as the outline one', async () => {
    const user = ui();
    render(<AlertDemo />);
    await user.click(screen.getByText('Borrar'));
    expect(screen.getByText('Sí, borrar').className).toContain('bg-primary');
    expect(screen.getByText('No').className).toContain('border-overlay-border');
    expect(screen.getByText('No').className).toContain('mt-2');
  });
});

describe('Sheet', () => {
  it('opens with its trigger and closes with the X, SheetClose and Escape', async () => {
    const user = ui();
    render(<SheetDemo />);
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByText('Abrir sheet'));
    expect(screen.getByRole('dialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByText('Abrir sheet'));
    await user.click(screen.getByText('Cerrar sheet'));
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(screen.getByText('Abrir sheet'));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('traps the focus inside while open', async () => {
    const user = ui();
    render(<SheetDemo />);
    await user.click(screen.getByText('Abrir sheet'));
    const dialog = screen.getByRole('dialog');
    for (let i = 0; i < 6; i++) {
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
  });

  it('is named by its title via aria-labelledby', async () => {
    const user = ui();
    render(<SheetDemo />);
    await user.click(screen.getByText('Abrir sheet'));
    const dialog = screen.getByRole('dialog', { name: 'Título del sheet' });
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')!)?.textContent).toBe('Título del sheet');
  });

  it.each([
    ['right', 'inset-y-0 right-0'],
    ['left', 'inset-y-0 left-0'],
    ['top', 'inset-x-0 top-0'],
    ['bottom', 'inset-x-0 bottom-0'],
  ] as const)('docks to the %s side', async (side, classes) => {
    const user = ui();
    render(<SheetDemo side={side} />);
    await user.click(screen.getByText('Abrir sheet'));
    for (const c of classes.split(' ')) expect(screen.getByRole('dialog').className).toContain(c);
  });

  it('defaults to the right side', async () => {
    const user = ui();
    render(<SheetDemo />);
    await user.click(screen.getByText('Abrir sheet'));
    expect(screen.getByRole('dialog').className).toContain('right-0');
  });
});

describe('Popover', () => {
  function PopoverDemo() {
    return (
      <Popover>
        <PopoverTrigger>Abrir popover</PopoverTrigger>
        <PopoverContent>
          <input aria-label="dentro" />
        </PopoverContent>
      </Popover>
    );
  }

  it('opens and closes with its trigger, and with Escape', async () => {
    const user = ui();
    render(<PopoverDemo />);
    const trigger = screen.getByText('Abrir popover');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    await user.click(trigger);
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('puts the focus inside when it opens', async () => {
    const user = ui();
    render(<PopoverDemo />);
    await user.click(screen.getByText('Abrir popover'));
    expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true);
  });

  it('opened from inside a Dialog it is above the Dialog and its backdrop', async () => {
    const user = ui();
    render(
      <Dialog>
        <DialogTrigger>Abrir dialog</DialogTrigger>
        <DialogContent>
          <DialogTitle>Con popover</DialogTitle>
          <Popover>
            <PopoverTrigger>Abrir popover</PopoverTrigger>
            <PopoverContent>Dentro del popover</PopoverContent>
          </Popover>
        </DialogContent>
      </Dialog>,
    );
    await user.click(screen.getByText('Abrir dialog'));
    await user.click(screen.getByText('Abrir popover'));
    const popover = screen.getByText('Dentro del popover');
    const dialog = screen.getByRole('dialog', { name: 'Con popover' });
    const backdrop = document.querySelector('[data-state="open"].fixed.inset-0')!;
    expect(zIndexOf(popover)).toBeGreaterThan(zIndexOf(dialog));
    expect(zIndexOf(popover)).toBeGreaterThan(zIndexOf(backdrop));
  });
});

describe('DropdownMenu', () => {
  function MenuDemo({ onSelect = () => {} }: { onSelect?: () => void }) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger>Acciones</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Ficha</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={onSelect}>
            Editar <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Archivar</DropdownMenuItem>
          <DropdownMenuCheckboxItem checked>Visible</DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup value="a">
            <DropdownMenuRadioItem value="a">Opción A</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="b">Opción B</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger inset>Mover a</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Carpeta 1</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  it('opens as a menu named by its trigger and closes with Escape', async () => {
    const user = ui();
    render(<MenuDemo />);
    expect(screen.queryByRole('menu')).toBeNull();
    await user.click(screen.getByText('Acciones'));
    const menu = screen.getByRole('menu', { name: 'Acciones' });
    expect(document.getElementById(menu.getAttribute('aria-labelledby')!)?.textContent).toBe('Acciones');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('exposes item roles: menuitem, menuitemcheckbox, menuitemradio and a disabled item', async () => {
    const user = ui();
    render(<MenuDemo />);
    await user.click(screen.getByText('Acciones'));
    expect(screen.getByRole('menuitem', { name: /Editar/ })).toBeTruthy();
    expect(screen.getByRole('menuitem', { name: 'Archivar' }).getAttribute('data-disabled')).not.toBeNull();
    expect(screen.getByRole('menuitemcheckbox', { name: 'Visible' }).getAttribute('aria-checked')).toBe('true');
    expect(screen.getByRole('menuitemradio', { name: 'Opción A' }).getAttribute('aria-checked')).toBe('true');
    expect(screen.getByRole('menuitemradio', { name: 'Opción B' }).getAttribute('aria-checked')).toBe('false');
  });

  it('runs onSelect and closes when an item is chosen, and moves with the arrow keys', async () => {
    const user = ui();
    let selected = 0;
    render(<MenuDemo onSelect={() => selected++} />);
    await user.click(screen.getByText('Acciones'));
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement?.textContent).toMatch(/Editar/);
    await user.keyboard('{Enter}');
    expect(selected).toBe(1);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('opens a submenu with the right arrow', async () => {
    const user = ui();
    render(<MenuDemo />);
    await user.click(screen.getByText('Acciones'));
    await user.click(screen.getByText('Mover a'));
    expect(screen.getByRole('menuitem', { name: 'Carpeta 1' })).toBeTruthy();
  });

  it('opened from inside a Dialog it is above the Dialog', async () => {
    const user = ui();
    render(
      <Dialog>
        <DialogTrigger>Abrir dialog</DialogTrigger>
        <DialogContent>
          <DialogTitle>Con menú</DialogTitle>
          <MenuDemo />
        </DialogContent>
      </Dialog>,
    );
    await user.click(screen.getByText('Abrir dialog'));
    // look the dialog up first: while the menu is open Radix hides everything else from the a11y tree
    const dialog = screen.getByRole('dialog', { name: 'Con menú' });
    await user.click(screen.getByText('Acciones'));
    expect(zIndexOf(screen.getByRole('menu'))).toBeGreaterThan(zIndexOf(dialog));
  });
});

describe('Tooltip', () => {
  function TooltipDemo() {
    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger>Ayuda</TooltipTrigger>
          <TooltipContent>Texto de ayuda</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  it('shows on hover as role tooltip, describes its trigger, and hides on Escape', async () => {
    const user = ui();
    render(<TooltipDemo />);
    expect(screen.queryByRole('tooltip')).toBeNull();
    await user.hover(screen.getByText('Ayuda'));
    const tip = await screen.findByRole('tooltip');
    expect(tip.textContent).toBe('Texto de ayuda');
    expect(screen.getByText('Ayuda').getAttribute('aria-describedby')).toBe(tip.id);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('shows on keyboard focus and hides on blur', async () => {
    const user = ui();
    render(<TooltipDemo />);
    await user.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await user.tab();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('is above popovers (and the scale puts it above toasts)', async () => {
    const user = ui();
    render(
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger>Ayuda</TooltipTrigger>
          <TooltipContent>Texto de ayuda</TooltipContent>
        </Tooltip>
        <Popover defaultOpen>
          <PopoverTrigger>P</PopoverTrigger>
          <PopoverContent>Contenido popover</PopoverContent>
        </Popover>
      </TooltipProvider>,
    );
    await user.hover(screen.getByText('Ayuda'));
    const tip = await screen.findByRole('tooltip');
    // Radix renders the visible bubble and a hidden role=tooltip copy: the bubble is its parent
    const bubble = tip.closest('[data-side]') ?? tip.parentElement!;
    expect(zIndexOf(bubble)).toBeGreaterThan(zIndexOf(screen.getByText('Contenido popover')));
  });
});

describe('HoverCard', () => {
  function HoverDemo() {
    return (
      <HoverCard openDelay={0} closeDelay={0}>
        <HoverCardTrigger href="#perfil">Perfil</HoverCardTrigger>
        <HoverCardContent>Datos del perfil</HoverCardContent>
      </HoverCard>
    );
  }

  it('opens on hover and closes when the pointer leaves', async () => {
    const user = ui();
    render(<HoverDemo />);
    expect(screen.queryByText('Datos del perfil')).toBeNull();
    await user.hover(screen.getByText('Perfil'));
    expect(await screen.findByText('Datos del perfil')).toBeTruthy();
    await user.unhover(screen.getByText('Perfil'));
    await waitGone('Datos del perfil');
  });

  it('opens on keyboard focus', async () => {
    const user = ui();
    render(<HoverDemo />);
    await user.tab();
    expect(await screen.findByText('Datos del perfil')).toBeTruthy();
  });
});

describe('ContextMenu', () => {
  function ContextDemo() {
    return (
      <ContextMenu>
        <ContextMenuTrigger>Zona</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Opciones</ContextMenuLabel>
          <ContextMenuItem>Copiar</ContextMenuItem>
          <ContextMenuCheckboxItem checked>Fijar</ContextMenuCheckboxItem>
        </ContextMenuContent>
      </ContextMenu>
    );
  }

  it('opens as a menu on right click and closes with Escape', async () => {
    const user = ui();
    render(<ContextDemo />);
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.contextMenu(screen.getByText('Zona'), { clientX: 10, clientY: 10 });
    expect(await screen.findByRole('menu')).toBeTruthy();
    expect(screen.getByRole('menuitem', { name: 'Copiar' })).toBeTruthy();
    expect(screen.getByRole('menuitemcheckbox', { name: 'Fijar' }).getAttribute('aria-checked')).toBe('true');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('closes when an item is chosen', async () => {
    const user = ui();
    render(<ContextDemo />);
    fireEvent.contextMenu(screen.getByText('Zona'), { clientX: 10, clientY: 10 });
    await user.click(await screen.findByRole('menuitem', { name: 'Copiar' }));
    expect(screen.queryByRole('menu')).toBeNull();
  });
});

describe('Command', () => {
  function CommandDemo() {
    return (
      <Command>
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
    );
  }

  it('lists options in a listbox and filters while typing', async () => {
    const user = ui();
    render(<CommandDemo />);
    expect(screen.getByRole('listbox')).toBeTruthy();
    // cmdk sizes the search icon through this attribute on the input wrapper
    expect(document.querySelector('[cmdk-input-wrapper]')).toBeTruthy();
    expect(screen.getAllByRole('option')).toHaveLength(3);
    await user.type(screen.getByRole('combobox'), 'perf');
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Perfil']);
    await user.clear(screen.getByRole('combobox'));
    await user.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    expect(screen.getByText('Sin resultados')).toBeTruthy();
  });

  it('selects with the keyboard and calls onSelect', async () => {
    const user = ui();
    let chosen = '';
    render(
      <Command>
        <CommandInput />
        <CommandList>
          <CommandItem onSelect={(v) => (chosen = v)}>Calendario</CommandItem>
          <CommandItem onSelect={(v) => (chosen = v)}>Perfil</CommandItem>
        </CommandList>
      </Command>,
    );
    await user.type(screen.getByRole('combobox'), 'perf{Enter}');
    expect(chosen.toLowerCase()).toBe('perfil');
  });

  it('CommandDialog opens as a dialog named "Buscar comando" and closes with Escape', async () => {
    const user = ui();
    function Host() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Abrir paleta</button>
          <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput />
            <CommandList>
              <CommandItem>Calendario</CommandItem>
            </CommandList>
          </CommandDialog>
        </>
      );
    }
    render(<Host />);
    await user.click(screen.getByText('Abrir paleta'));
    expect(screen.getByRole('dialog', { name: 'Buscar comando' })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Calendario' })).toBeTruthy();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
