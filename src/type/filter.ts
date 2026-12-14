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

export type FilterType = "category" | "platform";

export interface FilterOption {
  name: string;
  slug: string;
  type: FilterType;
}

export interface FilterButtonProps {
    name: string;
    slug: string;
    aliases?: string[];
    filterType?: FilterType;
    active?: boolean;
    className?: string;
}

export interface FilterCarouselProps {
    label?: string;
    className?: string;
}
