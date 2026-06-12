"use client";

import { FormDialog } from "@/components/forms/FormDialog";
import { reservationFormFields } from "@/lib/form-configs";

export function ReservationFormDialog({ open, onOpenChange, title = "New Reservation", onSubmit }) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description="Create a reservation with guest details, stay dates, and advance payment"
      fields={reservationFormFields}
      submitLabel="Create Reservation"
      onSubmit={onSubmit}
    />
  );
}
