/* Everything on the Shipdit site comes from this file.

   HIDE SOMETHING:   change  hidden: false  to  hidden: true
   SHOW IT AGAIN:    change it back to  hidden: false
   TAKE OFF THE UNDER CONSTRUCTION TAPE:  change  building: true  to  building: false
   SHOW THE MATURE AUDIENCE WARNING:      mature: true

   computerOnly: true takes the Play button off phones.
   News, the schedule, Discord and the other extras are in extras.js.

   WHAT THE BOAT SAYS ABOUT IT:  the  boat:  line

   This file is public. Anyone can read it, even the hidden entries,
   so leave out anything that should stay a secret. */

const GAMES = [
  {
    name: "SYNERGON",
    boat: "In SYNERGON, your mech fights on its own and you choose its upgrades.",
    hidden: false,
    building: true,
    mature: false,
    link: "https://shipdit.github.io/SYNERGON/",
    image: "img/synergon.webp",
    text: "Your mech fights on its own, and you choose its upgrades. Combine upgrades that work well together, unlock new pilots, and survive as long as you can.",
    clip: "media/synergon.mp4",
    page: "synergon.html",
    works: ["Best on a computer"],
    status: "Playable now. New pilots are still being added.",
    button: "Play SYNERGON"
  },
  {
    name: "BREAKPOINT",
    boat: "BREAKPOINT is a 2D shooter with destructible levels. It's for mature audiences, and you'll need a computer.",
    hidden: false,
    building: true,
    mature: true,
    link: "https://shipdit.github.io/BREAKPOINT/",
    image: "img/breakpoint.webp",
    text: "A 2D physics shooter with destructible levels. Play the campaign, fight through endless rooms or waves of enemies, or try out every weapon in the sandbox.",
    clip: "media/breakpoint.mp4",
    page: "breakpoint.html",
    works: ["Computer only", "Keyboard and mouse"],
    computerOnly: true,
    status: "Playable now. Updated often.",
    button: "Play BREAKPOINT"
  },
  {
    name: "Gridiron Tactics",
    boat: "Gridiron Tactics is turn-based robot football. You call the plays, and dice rolls settle each matchup.",
    hidden: false,
    building: true,
    mature: false,
    link: "https://shipdit.github.io/GRIDIRON-TACTICS/",
    image: "img/gridiron.webp",
    text: "Turn-based football with robot teams. Build a roster, read the other team's formation, and call the play. Dice rolls settle each matchup, and the first touchdown wins.",
    clip: "media/gridiron.mp4",
    page: "gridiron.html",
    works: ["Best on a computer"],
    status: "Playable now. Early version.",
    button: "Play Gridiron Tactics"
  },
  {
    name: "EXODUS: HORIZON",
    hidden: true,
    building: true,
    mature: false,
    link: "",
    image: "",
    text: "A side-scrolling mech game.",
    status: "Not playable yet.",
    button: "See the code"
  }
];

const APPLICATIONS = [
  {
    name: "The Ledger of Influence",
    boat: "The Ledger of Influence is a map of how people and organizations are connected, with sources.",
    hidden: false,
    building: true,
    mature: false,
    link: "https://shipdit.github.io/ledger-of-influence/",
    image: "img/ledger.webp",
    wordmark: "The Ledger <i>of Influence</i>",
    text: "An interactive map of how thousands of people and organizations are connected. Every connection cites its source.",
    status: "Live. New entries are still being added.",
    button: "Open the Ledger"
  }
];

const SOCIALS = [
  { name: "Twitch",    handle: "shipdit_",   link: "https://www.twitch.tv/shipdit_",       hidden: false },
  { name: "YouTube",   handle: "Shipdit_",   link: "https://www.youtube.com/@Shipdit_1",   hidden: false },
  { name: "X",         handle: "@shipdit_",  link: "https://x.com/shipdit_",               hidden: false }
];
