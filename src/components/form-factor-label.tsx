import { MonitorIcon, SmartphoneIcon } from "lucide-react";

import { formatFormFactor, type CruxFormFactor } from "@/lib/crux";

export function FormFactorLabel({
  formFactor,
}: {
  formFactor: CruxFormFactor;
}) {
  const Icon = formFactor === "PHONE" ? SmartphoneIcon : MonitorIcon;

  return (
    <span className="inline-flex items-center gap-2">
      <Icon aria-hidden className="size-5 text-muted-foreground" />
      {formatFormFactor(formFactor)}
    </span>
  );
}
