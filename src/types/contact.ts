export type ContactIconName = "mail" | "phone" | "map-pin";

export interface ContactInfoItem {
    label: string;
    value: string;
    href?: string;
    icon: ContactIconName;
}
