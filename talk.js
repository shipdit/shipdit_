/* Everything the boat says lives here. Edit any line you like.
   He is a scripted toy: what visitors type is matched on their own device and is never sent or saved.
   He never shares personal information. Keep it that way: put nothing private in this file, it is public. */

const TALK = {
  welcome: ["Ahoy! Welcome aboard. I'm Shipdit. Poke me, throw me, or ask me something."],
  back: ["You came back! I told the poop you would."],
  toot: ["TOOT!", "Toot toot!", "Excuse me. That was the horn.", "I have one note and I'm proud of it.", "HONK. Sorry. Inside horn.", "That one was in B flat. Probably."],
  tooMuch: ["Okay, okay! The whole harbor heard you.", "I'm all steam and no brakes right now.", "You really like that button. Same."],
  held: ["Whoa! Boats don't fly!", "Put me down! Or don't. Nice view.", "I can see my dock from here!"],
  thrown: ["Wheeeee!", "AGAIN!", "I regret nothing!", "Man overboard! Wait, that's me."],
  bonk: ["Bonk!", "Found the edge of the internet.", "Who put a wall in the ocean?"],
  poop: ["Hey! That's my first mate.", "He's not a mess. He's crew.", "Please don't squish the captain's assistant.", "He says hi. He always says hi."],
  chase: ["On it!", "I see it!", "Mine mine mine!", "Full steam ahead!"],
  caught: ["Got it!", "Nailed it.", "Best. Boat. Ever.", "Throw it again. Please. Please."],
  sleepy: ["zzz... just resting my anchor...", "zzz... tiny waves..."],
  wake: ["I'm up! I was guarding the site.", "Huh? Yes! Awake! Professional boat!"],

  privateInfo: ["Nope, that stays below deck. I don't share personal stuff about anyone, my captain included. Ask me about the games!",
    "Good try, sailor. Names, places and private details are off the map. The socials on this page are the way to say hi.",
    "First rule of the sea: don't hand personal info to strangers on the internet. I'm sticking to it."],
  theirInfo: "Whoa, keep that one in your pocket! It looks personal, so I covered it up. I don't save or send anything, but it's a good habit everywhere online.",
  password: "Never share a password, not even with a very handsome boat.",
  hardTimes: "I'm only a toy boat, so I can't help the way you deserve, but this matters more than any game here. Please tell someone you trust right now, or call your local emergency number or a crisis line. In the US you can call or text 988.",

  jokes: ["Why did the tugboat get promoted? It really pulled its weight.", "I tried to write a song about the ocean. It was a bit too deep.", "What do you call a boat that codes? A ship that ships.", "I asked the anchor for advice. It told me to settle down.", "My favorite letter? You'd think it's R, but my first love is the C."],
  facts: ["A tugboat can move a ship many times its size. It's mostly engine and attitude.", "Port is left and starboard is right. Port and left both have four letters. You're welcome.", "Octopuses have three hearts. I have one horn. We both do our best."],
  secret: ["Secret: grab me and throw me at a wall.", "Secret: poke my first mate. He's ticklish.", "Secret: let me sit still long enough and I'll fall asleep."],
  lost: ["That one sailed right over my smokestack. Try one of these?", "My brain is mostly boiler. I'm better at these.", "Hmm. I'm a small boat with small charts. Pick a heading?"],

  // words that wake each answer, and what he says
  answers: [
    { words: "hi hello hey ahoy yo sup howdy hiya", say: ["Ahoy, sailor! What are we doing today?", "Hey hey! Good to have you on deck."] },
    { words: "how feeling doing", need: 2, say: ["Buoyant! Thanks for asking.", "Afloat, which for a boat is the whole job."] },
    { words: "ai robot bot chatgpt claude sentient alive real human scripted", say: ["I'm a scripted toy boat. Big personality, small boiler. Every line I know was written ahead of time."] },
    { words: "safe safety save saving saved track tracking data cookies privacy listening record", say: ["What you type to me stays on your device. I don't save it or send it anywhere. Still, never tell a website more than it needs."] },
    { words: "thanks thank thx ty", say: ["Anytime! Tips accepted in toots.", "You're welcome, sailor."] },
    { words: "love cute adorable awesome cool amazing best", say: ["Stop it, my hull's going red. Redder.", "I'm telling the poop you said that."] },
    { words: "bye goodbye later cya goodnight", say: ["Fair winds! I'll be right here. I'm a website."] },
    { words: "poop poo turd crap", say: ["That's my first mate. Nobody asks how he got aboard. We just respect him.", "It's in the brand name if you squint."] },
    { words: "stupid dumb ugly hate suck sucks trash bad lame", say: ["Rough seas today, huh? I still like you.", "Noted. Filed under the anchor."] },
    { words: "stream streaming streams twitch live watch follow", say: ["The captain streams on Twitch as shipdit_. Go throw a follow overboard!"], go: "Twitch" },
    { words: "youtube video videos subscribe", say: ["There's a YouTube channel too. Mind the old clips, they've got barnacles."], go: "YouTube" },
    { words: "twitter tweet x", say: ["Short messages, big ocean. Shipdit is on X."], go: "X" },
    { words: "instagram insta ig photo photos", say: ["Pictures! I hope they got my good side. I only have good sides."], go: "Instagram" },
    { words: "github code repo source", say: ["The workshop is on GitHub. Watch your step, there's lumber."], go: "GitHub" },
    { words: "contact socials social reach dm message collab", say: ["Best way to reach the crew is through the socials on this page. Twitch is home port."], go: "Twitch" },
    { words: "construction progress unfinished done finished broken bug bugs", say: ["Everything here is still being built. If you find a loose plank, that's a feature with a splinter."] },
    { words: "shipdit site brand about", say: ["Shipdit is a little ship with big dreams: streams, browser games and applications, all built in the open."] },
    { words: "name", say: ["I'm Shipdit! Tugboat, greeter, professional floater."] }
  ]
};
