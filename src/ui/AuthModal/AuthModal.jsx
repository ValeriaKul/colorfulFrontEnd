import * as Dialog from "@radix-ui/react-dialog";

export default function AuthModal({ open, onOpenChange, children }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Overlay className="modal-overlay" />
      <Dialog.Content className="modal-content">
        {children}
        <Dialog.Close className="modal-close">×</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
}
