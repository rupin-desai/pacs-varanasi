"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type AdminConfirmActionDialogProps = {
  triggerLabel: string;
  title: string;
  description: React.ReactNode;
  confirmationPhrase: string;
  confirmationInputId: string;
  endpoint: string;
  method?: "POST" | "DELETE";
  confirmButtonLabel: string;
  triggerVariant?: React.ComponentProps<typeof Button>["variant"];
  confirmButtonVariant?: React.ComponentProps<typeof Button>["variant"];
  triggerSize?: React.ComponentProps<typeof Button>["size"];
  triggerClassName?: string;
  body?: Record<string, unknown>;
  getSuccessMessage?: (payload: {
    ok?: boolean;
    error?: string;
    [key: string]: unknown;
  }) => string | null;
};

export function AdminConfirmActionDialog({
  triggerLabel,
  title,
  description,
  confirmationPhrase,
  confirmationInputId,
  endpoint,
  method = "POST",
  confirmButtonLabel,
  triggerVariant = "destructive",
  confirmButtonVariant = "destructive",
  triggerSize = "default",
  triggerClassName,
  body,
  getSuccessMessage,
}: AdminConfirmActionDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const canConfirm = confirmationText.trim() === confirmationPhrase;

  async function handleConfirmAction() {
    setSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          confirmationText,
          ...(body ?? {}),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        [key: string]: unknown;
      };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error ?? "Unable to complete this action right now.");
      }

      setSuccessMessage(getSuccessMessage?.(payload) ?? null);
      setConfirmationText("");
      setOpen(false);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to complete this action right now."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={successMessage ? "space-y-3" : undefined}>
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);

          if (!nextOpen) {
            setConfirmationText("");
            setErrorMessage(null);
          }
        }}
      >
        <DialogTrigger asChild>
          <Button
            className={triggerClassName}
            size={triggerSize}
            variant={triggerVariant}
          >
            {triggerLabel}
          </Button>
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor={confirmationInputId}>
              Confirmation text
            </label>
            <Input
              id={confirmationInputId}
              autoComplete="off"
              placeholder={confirmationPhrase}
              value={confirmationText}
              onChange={(event) => setConfirmationText(event.target.value)}
            />
            {errorMessage ? (
              <p className="text-sm text-destructive">{errorMessage}</p>
            ) : null}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              className="w-full sm:w-auto"
              disabled={!canConfirm || submitting}
              type="button"
              variant={confirmButtonVariant}
              onClick={handleConfirmAction}
            >
              {submitting ? "Processing..." : confirmButtonLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {successMessage ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {successMessage}
        </div>
      ) : null}
    </div>
  );
}
