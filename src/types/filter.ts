export type FilterPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export interface FilterCategoryCardProps {
  name: string;
  href: string;
  labelPosition?: FilterPosition;
  iconPosition?: FilterPosition;
  ariaLabel?: string;
}

export interface FilterNavItem {
  name: string;
  slug: string;
  icon: string;
  labelPosition?: FilterPosition;
  iconPosition?: FilterPosition;
}
