/* Everything on the Shipdit site comes from this file.

   HIDE SOMETHING:   change  hidden: false  to  hidden: true
   SHOW IT AGAIN:    change it back to  hidden: false
   TAKE OFF THE UNDER CONSTRUCTION TAPE:  change  building: true  to  building: false

   WHAT THE BOAT SAYS ABOUT IT:  the  boat:  line

   This file is public. Anyone can read it, even the hidden entries,
   so leave out anything that should stay a secret. */

const GAMES = [
  {
    name: "SYNERGON",
    boat: "SYNERGON! Your mech does the fighting, you do the scheming. I'd be a great mech.",
    hidden: false,
    building: true,
    link: "https://shipdit.github.io/SYNERGON/",
    image: "img/synergon.webp",
    text: "Your mech fights by itself. You pick its upgrades. Stack synergies, unlock a whole hangar of pilots, and see how long your build survives.",
    status: "Playable now, with new pilots on the way",
    button: "Play SYNERGON"
  },
  {
    name: "BREAKPOINT",
    boat: "BREAKPOINT: if you can see it, you can smash it. It's bloody, so grown-up sailors only, and bring a computer.",
    hidden: false,
    building: true,
    link: "https://shipdit.github.io/BREAKPOINT/",
    image: "img/breakpoint.webp",
    text: "A physics sandbox shooter where everything breaks. Every tool and weapon, no rules, nothing to lose. Made for a computer, and it's bloody.",
    status: "Playable now, changing all the time",
    button: "Play BREAKPOINT"
  },
  {
    name: "Gridiron Tactics",
    boat: "Gridiron Tactics: robot football with dice. It still needs some love, but so do I.",
    hidden: false,
    building: true,
    link: "https://shipdit.github.io/GRIDIRON-TACTICS/",
    image: "img/gridiron.webp",
    text: "Football in the Underground Robot League. Build the roster. Call the play. Let the dice decide.",
    status: "Early version that still needs some love",
    button: "Play Gridiron Tactics"
  },
  {
    name: "EXODUS: HORIZON",
    hidden: true,
    building: true,
    link: "https://github.com/shipdit/exodus-horizon",
    image: "",
    text: "A sidescrolling mech-crawler. Burst, glide and battle for distance.",
    status: "No playable site yet",
    button: "See the code"
  }
];

const APPLICATIONS = [
  {
    name: "The Ledger of Influence",
    boat: "The Ledger maps who's connected to whom, with sources. Follow one thread and lose an hour.",
    hidden: false,
    building: true,
    link: "https://shipdit.github.io/ledger-of-influence/",
    image: "img/ledger.webp",
    wordmark: "The Ledger <i>of Influence</i>",
    text: "Who is connected to whom, and how. An interactive map of thousands of people and organizations, where every tie cites a source.",
    status: "Live, and still growing",
    button: "Open the Ledger"
  }
];

const SOCIALS = [
  { name: "Twitch",    handle: "shipdit_",   link: "https://www.twitch.tv/shipdit_",       hidden: false },
  { name: "YouTube",   handle: "Shipdit_",   link: "https://www.youtube.com/@Shipdit_1",   hidden: false },
  { name: "X",         handle: "@shipdit_",  link: "https://x.com/shipdit_",               hidden: false },
  { name: "Instagram", handle: "@shipdit_",  link: "https://www.instagram.com/shipdit_/",  hidden: false },
  { name: "GitHub",    handle: "shipdit",    link: "https://github.com/shipdit",           hidden: false }
];
