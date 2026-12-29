const CONFIG = {
  developer: false,
  invitationURL: "",
  names: ["Ren", "Maka"],
  nicknames: ["", ""],
  colors: ["#ff7676", "#7ed6c4"],
  foods: ["Shave ice", "Musubi"],
  flowers: ["Plumeria", "Hibiscus"],
  jokes: ["Ren, the wheel doesn’t count as a training plan.", "Maka, please grade my hula on effort."],
  memories: ["Still waiting for that hula lesson.", "Sushi again? Twist my arm."],
  photos: [],
  messages: {
    sun: "Professional Button Presser!",
    cloud: "You make ordinary days more fun.",
    invite: "Let’s do this again.",
    flower: "Three flowers, one lucky day.",
  },
  places: ["Kakaʻako", "Ala Moana Center", "Magic Island", "Waikīkī", "Kapiʻolani Park", "Mystery sunset", "Anywhere"],
  spots: ["SALT at Our Kakaako", "Ala Moana Center", "Magic Island Honolulu", "Waikiki Beach", "Kapiolani Park", "Magic Island Lagoon"],
  venues: ["Ala Moana Center", "7Gradi Gelato", "Kakaʻako murals", "Ohana Entertainment Center", "Ala Moana Center", "Magic Island", "Kapiʻolani Park","Anywhere"],
  budget: 10,
  disabledGames: [],
  questions: [],
  question: "WILL YOU GO OUT WITH ME?",
  captions: [
  "{met}.",
  "The day we officially met.",
  "Two people who were supposed to keep it casual.",
  "A few sushi dates.",
  "Some late-night shows.",
  "A shared love for paddling.",
  "One incredibly talented hula dancer.",
  "And then there’s Ren.",
  "Somewhere between all of that…",
  "We became something more.",
  "Funny how {met} gave me something I wasn’t expecting."
],
  timers: { gift: 600, outfit: 600, draw: 60, laugh: 30 },
  sounds: { tick: "", win: "" },
  music: "",
  letter: [
  "{her}…",
  "Remember when this was supposed to be casual?",
  "Yeah, that worked out great.",
  "I knew you were going to fall for me eventually.",
  "What I didn’t account for was me falling for you too.",
  "Ever since we officially met on {met}, I’ve genuinely enjoyed getting to know you.",
  "From our sushi dates, watching Hamilton and Steven Universe, to having someone who understands my love for paddling and hula.",
  "Even though you’re significantly better at hula than I am.",
  "I’ve come to appreciate all the little things we do together.",
  "And honestly, I look forward to spending time with you.",
  "I actually wanted to ask you this back on November 11.",
  "But here I am, making an entire game instead.",
  "I guess I wanted to make it something you’d remember.",
  "I don’t want to keep calling this casual.",
  "I want to do this right.",
  "So, {her}…"
],
  dates:
    "Sunset picnic at Magic Island|Pottery painting|Stargazing|Late-night ramen|Mini golf|Karaoke|Bowling|Beach and breakfast|Movie night|North Shore food adventure|Botanical garden walk|Cooking dinner together|Bookstore date|Aquarium visit|Picnic and painting|Sunrise breakfast|Island road trip|Farmers market|Escape room|Surprise date planned by me".split(
      "|",
    ),
};
CONFIG.story = {
  "met": "October 23",
  "subtitle": "The Adventures of Ren & Maka",
  "open": [
    "Two paddlers. One phone. Questionable teamwork.",
    "One of us is significantly better at hula.",
    "Hopefully you’re better at this than I am at hula.",
    "Somehow sushi wasn’t enough.",
    "It all started on {met}.",
    "Ren planned something again. Good luck, Maka."
  ],
  "votes": [
    "Who would suggest sushi for the fifth time?",
    "Who would fall asleep watching Steven Universe?",
    "Who would dramatically perform an entire musical?",
    "Who would survive a paddling race with no training?",
    "Who would miss a stroke first?",
    "Who would complain about paddling practice?",
    "Who would accidentally huli the canoe?",
    "Who’s more likely to forget their hula choreography?",
    "Who would be a better hula instructor?",
    "Who’s carrying the other person’s hula career?",
    "Who would secretly plan an entire adventure?",
    "Who’s more competitive?",
    "Who would remember the exact day we met?",
    "Who would win an argument about where to eat?",
    "Who would steal the last piece of sushi?",
    "Who’s secretly sentimental?"
  ],
  "late": [
    "Who caught feelings first?",
    "Who was pretending to keep things casual?",
    "Who would make the first move?",
    "Who gets distracted looking at the other person?",
    "Who would say they aren’t catching feelings while actively catching feelings?",
    "Who would turn a casual hangout into something more?",
    "Who would build an entire game just to impress the other person?"
  ],
  "quiz": [
    [
      "When did we officially meet?",
      "{met}",
      "October 12",
      "October 27"
    ],
    [
      "What was the original plan?",
      "Keep it casual",
      "Start a band",
      "Open a restaurant"
    ],
    [
      "Which musical did we watch?",
      "Hamilton",
      "Wicked",
      "Rent"
    ],
    [
      "Which animated series did we watch?",
      "Steven Universe",
      "Adventure Time",
      "Gravity Falls"
    ],
    [
      "Which sport do we both do?",
      "Outrigger canoe paddling",
      "Water polo",
      "Rowing"
    ],
    [
      "What cultural practice do we share?",
      "Hula",
      "Taiko",
      "Flamenco"
    ],
    [
      "Who’s better at hula?",
      "Maka",
      "Ren",
      "Too close to call"
    ],
    [
      "What have we gone on dates for?",
      "Sushi",
      "Tacos",
      "Hot pot"
    ]
  ],
  "obvious": "Obviously Maka. Why was this even a question?",
  "paddle": [
    "Same canoe, different timing.",
    "Maybe we should actually listen to each other.",
    "Okay, that was pretty good.",
    "Teamwork makes the canoe work."
  ],
  "hula": [
    "Ren is fighting for his life.",
    "Maka has an unfair advantage.",
    "Someone clearly practices more.",
    "Ren has officially survived another lesson."
  ],
  "sushi": "Winner gets the last piece of sushi.",
  "shows": [
    "Which show would you rather watch again?",
    "Which Hamilton song reminds you of me?",
    "Which character’s personality reminds you of me?",
    "Who would be more dramatic in a musical?",
    "What was your favorite moment watching together?",
    "Which fictional universe would you rather live in?",
    "Who would sing during a movie?",
    "What does Hamilton get right about ambition?",
    "What does Steven Universe get right about friendship?"
  ],
  "trivia": [
    [
      "Which show tells a founding father’s story through a stage musical?",
      "Hamilton",
      "Steven Universe"
    ],
    [
      "Which show uses a beach town as the setting for stories about empathy?",
      "Steven Universe",
      "Hamilton"
    ]
  ],
  "us": [
    "What was your first impression of me on {met}?",
    "What do you remember most about the day we met?",
    "When did you realize this might be more than casual?",
    "What’s your favorite memory of us so far?",
    "What’s something about me that surprised you?",
    "What’s something I do that makes you smile?",
    "What’s something you’ve always wanted to tell me?",
    "What’s your favorite thing we do together?",
    "What’s one adventure you want us to experience?",
    "What’s something small about me that you appreciate?",
    "What do you think we’d be like paddling together?",
    "Would you actually trust me to perform hula with you?",
    "What’s one memory of us you’d relive?",
    "If we could go anywhere together, where would we go?"
  ],
  "eggs": [
    [
      "🎃",
      "October",
      "{met}. Who would’ve thought?"
    ],
    [
      "🍣",
      "Sushi",
      "At this point, sushi deserves some credit."
    ],
    [
      "🛶",
      "Canoe",
      "At least we’re in the same canoe."
    ],
    [
      "🌼",
      "Plumeria",
      "Still waiting for you to teach me how to hula."
    ],
    [
      "⭐",
      "Star",
      "One more episode couldn’t hurt."
    ],
    [
      "🎭",
      "Theater",
      "Everything is a little more dramatic with us."
    ],
    [
      "♡",
      "Heart",
      "You’re getting a little too curious, Maka."
    ]
  ],
  "badges": [
    "{met} Origin Story",
    "Professional Sushi Consumer",
    "Definitely Just Casual",
    "Suspiciously Attached",
    "Caught Feelings",
    "Paddling Power Couple",
    "Perfect Timing",
    "Survived Without Huli",
    "Hula Queen (Maka)",
    "Participation Award for Hula (Ren)",
    "Musical Theater Enthusiast",
    "Certified Binge Watcher",
    "Professional Button Presser",
    "Main Character Energy",
    "Technically Still Casual",
    "Ren Actually Planned Something",
    "Maka Was Right Again",
    "Core Memory Unlocked"
  ],
  "recap": [
    [
      "REN & MAKA",
      "Our little adventure."
    ],
    [
      "{met}",
      "The day we officially met."
    ],
    [
      "The original plan?",
      "Keep things casual."
    ],
    [
      "Somewhere along the way…",
      "Sushi dates became a thing."
    ],
    [
      "Hamilton. Steven Universe.",
      "And apparently, a shared interest in paddling and hula."
    ],
    [
      "Hula skill comparison",
      "Maka · 100%",
      "Ren · Trying his best."
    ],
    [
      "Today, we added a few more memories.",
      "Our favorites"
    ],
    [
      "Eight adventures completed.",
      "One mystery remaining."
    ]
  ],
  "yes": [
    "NO LONGER CASUAL",
    "See, I knew you were going to fall for me.",
    "To be fair, you got me too."
  ],
  "credits": [
    [
      "Starring",
      "Ren & Maka"
    ],
    [
      "Best Hula Dancer",
      "Maka"
    ],
    [
      "Most Improved Hula Dancer",
      "Ren, hopefully."
    ],
    [
      "Special Thanks",
      "Sushi. {met}. Hamilton. Steven Universe. And the original plan to keep things casual."
    ],
    [
      "Directed by",
      "Ren, who could’ve just asked a simple question."
    ]
  ],
  "ending": "Here’s to more sushi dates, more adventures, more memories and more of us.",
  "poses": [
    "Pose like we just won a canoe race",
    "Recreate the fight over the last piece of sushi",
    "Take a curtain call after a very dramatic musical"
  ],
  "either": [
    "Sushi/Hamilton night",
    "Paddling/Hula",
    "Hamilton/Steven Universe"
  ],
  "prompts": [
    "If we ran out of sushi, I’d…",
    "If you were my paddling coach…",
    "The moment I knew Ren needed hula lessons was…"
  ]
}
const story = CONFIG.story
const lineText = v => v.replaceAll('{met}',story.met)
story.badges=story.badges.map(lineText)
story.credits=story.credits.map(row=>row.map(lineText))

