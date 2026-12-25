import { ROUTES } from "./routePaths";

export const EXPLORE_NAV_ITEMS = [
  { key: "development", to: ROUTES.development, index: "01" },
  { key: "robotics", to: ROUTES.robotics, index: "02" },
  { key: "embedded", to: ROUTES.embedded, index: "03" },
  { key: "teaching", to: ROUTES.teaching, index: "04" },
  { key: "creative", to: ROUTES.creative, index: "05" },
];

export const FOOTER_NAV_ITEMS = [
  { key: "home", to: ROUTES.home, isDiscipline: false },
  { key: "about", to: ROUTES.about, isDiscipline: false },
  { key: "development", to: ROUTES.development, isDiscipline: true },
  { key: "robotics", to: ROUTES.robotics, isDiscipline: true },
  { key: "embedded", to: ROUTES.embedded, isDiscipline: true },
  { key: "teaching", to: ROUTES.teaching, isDiscipline: true },
  { key: "creative", to: ROUTES.creative, isDiscipline: true },
  { key: "contact", to: ROUTES.contact, isDiscipline: false },
];
