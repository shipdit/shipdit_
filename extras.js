/* The extra parts of the site. Each one hides itself while it's empty.

   NEWS:      add a line at the top. Newest first.
   NEXT:      upcoming releases. Each one disappears by itself once its time has passed.
   SCHEDULE:  add lines like { day: 5, time: "19:00", what: "Building games live" }
              day: 0 is Sunday, 1 Monday ... 6 Saturday. Times are US Central.
              Visitors see them in their own time zone.
   DISCORD, TIPS, BUGS:  paste the link between the quotes and the link shows up at the bottom of the page.
   VIDEO:     paste a YouTube video id to show it, like "dQw4w9WgXcQ".

   This file is public. Leave out anything private. */

const NEWS = [
  { date: "2026-12-31", on: "BREAKPOINT", text: "10 new campaign missions, including a beach landing and a giant ferris wheel you can drive. Cars also drive properly now." },
  { date: "2026-12-31", on: "SYNERGON",   text: "Version 9.3 adds the pilot L4-DD3R and the Hydrant Row stage." },
  { date: "2026-12-30", on: "BREAKPOINT", text: "Breach Point gets three new regions: the Heartland, the Carnival and the Castle. The sandbox gets 15 new maps." },
  { date: "2026-12-28", on: "SYNERGON",   text: "Version 9.2 adds the pilot BR-34CH." },
  { date: "2026-12-25", on: "SYNERGON",   text: "Version 9.1 adds the pilot TR4-P3R." },
  { date: "2026-12-15", on: "The Ledger of Influence", text: "New On this day tab, and a filter for ties backed by official records." }
];

const NEXT = [
  { at: "2027-01-03T08:00:00-06:00", on: "SYNERGON", title: "New pilot: 4ST-R0", text: "Comes to SYNERGON with a new stage, Lunar Outpost." },
  { at: "2027-01-06T08:00:00-06:00", on: "SYNERGON", title: "New pilot: R4T-CH3T", text: "Comes to SYNERGON with a new stage, The Rigging Loft." }
];

const SCHEDULE = [];
const DISCORD = "";
const TIPS = "";
const BUGS = "";
const VIDEO = "";

/* The How to play pages */
const GUIDES = {
  "SYNERGON": {
    shots: [["media/synergon-3.webp","A finished upgrade pair unlocks Carpet Bomb"],["media/synergon-1.webp","The mech fighting on Windmill Hill"],["media/synergon-5.webp","Choosing one of four upgrades"],["media/synergon-2.webp","Enemies closing in from both sides"],["media/synergon-4.webp","Unlocking Saturation Fire"]],
    how: ["Pick a mech and start a run. It moves, aims and shoots by itself.","Each time you level up, choose one upgrade.","Some upgrades pair up. Collect both halves to unlock a stronger effect called a synergy.","Earn cores during runs and spend them on new mechs and better specials."],
    keys: [["1 to 4","Choose an upgrade"],["R","Reroll the choices"],["Tab","Show your build"],["Esc","Pause"],["M","Mute"]],
    tips: ["A purple label on an upgrade card means it's part of a synergy.","The Synergy list on the right shows which half you still need.","You start with one free reroll. Save it for when none of the choices fit your build."]
  },
  "BREAKPOINT": {
    shots: [["media/breakpoint-1.webp","The Boilermaker boss in The Works"],["media/breakpoint-3.webp","The Bosun boss at The Waterfront"],["media/breakpoint-2.webp","The Avalanche boss in The High Pass"],["media/breakpoint-4.webp","The Overseer boss and its laser beams"],["media/breakpoint-5.webp","The Longshot boss in The Badlands"]],
    how: ["Pick a mode. Campaign has missions with a clear goal. Breach Point is an endless run through new rooms.","Waves and Stampede send enemies at you until you fall. Sandbox lets you try everything.","Walls, floors and buildings break, so you can make your own way through.","Set up your operator's look, abilities and weapons. They carry over to every mode."],
    keys: [["Mouse","Aim and shoot"],["Number keys","Switch weapons"],["C","Crouch, or slide while sprinting"],["G","Throw a grenade"]],
    note: "Controls on the main menu has the full list.",
    tips: ["A leg shot slows an enemy down. An arm shot makes them drop their gun.","In Breach Point, allies who die don't come back, so look after them.","Slide and jump in a row to build up speed."]
  },
  "Gridiron Tactics": {
    shots: [["media/gridiron-1.webp","A natural 20 in the middle of a play"],["media/gridiron-2.webp","Both teams lined up on 3rd and 2"],["media/gridiron-3.webp","Setting the lineup before kickoff"]],
    how: ["Pick one of 10 clubs and set your lineup.","Look at how the other team lines up, then pick a play card.","Snap the ball. The play runs by itself, and every matchup is a dice roll.","You get 4 downs to gain 4 spaces. The first touchdown wins the game."],
    keys: [["T","Scouting report"],["Space","Snap the ball"],["V","Review the dice rolls"],["D","Details"],["B","Follow the ball"],["Esc","Pause"]],
    tips: ["Each card lists the plays it's good against. Matching one gives your team +1 on its key rolls.","Players with the same training boost each other once enough of them are on the field.","Players get tired after 4 snaps in a row. Rest them on the bench for a drive."]
  }
};
