import { Button } from "@halmahera/ui/components/button";

import type { Locale, Localized } from "@/i18n/locales";

import { contactEmail } from "@/lib/contact";

/** The text of each booking button. It is also the subject of the email. */
export const bookingLabels: Localized<string> = { en: "Book a call", id: "Jadwalkan diskusi" };

export function BookingButton({
  locale,
  size,
}: {
  locale: Locale;
  size?: React.ComponentProps<typeof Button>["size"];
}) {
  const label = bookingLabels[locale];
  const link = `mailto:${contactEmail}?subject=${encodeURIComponent(label)}`;

  return (
    <Button size={size} nativeButton={false} render={<a href={link} />}>
      {label}
    </Button>
  );
}
