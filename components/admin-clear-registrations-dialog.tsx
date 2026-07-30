"use client";

import { AdminConfirmActionDialog } from "@/components/admin-confirm-action-dialog";
import { CLEAR_ALL_REGISTRATIONS_CONFIRMATION } from "@/lib/admin-actions";

export function AdminClearRegistrationsDialog() {
  return (
    <AdminConfirmActionDialog
      confirmationInputId="clear-registrations-confirmation"
      confirmationPhrase={CLEAR_ALL_REGISTRATIONS_CONFIRMATION}
      confirmButtonLabel="Permanently Clear Data"
      description={
        <>
          This will permanently remove all registrations from MongoDB. Type{" "}
          <span className="font-medium text-foreground">
            {CLEAR_ALL_REGISTRATIONS_CONFIRMATION}
          </span>{" "}
          to confirm.
        </>
      }
      endpoint="/api/admin/clear-data"
      getSuccessMessage={(payload) =>
        `Cleared ${Number(payload.deletedRegistrations ?? 0)} registrations.`
      }
      title="Clear all registrations"
      triggerClassName="h-10 w-full md:w-auto"
      triggerLabel="Clear All Records"
    />
  );
}
