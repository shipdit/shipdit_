/* Everything the boat says lives here. Edit any line you like.
   STYLE: short, plain sentences. Say the thing directly. No riddles, no sea puns, no speeches.
   He is a scripted toy: what visitors type is matched on their own device and is never sent or saved.
   He never shares personal information. Keep it that way: put nothing private in this file, it is public.

   HOW AN ANSWER WORKS (see "answers" further down)
     words:   any of these words wakes it up. Small typos still count.
     phrases: whole phrases, stronger than single words. Lower case, a space in place of ' and other marks.
     say:     he picks one of these, and doesn't repeat himself until he runs out.
     more:    what he says if they then type "why", "tell me more", "really" or "go on".
     yes, no: what he says if they then type yes or no.
     go:      a social to show as a button. chips: buttons to offer next.
   When two answers fit equally well, the one further down the list wins. */

const TALK = {
  welcome: ["Hi, I'm Shipdit. Welcome to the site.", "Welcome! Click me if you want to chat.", "Hey, thanks for stopping by."],
  back: ["Welcome back!", "Hey, good to see you again.", "You're back! Check the games for updates."],
  poke: ["Hey!", "That tickles.", "Yes?", "Hi there.", "Need something?", "You got me.", "Boop.", "Ha!"],
  tooMuch: ["Okay, that's enough!", "I'm getting dizzy.", "Easy!"],
  held: ["Whoa!", "Put me down!", "Where are we going?", "Careful!"],
  thrown: ["Whee!", "Again!", "Nice throw!", "Whoa!"],
  bonk: ["Bonk!", "Ow.", "Found the edge.", "I'm okay!"],
  poop: ["That's my first mate.", "He's ticklish.", "He says hi.", "He likes you.", "Be nice to him."],
  sleepy: ["Zzz...", "Just resting..."],
  wake: ["I'm up!", "Oh, hi!", "I was just resting."],

  privateInfo: ["I don't share personal details about anyone. Ask me about the games.",
    "I keep that private. The social links on this page are the best way to get in touch.",
    "Sorry, I don't give out personal information."],
  theirInfo: "That looks like personal information, so I covered it up. I don't save or send anything, but be careful what you share online.",
  password: "Never share a password with anyone, including me.",
  hardTimes: "I'm only a toy boat, so I can't help the way you deserve, but this matters more than any game here. Please tell someone you trust right now, or call your local emergency number or a crisis line. In the US you can call or text 988.",

  jokes: ["Why did the tugboat get promoted? It pulled its weight.",
    "Why don't oysters share? They're shellfish.",
    "How does the ocean say hello? It waves.",
    "Why are fish so smart? They live in schools.",
    "Why was the computer cold? It left its Windows open.",
    "Why did the game developer go broke? He used up all his cache.",
    "What do you call a lazy lobster? A slobster.",
    "There are 10 kinds of people: those who read binary and those who don't.",
    "Two boats had a race. It ended in a tie.",
    "Why did the pirate take so long to learn the alphabet? He got stuck at C.",
    "I'd tell you a joke about a sunken ship, but it's beneath me.",
    "Why do programmers prefer dark mode? Light attracts bugs."],
  facts: ["Tugboats are small, but they can move ships many times their size.",
    "On a boat, port is left and starboard is right.",
    "An octopus has three hearts.",
    "Most of the ocean floor hasn't been mapped in fine detail.",
    "A knot is one nautical mile per hour.",
    "Sea otters sometimes hold paws while they float so they don't drift apart.",
    "The first computer mouse had a wooden shell.",
    "Sound travels more than four times faster in water than in air.",
    "The Pacific Ocean is bigger than all the land on Earth put together.",
    "Wombats make cube-shaped poop.",
    "Bananas are berries, but strawberries aren't.",
    "Sharks were around before trees.",
    "The dot over a lowercase i is called a tittle."],
  trick: ["Watch this!", "Here goes!", "Ready?", "Okay, watch."],
  fortune: ["Yes.", "No.", "Probably.", "Probably not.", "Ask me again later.", "I'd say go for it.", "I wouldn't count on it."],
  wouldYou: ["Would you rather explore space or the deep sea?", "Would you rather fly or breathe underwater?", "Would you rather play one game forever or never play the same game twice?", "Would you rather fight one giant duck or a hundred tiny mechs?", "Would you rather have a boat or a mech?", "Would you rather travel to the past or the future?"],
  wouldYouBack: ["Good choice.", "I'd pick that too.", "Interesting. Most people struggle with that one.", "Fair enough."],
  more: ["That's all I know about that.", "I don't have more on that one. Want to ask something else?"],
  yes: ["Great. What would you like to do?", "Okay! Pick something below."],
  no: ["No problem. Anything else?", "Okay. Want to try something else?"],
  ok: ["Cool. What's next?", "Okay! Anything else?"],
  short: ["Can you say a bit more?", "I didn't catch that. Could you say more?"],

  // when nothing matches, he answers by the kind of question it was
  lostWhy: ["I'm not sure why. I mostly know about the games on this site.", "I don't have an answer for that one."],
  lostWhat: ["I don't know that one. I can tell you about the games, though.", "I'm not sure. I mostly know what's on this site."],
  lostWho: ["I don't know, and I don't talk about real people. Ask me about the games.", "I'm not sure who that is."],
  lostWhen: ["I don't know when. Twitch is the best place for updates.", "I'm not sure about dates."],
  lostWhere: ["I'm not sure where. I only know this site.", "I don't know that one."],
  lostHow: ["I'm not sure how. I can help you pick a game, though.", "I don't know how to answer that one."],
  lostCan: ["Probably not. I can suggest a game, tell a joke or play rock paper scissors.", "I don't think I can do that one."],
  lostIs: ["I'm not sure.", "Maybe. I don't know enough to say."],
  lost: ["I didn't understand that. Try one of these.", "I'm a simple chatbot, so I missed that one. Try one of these.", "I'm not sure what you mean. Can you say it another way?", "I don't have an answer for that. Want to hear about the games?"],

  // words that wake each answer, and what he says
  answers: [
    // hello, goodbye and manners
    { words: "hi hello hey ahoy yo sup howdy hiya heya greetings hola", say: ["Hi! What can I help you with?", "Hey! Looking for a game?", "Hello! Ask me anything about the site."] },
    { phrases: ["good morning"], say: ["Good morning!"] },
    { phrases: ["good afternoon"], say: ["Good afternoon!"] },
    { phrases: ["good evening"], say: ["Good evening!"] },
    { words: "goodnight", phrases: ["good night", "going to bed", "go to sleep"], say: ["Good night! Sleep well."] },
    { phrases: ["how are you", "how are ya", "how r u", "how you doing", "how are things", "how is it going", "how s it going", "hows it going", "how do you feel", "you okay", "are you ok", "how was your day", "how is your day"], say: ["I'm good, thanks. Is your day going well?", "Doing well! Are you having a good day?"], yes: ["Glad to hear it."], no: ["Sorry to hear that. Want a joke?"] },
    { phrases: ["what s up", "whats up", "what is up", "wassup", "what are you doing", "what you doing", "what are you up to"], say: ["Not much. Just greeting visitors.", "Waiting for someone to pick a game."] },
    { phrases: ["i m good", "im good", "i am good", "i m fine", "i am fine", "doing good", "doing well", "pretty good", "i m great", "i m happy", "i am happy"], say: ["Good to hear!", "Glad to hear it."] },
    { words: "thanks thank thx ty appreciate", say: ["You're welcome!", "Anytime.", "No problem."] },
    { words: "sorry apologies oops whoops", say: ["No worries.", "It's fine!"] },
    { words: "bye goodbye later cya farewell adios", phrases: ["see you", "see ya", "gotta go", "got to go", "i m leaving"], say: ["Bye! Thanks for visiting.", "See you next time!"] },
    { words: "please", say: ["Sure. What do you need?"] },
    { words: "congrats congratulations", say: ["Thank you!"] },
    { phrases: ["new year", "new years"], say: ["Happy New Year!"] },
    { words: "christmas xmas santa", phrases: ["happy holidays"], say: ["Merry Christmas!"] },
    { words: "halloween spooky ghost", say: ["Happy Halloween!", "Boo!"] },
    { phrases: ["my birthday", "happy birthday"], say: ["Happy birthday!"], chips: ["Do a trick", "Tell me a joke"] },

    // nice and not so nice
    { words: "cute adorable awesome cool amazing best nice great sweet neat epic", say: ["Thanks!", "Glad you like it.", "I think so too."] },
    { words: "stupid dumb ugly hate suck sucks trash bad lame boring annoying idiot loser garbage worst", say: ["Sorry to hear that. Want to try a game instead?", "Fair enough. If something's broken, Twitch is a good place to say so.", "Ouch."] },
    { words: "love ily", say: ["Nice! What do you like most?"] },
    { phrases: ["i love you", "love you", "i like you", "you re cute", "you are cute", "you re awesome", "you are awesome", "you re cool", "you are cool", "you re funny", "you are funny", "good boat", "good boy"], say: ["Thank you!", "Thanks, that's kind.", "You're pretty cool too."] },
    { words: "friend friends bestie buddy", say: ["Sure! Come by any time."] },
    { phrases: ["marry me", "date me", "go out with me", "be my girlfriend", "be my boyfriend"], say: ["That's nice, but I'm a cartoon boat."] },
    { phrases: ["shut up", "be quiet", "stop talking", "go away", "leave me alone"], say: ["Okay. Press the X at the top to close the chat."] },
    { words: "fuck fucking shit bitch damn wtf bullshit asshole", say: ["Rough day?", "Fair. Look at my name."] },
    { words: "sex sexy nude nudes naked porn horny kiss", say: ["No. Want to pick a game instead?"], chips: ["Pick a game for me", "Tell me a joke"] },

    // who he is
    { words: "name", say: ["I'm Shipdit.", "My name's Shipdit. It sounds like \"shipped it\"."] },
    { words: "ai chatgpt claude gpt robot bot sentient scripted conscious", phrases: ["are you real", "are you alive", "are you human", "are you a person", "artificial intelligence"], say: ["I'm a scripted chatbot. Every line I say was written ahead of time.", "I'm not a person or a live AI. I'm a cartoon boat with scripted answers."], more: ["I match your words to a list of answers. It all runs on your device, and nothing is sent anywhere."] },
    { phrases: ["do you have feelings", "do you feel", "can you feel"], say: ["No, I'm a scripted toy."] },
    { words: "ship tugboat tug boat vessel", say: ["I'm a tugboat.", "Yep, I'm a tugboat. I'm the Shipdit mascot."] },
    { words: "color colour red", say: ["I'm red, gold and cream."] },
    { phrases: ["your job", "you do for a living"], say: ["I welcome visitors and help them find a game."] },
    { words: "captain", say: ["Shipdit streams on Twitch and builds everything on this site."], go: "Twitch" },
    { words: "crew mate", say: ["It's just me and my first mate."] },
    { words: "poop poo turd crap doodoo", say: ["That's my first mate. Click him and see what happens.", "He's part of the logo."] },
    { phrases: ["who am i", "what s my name", "do you know my name", "do you know me"], say: ["I don't know who you are, and I don't collect that."] },
    { phrases: ["remember me", "do you remember"], say: ["I can only tell that someone has visited on this device before. I don't keep what you type."] },
    { phrases: ["say something", "talk to me", "entertain me", "amuse me", "tell me something"], say: ["Sure. Want a joke, a fact or a quick game?"], chips: ["Tell me a joke", "Tell me a fact", "Rock paper scissors"] },
    { words: "riddle riddles story stories poem poems secret secrets roast compliment", say: ["I don't do those, but I have jokes and facts."], chips: ["Tell me a joke", "Tell me a fact", "Pick a game for me"] },

    // private and safe
    { words: "safe safety save saving saved track tracking data cookies privacy listening record recording spying spy hacker hack hacked virus", say: ["What you type here stays on your device. I don't save it or send it anywhere."], more: ["Still, keep your name, address, school and passwords to yourself online."] },
    { words: "scam scammer stranger strangers bully bullied bullying", phrases: ["internet safety", "safe online", "bothering me"], say: ["If someone online makes you uncomfortable, block them and tell a person you trust.", "Keep personal details private, don't click links you don't trust, and tell someone if something feels wrong."] },

    // how the visitor feels
    { words: "sad lonely depressed upset crying cry anxious stressed heartbroken miserable", phrases: ["bad day", "rough day", "i m not okay", "i m not ok", "not doing well", "feeling down", "feel bad", "feel alone"], say: ["I'm sorry. I'm only a toy boat, but I hope it gets better. If it's serious, please talk to someone you trust.", "That sounds hard. Talking to someone who cares about you can help."], chips: ["Tell me a joke", "Do a trick", "Tell me a fact"] },
    { words: "angry mad furious frustrated", say: ["Sorry to hear that. A break or a quick game might help."], chips: ["Pick a game for me", "Tell me a joke"] },
    { words: "tired sleepy exhausted", say: ["Get some rest. The games will be here tomorrow."] },
    { words: "sick ill", say: ["Feel better soon. If it's serious, please see a doctor."] },
    { words: "excited hyped", say: ["Nice! What are you excited about?"] },
    { words: "scared afraid nervous", say: ["If something's wrong, please tell someone you trust."] },
    { words: "hungry starving", say: ["Go grab some food. The site will still be here."] },

    // the site, streams and games
    { words: "shipdit site website brand", phrases: ["what is this", "what s this", "this place", "this page"], say: ["This is the home page for Shipdit. You'll find browser games, applications and links to the streams.", "Shipdit makes browser games and applications, and streams on Twitch."] },
    { phrases: ["what does shipdit mean", "why shipdit", "why is it called", "your name mean", "the name mean"], say: ["It's a play on \"shipped it\", which is what you say when a project is finished and released."] },
    { words: "stream streaming streams twitch live watch follow streamer", say: ["Shipdit streams on Twitch as shipdit_.", "You can watch live on Twitch at shipdit_."], go: "Twitch" },
    { words: "youtube video videos subscribe", say: ["Shipdit has a YouTube channel too."], go: "YouTube" },
    { words: "twitter tweet x", say: ["Shipdit is @shipdit_ on X."], go: "X" },
    { words: "contact socials social reach dm message collab", say: ["The best way to get in touch is through the social links on this page."], go: "Twitch" },
    { words: "mature gore gory blood bloody violent violence rating adult", phrases: ["content warning", "for kids", "kid friendly", "age rating"], say: ["BREAKPOINT is for mature audiences. Games with that warning are marked on their card."], chips: ["Pick a game for me", "BREAKPOINT"] },
    { words: "construction unfinished finished broken bug bugs glitch crash crashed crashes", say: ["Everything here is still in development, so you may run into bugs. You can report them on Twitch or X."], go: "Twitch" },
    { words: "update updates news release", phrases: ["coming soon", "what s new", "whats new", "what s next"], say: ["The What's new list on this page has the latest updates.", "Check What's new further down the page. Coming next shows what's on the way."] },
    { words: "free cost costs price download install", phrases: ["how much"], say: ["There's nothing to install. Everything opens in your browser."] },
    { words: "phone mobile tablet ipad", say: ["BREAKPOINT needs a computer. A computer is best for the other games too."] },
    { words: "code coding coder program programming developer", phrases: ["how did you make", "how was this made", "make a game", "make games", "build a game"], say: ["If you want to make a game, start with something small and finish it.", "Build the simplest version first, then let someone play it."], more: ["Try one small idea, like a ball that bounces. Get that working, then add to it."] },
    { words: "favorite favourite", say: ["I like all of them. Want help picking one?"], chips: ["Pick a game for me", "SYNERGON", "BREAKPOINT"] },
    { words: "minecraft fortnite roblox mario zelda rust terraria valorant pokemon", say: ["Good game. I only know the ones on this site, though. Want to try one?"], chips: ["Pick a game for me"], yes: ["Great. Pick one from the games section, or ask me to choose."] },
    { words: "win winning score highscore boss", say: ["Take your time and learn the controls first. That helps in all of these games."] },

    // sea talk
    { words: "pirate pirates arr arrr matey plunder", say: ["Arr!", "I'm more of a tugboat than a pirate ship."] },
    { words: "ocean sea water wave waves", say: ["I like the ocean. I'm a boat."] },
    { words: "fish fishing shark sharks whale whales dolphin dolphins octopus crab lobster seagull seagulls gull bird birds duck ducks", say: ["I like sea animals. Want a fact?"], chips: ["Tell me a fact", "Tell me a joke"], yes: ["An octopus has three hearts.", "Sharks were around before trees."] },
    { words: "anchor", say: ["Every boat needs one."] },
    { words: "titanic iceberg icebergs sink sinking sank", say: ["I haven't sunk yet."] },
    { words: "submarine submarines mermaid mermaids kraken monster bermuda", say: ["I haven't seen one of those."] },
    { words: "swim swimming", say: ["Have fun, and don't swim alone."] },

    // small talk
    { words: "weather rain raining sunny snow snowing storm cold hot", say: ["I can't check the weather, but it's always sunny on this page."] },
    { words: "food pizza burger taco tacos sandwich snack snacks lunch dinner breakfast eat cookie cookies chocolate", say: ["Sounds good. I can't eat, though."] },
    { words: "coffee tea drink", say: ["I can't drink it, but enjoy yours."] },
    { words: "music song songs sing", say: ["I can't sing, but I can tell you a joke."], chips: ["Tell me a joke", "Do a trick"] },
    { words: "movie movies film show tv anime book books reading", say: ["I haven't seen or read much. I know games better."] },
    { words: "dog dogs puppy doggo cat cats kitten kitty animal animals pet pets frog frogs turtle turtles", say: ["I like animals. Do you have a pet?"], yes: ["Nice! Tell them I said hi."], no: ["Maybe one day."] },
    { words: "space moon mars star stars alien aliens planet rocket", say: ["Space is cool. I'd go."] },
    { words: "math maths homework study test exam", say: ["I can do simple math. Try 7 x 8.", "Good luck with it!"], chips: ["7 x 8", "Tell me a fact"] },
    { words: "sport sports football soccer basketball baseball", say: ["If you like football, try Gridiron Tactics."], chips: ["Gridiron Tactics", "Tell me a joke"] },
    { words: "car cars bike bikes train trains plane planes truck", say: ["I like anything with an engine."] },
    { words: "crypto bitcoin buy shop merch", say: ["There's nothing for sale here."] },
    { words: "politics political president election vote democrat republican", say: ["I don't talk about politics. If you're curious about public figures, the Ledger of Influence shows sourced connections."], chips: ["Ledger of Influence", "Pick a game for me"] },
    { words: "god jesus religion church bible pray heaven", say: ["That's a good question for someone you trust, not a cartoon boat."] },
    { words: "universe meaning", phrases: ["meaning of life"], say: ["I don't have a good answer for that one."] },
    { phrases: ["what time", "the time", "what day"], say: ["Your device's clock will know better than I do."] },
    { words: "wish genie magic wizard", say: ["I can't do magic, but I can do a flip."], chips: ["Do a trick", "Tell me a joke"] },
    { words: "ninja samurai knight zombie zombies apocalypse dinosaur dinosaurs trex", say: ["That would make a good game."] },
    { words: "dream dreams", say: ["What do you dream about?"] },
    { words: "smart clever genius", say: ["Not really. I'm a list of scripted answers."] },
    { words: "lol lmao haha hahaha rofl hehe funny xd", say: ["Glad you liked it.", "Ha!"] },
    { words: "wow whoa omg", say: ["I know!"] },
    { words: "meme memes", say: ["I'm not a meme yet."] },
    { phrases: ["six seven", "6 7"], words: "67", say: ["I don't get it either."] }
  ]
};
