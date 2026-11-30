/* Single source of truth for the Hero main-window mockup: the
   contact list. Imported by Mockup.astro (as data) and
   AppMainWindow.astro (as the Contact type) — edit names, statuses
   and avatars here, not in the components. */

const A = "images/lmc-ui";
const F = "images/lmc-fluent";

export interface Contact {
  name: string;
  statusIcon?: string;
  avatar?: string;
}

export const CONTACTS: Contact[] = [
  { name: "Bob", avatar: `${A}/avatar-10.png` },
  { name: "James Smith", avatar: `${A}/avatar-8.png` },
  { name: "Maria Garcia", avatar: `${A}/avatar-1.png` },
  { name: "Robert Johnson", avatar: `${A}/avatar-2.png` },
  { name: "Linda Brown", avatar: `${A}/avatar-6.png` },
  { name: "Michael Davis", statusIcon: `${F}/status.away.svg`, avatar: `${A}/avatar-3.png` },
  { name: "Sarah Miller", statusIcon: `${F}/status.busy.svg`, avatar: `${A}/avatar-7.png` },
  { name: "David Wilson", statusIcon: `${F}/status.offline.svg`, avatar: `${A}/avatar-9.png` },
];
