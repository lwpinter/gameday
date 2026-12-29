const split = (s) => s.split("|");
const likely = split(
  "get lost with GPS|sleep through the movie|survive a zombie outbreak|overspend at Target|take longer to get ready|steal the blankets|notice a tiny change|make the first move|get nervous meeting parents|catch feelings first|plan a surprise flight|be secretly romantic|try the hottest sauce|befriend the barista|bring six chargers|leave a phone in a taxi|pack for every climate|adopt a stray cat|sing the wrong lyrics loudly|win free dessert|start a beach volleyball team|eat breakfast for dinner|become a local legend|forget why they opened the fridge|wear two different socks|make a spreadsheet for lunch|cry at an ad|give a fish a name|miss a flight for coffee|dance in an elevator|read every menu first|spot a rainbow first|carry emergency snacks|be ready an hour early|lose sunglasses on their head|organize a flash mob|laugh at the worst time|win a staring contest|pay for extra toppings|take 100 sunset photos|win trivia by accident|talk to a houseplant|keep a concert ticket forever|learn a dance overnight|invent a secret handshake|rescue a melting ice cream|start a podcast|win karaoke|order the same thing forever|stay up for sunrise|memorize a coffee order|buy flowers for no reason|write a handwritten note|plan the perfect birthday",
);
const either = split(
  "Sunrise/Sunset|Beach/Mountains|Poke/Ramen|Movies/Adventures|Planned dates/Spontaneous dates|Flowers/Food|Travel/Staying home|Matching outfits/Matching bracelets|Late drives/Morning coffee|Fancy dinner/Convenience store picnic|Private invitation/Public invitation|Rain/Sunshine|Photos/Videos|Text/Call",
);
const know = split(
  "Favorite color|Favorite flower|Favorite season|Favorite sport|Favorite song|Favorite fruit|Favorite drink|Favorite holiday|Childhood nickname|Childhood dream job|Favorite school subject|First pet|Favorite childhood cartoon|Childhood fear|Favorite playground game|Go-to pizza topping|Best noodle dish|Comfort food|Dessert of choice|Least favorite vegetable|Favorite ice cream flavor|Usual breakfast|Sweet or salty|Biggest pet peeve|Best quality|Quiet or outgoing|Planner or improviser|Morning bird or night owl|Biggest fear|Favorite way to recharge|Dream country|Window or aisle|Ideal trip length in days|Camping or hotel|Favorite island|Road trip or flight|Go-to souvenir|Favorite way to feel appreciated|Ideal first date|Biggest green flag|Best gift to receive|Texting or calling|Quality time or gifts|Best anniversary idea|Dream career|Next skill to learn|Future pet|Dream city to live in|A language to learn|A goal for this year|Dream home style|Most used emoji|Most repeated word|Go-to karaoke song|Weirdest snack combo|Number of alarms|Most misplaced item|Habit when nervous|Cats or dogs|Winter or summer|Books or movies|Coffee or tea|Superpower of choice|Ocean or pool|Gold or silver|Early or late",
);
const groups = {
  "Date ideas": "Night market|Picnic|Movie|Aquarium|Cooking|Bowling",
  "Hawaii foods": "Poke|Loco moco|Musubi|Haupia|Malasadas|Saimin",
  Desserts: "Gelato|Cookies|Brownie|Pie|Cake|Shave ice",
  Movies: "Comedy|Action|Drama|Mystery|Romance|Sci-fi",
  "Green flags": "Listens|Shows up|Remembers|Kind to staff|Honest|Apologizes",
  Vacations: "Tokyo|Paris|Fiji|London|Seoul|Bali",
  Traits: "Funny|Patient|Curious|Bold|Calm|Creative",
  Weekends: "Hike|Nap|Shop|Swim|Read|Bake",
  "Special things": "Their laugh|Their voice|Their stories|Their hugs|Their smile|Their ideas",
};
const laughs = split(
  "Sell a single grain of rice as luxury real estate|Report breaking news about a missing slipper|Argue with an imaginary seagull|Give a tearful speech to a spoon|Pitch a gym for pineapples|Audition as a human microwave|Explain Wi-Fi to a crab|Mime a slow-motion sneeze",
);
const finishers = split(
  "My first impression of you was…|Something I didn’t expect about you was…|Something that always makes me laugh is…|If we had a weekend together, I would…|One thing I admire about you is…|My favorite thing today is…|Something I want to experience with you is…|If I could take you anywhere…|I feel most myself when…|A little thing I appreciate is…",
);
const missions = split(
  "Make them laugh three times|Get them to say pineapple naturally|Discover their favorite flower|Take a great photo of them with permission|Remember a small detail for later|Give a genuine compliment|Find something in their favorite color",
);
const deck = {
  Funny: [
    "Worst haircut ever?|Which food would you fight?|Weirdest search this week?|Your villain origin story?|Most embarrassing typo?|Worst possible superpower?|What would your warning label say?|What would get you kicked off a cooking show?|Last thing you blamed on your phone?",
    "Imitate a celebrity|Take a terrible selfie|Report the weather in song|Recreate a meme|Sell the nearest object|Do a silent laugh|Walk like a detective|Give your shoes a pep talk|Mime an angry blender",
  ],
  Random: [
    "What would you name a boat?|One object to take to space?|A smell you love?|Best sound in the world?|Dream festival?|A useless talent?|What color is Monday?|Which animal would you interview?|What would you collect?",
    "Find a perfect circle|Invent a new holiday|Name five yellow things|Make a tiny paper fan|Draw a map in the air|Speak in questions for a turn|Invent an island sport|Create a mascot|Describe the sky in three words",
  ],
  Personal: [
    "First impression of me?|When are you most relaxed?|What are you proud of?|What makes you shy?|Who taught you patience?|A skill you want back?|What makes you feel heard?|What do you miss about childhood?|A habit you’re building?",
    "Share a childhood motto|Name a tiny victory|Recommend a comfort film|Teach me your signature pose|Share a family saying|Describe your perfect morning|Sketch your happy place|Tell a two-line travel story|Choose a theme for your year",
  ],
  Flirty: [
    "Your biggest green flag?|What’s unexpectedly attractive?|Ideal date?|What makes you blush?|Best compliment ever?|What makes a smile memorable?|Favorite thoughtful gesture?|What caught your eye today?|Best way to ask someone out?",
    "Give me a nickname|Offer three sincere compliments|Describe me in three words|Pitch a sunset outing|Invent a duo name|Draw a flower for me|Give your smoothest movie line|Choose a song title for us|Compose a two-line compliment",
  ],
  Meaningful: [
    "What makes you feel appreciated?|Favorite memory of us?|Something you haven’t told me yet?|What small thing brings joy?|When do you feel comfortable with someone?|What feels like home?|What dream deserves more time?|What do you value in a friend?|What would you tell a younger you?",
    "Thank someone in a sentence|Say a wish for next year|Make a toast to today|Share a lesson from a friend|Describe a moment worth saving|Celebrate something you’ve overcome|Name three things you’re grateful for|Describe a kind act you remember|Dedicate a view to someone",
  ],
  Wildcard: [
    "What would you try once?|Strangest dream?|What would you rename yourself?|Best thing to do in rain?|What’s worth a long line?|What rule would you invent?|What deserves a trophy?|What made you curious today?|Best way to spend one dollar?",
    "Draw with eyes closed|Narrate a dramatic trailer|Design a handshake together|Speak like a reporter for one minute|Pose like a statue|Create a snack jingle title|Do a one-person wave|Describe lunch like a poet|Give the next round a silly name",
  ],
};
likely.push(...split("apologize first|forget the parking level|make a dog their lock screen|find a four-leaf clover|write a letter to their future self|stay calm in a power cut|wear slippers to a fancy dinner|try every gelato sample|know the name of every cloud|take the scenic route by mistake|bring a book to a concert|invent a new poke topping|win an award for napping|become a professional tour guide|name a car after a snack|blush at a compliment|make a playlist for a ten minute drive|save a silly voice message|forget their umbrella in the rain|learn to surf first|teach a turtle a secret handshake|bring everyone souvenirs|take a blurry picture of the moon|adopt a souvenir rock|start a wave in an empty stadium|become friends with a pigeon|sit through every movie credit|fall asleep on a picnic blanket"),...CONFIG.questions)
either.push(...story.either)
finishers.push(...story.prompts)
poses.push(...story.poses)
function voteDeck(){
 const classic=likely.filter(v=>!/(catch feelings|first move|secretly romantic)/i.test(v)).map(q=>'Who would '+q+'?')
 const personal=shuffle(story.votes)
 const laterVotes=shuffle(story.late)
 const early=personal.splice(0,3)
 const late=S.done.length>=4?laterVotes.splice(0,2):personal.splice(0,2)
 return [...early,...late,...shuffle([...personal,...classic,...laterVotes])]
}
