import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { buttonBase, buttonVariants, buttonSizes } from "./button-styles";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: React.ReactNode | false;
  className?: string;
  external?: boolean;
}

const defaultIcon = (
  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
);

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  external,
}: CTAButtonProps) {
  const resolvedIcon = icon === undefined ? defaultIcon : icon;
  const classes = cn("group", buttonBase, buttonVariants[variant], buttonSizes[size], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {resolvedIcon || null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {resolvedIcon || null}
    </Link>
  );
}
