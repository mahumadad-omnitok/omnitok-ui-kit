// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../src/overlays';
import { installDomPolyfills, useKitCss, zIndexOf } from './helpers/dom';

installDomPolyfills();
useKitCss('z-overlay z-modal z-sticky');

const ui = () => userEvent.setup();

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
