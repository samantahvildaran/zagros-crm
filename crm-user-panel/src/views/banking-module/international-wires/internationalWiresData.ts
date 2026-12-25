export interface WireDetails {
  name: string;
  swift: string;
  iban: string;
  send: string;
  receive: string;
  rate: string;
  status: string;
}

export interface WireSecondaryAction {
  icon: string;
  label: string;
}

export type WireFooter =
  | {
      variant: "status";
      rate: string;
      badgeClass: string;
      badgeIcon: string;
      badgeText: string;
      sentText: string;
    }
  | {
      variant: "hold";
      holdText: string;
      subtext: string;
    };

export interface WireCard {
  id: string;
  status: "completed" | "hold" | "processing";
  currency: "eur" | "gbp" | "hkd" | "sek" | "aed" | "jpy";
  search: string;
  cardVariantClass: string;
  countryCode: string;
  countryBadgeClass: string;
  pairText: string;
  pairTextClass: string;
  headerIconClass: string;
  name: string;
  subtitle: string;
  subtitleClass: string;
  amountsWrapClass: string;
  amountLabelClass: string;
  sendAmount: string;
  receiveAmount: string;
  dropdownToggleClass: string;
  secondaryAction: WireSecondaryAction;
  showRepeatWire: boolean;
  footer: WireFooter;
  details: WireDetails;
}

export const WIRE_CARDS: WireCard[] = [
  {
    id: "wire-berlin-distribution",
    status: "completed",
    currency: "eur",
    search: "berlin distribution gmbh deutdeff eur germany",
    cardVariantClass: "premium-card premium-card--onyx",
    countryCode: "DE",
    countryBadgeClass:
      "grid place-items-center size-6 rounded-full text-[9.5px] font-bold u-background-rgb-255-255-255-0-14",
    pairText: "USD → EUR",
    pairTextClass: "text-[10.5px] font-semibold uppercase tracking-[0.1em] u-opacity-0-75",
    headerIconClass: "icon-globe text-[14px] u-opacity-0-6",
    name: "Berlin Distribution GmbH",
    subtitle: "SWIFT DEUTDEFF · IBAN ···· 4821",
    subtitleClass: "relative text-[10.5px] mt-1 u-opacity-0-6",
    amountsWrapClass: "relative flex items-end justify-between mt-4 pt-3 u-border-top-1px-solid-rgba-255-255-255-0-1",
    amountLabelClass: "text-[8.5px] uppercase tracking-[0.12em] u-opacity-0-5",
    sendAmount: "$42,300.00",
    receiveAmount: "€38,850.00",
    dropdownToggleClass: "hs-dropdown-toggle grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-14",
    secondaryAction: { icon: "icon-download", label: "Download Receipt" },
    showRepeatWire: true,
    footer: {
      variant: "status",
      rate: "1 USD = 0.9184 EUR",
      badgeClass: "badge-soft badge-success !text-[10px]",
      badgeIcon: "icon-check text-[9px]",
      badgeText: "Completed",
      sentText: "Sent Jul 21, 2026",
    },
    details: {
      name: "Berlin Distribution GmbH",
      swift: "DEUTDEFF",
      iban: "···· 4821",
      send: "$42,300.00",
      receive: "€38,850.00",
      rate: "1 USD = 0.9184 EUR",
      status: "Completed · Jul 21, 2026",
    },
  },
  {
    id: "wire-global-freight-partners",
    status: "hold",
    currency: "gbp",
    search: "global freight partners barcgb22 gbp united kingdom",
    cardVariantClass: "premium-card premium-card--hold",
    countryCode: "GB",
    countryBadgeClass:
      "grid place-items-center size-6 rounded-full text-[9.5px] font-bold u-background-color-warning-100_color-color-warning-700",
    pairText: "USD → GBP",
    pairTextClass: "text-[10.5px] font-semibold uppercase tracking-[0.1em] u-color-color-warning-600",
    headerIconClass: "icon-shield-alert text-[14px] u-color-color-warning-600",
    name: "Global Freight Partners",
    subtitle: "SWIFT BARCGB22 · IBAN ···· 7734",
    subtitleClass: "relative text-[10.5px] mt-1 text-tertiary",
    amountsWrapClass: "relative flex items-end justify-between mt-4 pt-3 border-t border-subtle",
    amountLabelClass: "text-[8.5px] uppercase tracking-[0.12em] text-tertiary",
    sendAmount: "$27,500.00",
    receiveAmount: "£21,725.00",
    dropdownToggleClass: "hs-dropdown-toggle grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-5",
    secondaryAction: { icon: "icon-file-text", label: "View Compliance Note" },
    showRepeatWire: false,
    footer: {
      variant: "hold",
      holdText: "On hold — sanctions screening in progress",
      subtext: "1 USD = 0.79 GBP · Submitted Jul 20, 2026",
    },
    details: {
      name: "Global Freight Partners",
      swift: "BARCGB22",
      iban: "···· 7734",
      send: "$27,500.00",
      receive: "£21,725.00",
      rate: "1 USD = 0.79 GBP",
      status: "Awaiting Compliance · Jul 20, 2026",
    },
  },
  {
    id: "wire-kowloon-textiles",
    status: "processing",
    currency: "hkd",
    search: "kowloon textiles ltd hsbchkhh hkd hong kong",
    cardVariantClass: "premium-card premium-card--navy",
    countryCode: "HK",
    countryBadgeClass:
      "grid place-items-center size-6 rounded-full text-[9.5px] font-bold u-background-rgb-255-255-255-0-14",
    pairText: "USD → HKD",
    pairTextClass: "text-[10.5px] font-semibold uppercase tracking-[0.1em] u-opacity-0-75",
    headerIconClass: "icon-globe text-[14px] u-opacity-0-6",
    name: "Kowloon Textiles Ltd",
    subtitle: "SWIFT HSBCHKHH · IBAN ···· 3390",
    subtitleClass: "relative text-[10.5px] mt-1 u-opacity-0-6",
    amountsWrapClass: "relative flex items-end justify-between mt-4 pt-3 u-border-top-1px-solid-rgba-255-255-255-0-1",
    amountLabelClass: "text-[8.5px] uppercase tracking-[0.12em] u-opacity-0-5",
    sendAmount: "$18,600.00",
    receiveAmount: "HK$145,308.00",
    dropdownToggleClass: "hs-dropdown-toggle grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-12",
    secondaryAction: { icon: "icon-download", label: "Download Receipt" },
    showRepeatWire: false,
    footer: {
      variant: "status",
      rate: "1 USD = 7.8123 HKD",
      badgeClass: "badge-soft badge-info !text-[10px]",
      badgeIcon: "icon-loader-circle text-[9px]",
      badgeText: "Processing",
      sentText: "Sent Jul 21, 2026",
    },
    details: {
      name: "Kowloon Textiles Ltd",
      swift: "HSBCHKHH",
      iban: "···· 3390",
      send: "$18,600.00",
      receive: "HK$145,308.00",
      rate: "1 USD = 7.8123 HKD",
      status: "Processing · Jul 21, 2026",
    },
  },
  {
    id: "wire-nordic-components",
    status: "completed",
    currency: "sek",
    search: "nordic components ab ndeasess sek sweden",
    cardVariantClass: "premium-card premium-card--emerald",
    countryCode: "SE",
    countryBadgeClass:
      "grid place-items-center size-6 rounded-full text-[9.5px] font-bold u-background-rgb-255-255-255-0-14",
    pairText: "USD → SEK",
    pairTextClass: "text-[10.5px] font-semibold uppercase tracking-[0.1em] u-opacity-0-75",
    headerIconClass: "icon-globe text-[14px] u-opacity-0-6",
    name: "Nordic Components AB",
    subtitle: "SWIFT NDEASESS · IBAN ···· 2016",
    subtitleClass: "relative text-[10.5px] mt-1 u-opacity-0-6",
    amountsWrapClass: "relative flex items-end justify-between mt-4 pt-3 u-border-top-1px-solid-rgba-255-255-255-0-1",
    amountLabelClass: "text-[8.5px] uppercase tracking-[0.12em] u-opacity-0-5",
    sendAmount: "$9,840.00",
    receiveAmount: "SEK 103,320.00",
    dropdownToggleClass: "hs-dropdown-toggle grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-12",
    secondaryAction: { icon: "icon-download", label: "Download Receipt" },
    showRepeatWire: true,
    footer: {
      variant: "status",
      rate: "1 USD = 10.50 SEK",
      badgeClass: "badge-soft badge-success !text-[10px]",
      badgeIcon: "icon-check text-[9px]",
      badgeText: "Completed",
      sentText: "Sent Jul 18, 2026",
    },
    details: {
      name: "Nordic Components AB",
      swift: "NDEASESS",
      iban: "···· 2016",
      send: "$9,840.00",
      receive: "SEK 103,320.00",
      rate: "1 USD = 10.50 SEK",
      status: "Completed · Jul 18, 2026",
    },
  },
  {
    id: "wire-al-fahad-trading",
    status: "processing",
    currency: "aed",
    search: "al fahad trading llc ebilaead aed uae",
    cardVariantClass: "premium-card premium-card--amber",
    countryCode: "AE",
    countryBadgeClass:
      "grid place-items-center size-6 rounded-full text-[9.5px] font-bold u-background-rgb-255-255-255-0-14",
    pairText: "USD → AED",
    pairTextClass: "text-[10.5px] font-semibold uppercase tracking-[0.1em] u-opacity-0-75",
    headerIconClass: "icon-globe text-[14px] u-opacity-0-6",
    name: "Al Fahad Trading LLC",
    subtitle: "SWIFT EBILAEAD · IBAN ···· 5541",
    subtitleClass: "relative text-[10.5px] mt-1 u-opacity-0-6",
    amountsWrapClass: "relative flex items-end justify-between mt-4 pt-3 u-border-top-1px-solid-rgba-255-255-255-0-1",
    amountLabelClass: "text-[8.5px] uppercase tracking-[0.12em] u-opacity-0-5",
    sendAmount: "$61,200.00",
    receiveAmount: "AED 224,808.00",
    dropdownToggleClass: "hs-dropdown-toggle grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-12",
    secondaryAction: { icon: "icon-download", label: "Download Receipt" },
    showRepeatWire: false,
    footer: {
      variant: "status",
      rate: "1 USD = 3.6725 AED",
      badgeClass: "badge-soft badge-info !text-[10px]",
      badgeIcon: "icon-loader-circle text-[9px]",
      badgeText: "Processing",
      sentText: "Sent Jul 22, 2026",
    },
    details: {
      name: "Al Fahad Trading LLC",
      swift: "EBILAEAD",
      iban: "···· 5541",
      send: "$61,200.00",
      receive: "AED 224,808.00",
      rate: "1 USD = 3.6725 AED",
      status: "Processing · Jul 22, 2026",
    },
  },
  {
    id: "wire-meridian-robotics",
    status: "completed",
    currency: "jpy",
    search: "meridian robotics kk smbcjpjt jpy japan",
    cardVariantClass: "premium-card premium-card--plum",
    countryCode: "JP",
    countryBadgeClass:
      "grid place-items-center size-6 rounded-full text-[9.5px] font-bold u-background-rgb-255-255-255-0-14",
    pairText: "USD → JPY",
    pairTextClass: "text-[10.5px] font-semibold uppercase tracking-[0.1em] u-opacity-0-75",
    headerIconClass: "icon-globe text-[14px] u-opacity-0-6",
    name: "Meridian Robotics KK",
    subtitle: "SWIFT SMBCJPJT · IBAN ···· 9027",
    subtitleClass: "relative text-[10.5px] mt-1 u-opacity-0-6",
    amountsWrapClass: "relative flex items-end justify-between mt-4 pt-3 u-border-top-1px-solid-rgba-255-255-255-0-1",
    amountLabelClass: "text-[8.5px] uppercase tracking-[0.12em] u-opacity-0-5",
    sendAmount: "$33,000.00",
    receiveAmount: "¥5,082,000",
    dropdownToggleClass: "hs-dropdown-toggle grid place-items-center size-7 rounded-lg u-background-rgb-255-255-255-0-12",
    secondaryAction: { icon: "icon-download", label: "Download Receipt" },
    showRepeatWire: true,
    footer: {
      variant: "status",
      rate: "1 USD = 154.00 JPY",
      badgeClass: "badge-soft badge-success !text-[10px]",
      badgeIcon: "icon-check text-[9px]",
      badgeText: "Completed",
      sentText: "Sent Jul 16, 2026",
    },
    details: {
      name: "Meridian Robotics KK",
      swift: "SMBCJPJT",
      iban: "···· 9027",
      send: "$33,000.00",
      receive: "¥5,082,000",
      rate: "1 USD = 154.00 JPY",
      status: "Completed · Jul 16, 2026",
    },
  },
];
