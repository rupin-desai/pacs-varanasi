"use client";

import { AdminConfirmActionDialog } from "@/components/admin-confirm-action-dialog";
import { DELETE_REGISTRATION_CONFIRMATION } from "@/lib/admin-actions";

type AdminDeleteRegistrationDialogProps = {
  registrationId: string;
  fullName: string;
  email: string;
};

export function AdminDeleteRegistrationDialog({
  registrationId,
  fullName,
  email,
}: AdminDeleteRegistrationDialogProps) {
  return (
    <AdminConfirmActionDialog
      confirmationInputId={`delete-registration-${registrationId}`}
      confirmationPhrase={DELETE_REGISTRATION_CONFIRMATION}
      confirmButtonLabel="Delete Registration"
      description={
        <>
          This will permanently remove the registration for{" "}
          <span className="font-medium text-foreground">
            {fullName} ({email})
          </span>
          . Type{" "}
          <span className="font-medium text-foreground">
            {DELETE_REGISTRATION_CONFIRMATION}
          </span>{" "}
          to confirm.
        </>
      }
      endpoint={`/api/admin/registrations/${registrationId}`}
      method="DELETE"
      title="Delete registration"
      triggerClassName="h-8 w-full sm:w-auto"
      triggerLabel="Delete"
      triggerSize="sm"
    />
  );
}
