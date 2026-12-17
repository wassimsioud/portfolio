import { Download } from "lucide-react";
import { site } from "@/data/site";
import { buttonClasses } from "./button";

interface CvButtonProps {
  available: boolean;
  label: string;
  unavailableLabel: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Download link for the CV. While /public/cv/wassim-sioud-cv.pdf is missing,
 * renders a disabled control instead of a link that would 404.
 */
export function CvButton({
  available,
  label,
  unavailableLabel,
  variant = "secondary",
  size = "md",
  className,
}: CvButtonProps) {
  const classes = buttonClasses(variant, size, className);

  if (!available) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title={unavailableLabel}
        className={buttonClasses(
          variant,
          size,
          `${className ?? ""} cursor-not-allowed aria-disabled:pointer-events-auto`,
        )}
      >
        <Download className="size-4" aria-hidden="true" />
        {label}
        <span className="sr-only"> — {unavailableLabel}</span>
      </span>
    );
  }

  return (
    <a href={site.cvPath} download className={classes}>
      <Download className="size-4" aria-hidden="true" />
      {label}
    </a>
  );
}
