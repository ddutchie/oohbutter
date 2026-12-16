export type Post = {
  slug: string;
  category: string;
  title: string;
  standfirst: string;
  hero: string;
  heroAlt: string;
  body: string[]; // paragraphs; "## " prefix = subhead, "**" kept simple
  onTheTable: string;
  closing: string;
  recipe?: {
    title: string;
    sell: string;
    meta: string;
    groups: { name: string; items: string[] }[];
    method: { step: string; text: string }[];
    notes: string[];
  };
  images?: { src: string; alt: string }[];
};

export const posts: Post[] = [
  {
    slug: "good-food-brighter-days",
    category: "From My Kitchen",
    title: "Good Food, Always",
    standfirst:
      "Ooh Butter has a new home — a journal of complete tables, calm plans, and food made to be shared. Come in; the kettle's on.",
    hero: "/images/journal/table-hero.webp",
    heroAlt:
      "A long table set for a harvest lunch — focaccia, dips, salads and a whole chicken, lemons scattered down the middle.",
    body: [
      "Hello, I'm Imke. If we've met before, it was probably over a meal-prep menu or a catering enquiry — and thank you for that. But the centre of my cooking has moved, and it's time the website caught up.",
      "These days, my work is a book. It's called Ooh Butter: The art of hosting, and it's built on a simple belief: people don't need more recipes. They need a table — a whole menu that belongs together, a grocery list that makes one trip enough, and a work order that gets the heavy cooking done before the doorbell rings. Calm host, wiped counters, guests who feel looked after. That's the whole trick, and it's learnable.",
      "I came to this honestly. I trained at Le Cordon Bleu and cooked in kitchens all over the world; I've lived in West Africa and South Africa, and now I make my home in Toronto. Every move taught me the same lesson — the fastest way to turn an unfamiliar place into home is to feed people in it. A single scent can cross continents. A dash of cinnamon still carries me back to rainy Cape Town winters, eating warm cinnamon-and-sugar pancakes beside the fireplace. Food remembers, even when we think we've forgotten.",
      "Each week I'll share something from my actual kitchen: a new recipe that isn't in its pages, a hosting ritual — how to plan a menu, how to never cook everything at once — a pantry staple worth putting up, or just a season arriving in the market and asking to be cooked. Now and then, a taste from the book, so you can see what's coming. The complete tables stay where they belong: inside the covers.",
      "And butter? Friends and family laugh when I reach for it, because the concept of a \"recommended amount\" has never quite applied in my kitchen. Butter adds richness, warmth, and joy. It's generosity you can taste, and it's the name on the door for a reason.",
      "Tie your apron, unwrap the butter, and invite people in. Let's cook.",
      "— Imke",
    ],
    onTheTable:
      "Start with a taste of what's coming: next, the bubbly rosemary and olive focaccia — torn warm, pooled with olive oil, gone before you know it. It's one small piece of a much bigger table in the book. Join the table below and it will land in your inbox.",
    closing: "Good Food, Always.",
    images: [
      { src: "/images/journal/focaccia-hero.webp", alt: "A whole tray of golden focaccia dimpled with olives and rosemary" },
    ],
  },
  {
    slug: "bubbly-rosemary-olive-focaccia",
    category: "From My Kitchen",
    title: "Bubbly Rosemary & Olive Focaccia, torn warm from the tray",
    standfirst:
      "A golden, cloud-soft focaccia with a billowing crumb, rosemary and briny olives pooled in olive oil — the bread that turns a basket into the main event, and the first thing to disappear from any table it lands on. A taste from the book, shared early.",
    hero: "/images/journal/focaccia-hero.webp",
    heroAlt: "A whole tray of golden focaccia dimpled with olives and rosemary, glossy with olive oil.",
    body: [
      "This is the bread I make when I want the table to feel generous before anyone has even sat down. It arrives warm, it gets torn rather than sliced, and it does quiet diplomatic work: while the chicken rests and the salads are dressed, nobody is hungry, nobody is hovering in the kitchen. The focaccia holds the room.",
      "It takes time, but almost none of it is hands-on — the dough does the work while you get on with your day. In fact, it prefers it that way. Made the day before and left to ferment slowly in the fridge, it bakes up with a deeper flavour and a crumb full of bubbles, which is exactly the kind of make-ahead magic this table runs on.",
      "And in a pickle? There is no harm in buying a good focaccia from a favourite bakery and sprucing it up with herbs and a quick refresh in the oven. The table won't know, and neither will your guests. But when you have the day, make this one. The dimpling alone — fingertips pressed straight down through pillowy dough, olive oil pooling in every hollow — is worth it.",
    ],
    onTheTable:
      "In the book, this focaccia sits at a table where it's the vehicle for everything else: torn into the muhammara, dragged through the caprese juices, used to chase the last of the zhoug from the sweet potato plate. Bake it while the chicken rests — the oven is already hot, the timing writes itself, and it reaches the table warm, which is when it's at its most persuasive. One tray serves eight as part of the spread; if your people are bread people, make two and accept the compliments.",
    closing: "Tear it warm — the table will do the rest.",
    images: [
      { src: "/images/journal/focaccia-dimpling.webp", alt: "Hands dimpling pillowy focaccia dough" },
      { src: "/images/journal/focaccia-slice.webp", alt: "A lifted slice of focaccia showing its bubbly crumb" },
      { src: "/images/journal/focaccia-board.webp", alt: "Cut focaccia squares on a board with muhammara" },
    ],
    recipe: {
      title: "Bubbly Rosemary & Olive Focaccia",
      sell: "A golden, cloud-soft focaccia with a billowing, bubbly crumb, fragrant rosemary and briny olives pooled in extra virgin olive oil.",
      meta: "Makes one large tray, about 23 × 33 cm (9 × 13 in), serves 8 · Prep 25 minutes, plus autolyse, folds and proofing · Bake 25–30 minutes · Prep Ahead — the dough rewards a 12–24 hour cold ferment",
      groups: [
        {
          name: "For the dough",
          items: [
            "470 g (2 cups) lukewarm water, 27–37°C (80–100°F)",
            "560 g (4 cups) bread flour or Italian 00 flour, about 12% protein",
            "8 g dried yeast (instant or active dry)",
            "11 g (2 tsp) fine salt",
            "1 tbsp extra virgin olive oil, plus lots more for the tray and drizzling",
          ],
        },
        {
          name: "For the topping",
          items: [
            "Rosemary sprigs",
            "Olives (green, black, or a mix), pitted",
            "2 tbsp extra virgin olive oil",
            "Flaky sea salt",
          ],
        },
      ],
      method: [
        { step: "Autolyse", text: "Stir the flour and lukewarm water together in a large bowl until no dry flour remains. It will look shaggy and rough — that's exactly right. Cover and leave at room temperature for 30–60 minutes; the flour hydrates and the gluten begins to develop on its own." },
        { step: "Add the yeast and salt", text: "Sprinkle the yeast over the rested dough (bloom active dry yeast first in a splash of warm water for 5 minutes; instant goes straight in). Add the salt and mix with a spatula or wet hand until it comes together into a soft, wet, stretchy mass, 2–3 minutes. Use fresh yeast — I keep mine in the freezer, because yeast expires and nobody tells you." },
        { step: "Work in the olive oil", text: "Add the tablespoon of oil and fold the dough over itself until the oil is absorbed and the dough feels silky and elastic. It will still be quite sticky. Sticky is a feature." },
        { step: "Build the bubbles with folds", text: "Cover and rest 30 minutes, then stretch-and-fold: reach under one side, stretch it up and over to the opposite side, repeat all the way around. Rest 30 minutes and repeat — 3–4 sets over about 1½–2 hours, until smooth, elastic, and visibly airy." },
        { step: "Ferment", text: "Cover and let rise at room temperature for 1–2 hours, until doubled, puffy, and full of bubbles. Or, better, refrigerate overnight (see Chef Notes)." },
        { step: "Into the tray", text: "Grease a large tray generously with olive oil — be generous, the oil does the crisping. Tip the dough in and ease it toward the corners with oiled hands. If it resists, rest it 15 minutes and stretch again. Cover and relax 30–45 minutes." },
        { step: "Dimple and top", text: "Warm the 2 tbsp olive oil with the rosemary sprigs for a minute so the oil takes on the herb. Press your fingertips straight down into the dough, all the way to the tray — don't be shy, this is what makes it bubbly. Tuck the olives into the dimples, scatter the rosemary, drizzle over the herb oil." },
        { step: "Final proof", text: "Cover and proof until puffy, jiggly, and freckled with small bubbles, 45–60 minutes. Meanwhile heat the oven to 220°C (425°F)." },
        { step: "Bake", text: "25–30 minutes, until deep golden all over with a crisp, glossy top. If the bottom needs crisping, slide it onto the oven floor or a preheated stone for the last 5 minutes." },
        { step: "Finish", text: "A final flourish of olive oil and a shower of flaky salt while hot. Cool 10 minutes, then tear into pieces and serve warm." },
      ],
      notes: [
        "Autolyse is the bubble-maker: flour and water resting alone for even 30 minutes means less mixing later, a more relaxed dough, and a lighter, more open crumb.",
        "Water temperature matters: too hot kills the yeast; too cold and everything crawls. Lukewarm, like bathwater.",
        "Sticky is a feature: this is a wet dough by design. Wet hands, an oiled spatula, patience — never extra flour, or you'll lose the bubbles.",
        "Make it ahead: after the folds, refrigerate the covered dough 12–24 hours instead of the room-temperature ferment. Cold dough is easier to handle and the flavour deepens. Tray, dimple, top, and bake as written.",
        "Toppings your way: thyme, torn cherry tomatoes, caramelized onion, or chilli flakes all love this dough. The rosemary and flaky salt are non-negotiable.",
        "Storage: best the day it's baked, still warm. Leftovers keep 2 days in a paper bag; refresh in a hot oven for 5 minutes.",
      ],
    },
  },
  {
    slug: "never-cook-everything-at-once",
    category: "Hosting Rituals",
    title: "Never cook everything at once: the work order",
    standfirst:
      "The secret to calm entertaining isn't talent, it's sequence. How to plan a menu backwards so that when the doorbell rings, you're a host — not a short-order cook.",
    hero: "/images/journal/passing-dishes.webp",
    heroAlt: "Friends passing dishes hand to hand around a laden table.",
    body: [
      "Magic happens when people gather around a set table. But let me tell you what kills the magic: the host, sweating in the kitchen, plating a main course while the guests make polite conversation in the other room and the starter goes cold. We've all been that host. Most of us have been that guest.",
      "The difference between a frantic evening and a calm one is rarely skill. It's sequence. The secret to calm entertaining is simple: never cook everything at once.",
      "Here's how I think about it. Every dish on a menu has a natural moment — the thing that improves overnight, the thing that's happy at room temperature, the one thing that truly needs the last ten minutes. A good menu is built so those moments don't collide. One dish wants the oven early, one wants it late, one never goes near it. If everything needs to be hot, crisp, and finished at 7 p.m., the menu is wrong, not you.",
      "So plan backwards from the doorbell. Guests at seven? Then by 6:45 the heavy cooking is finished, the counters are wiped, something is ready to pour, and you're wearing the clothes you meant to wear. Work back from there: what goes into the oven at six, what comes out of the fridge at five, what was made yesterday while the house was quiet. The timeline isn't homework. It's the thing that buys you your own evening.",
      "## A few rules that carry most of the weight",
      "One last-minute dish, maximum. Everything else is made ahead, served at room temperature, or finished with a drizzle and a scatter. The caprese gets its crackling capers at the end; nothing else on that table asks for anything.",
      "Set the stage in the morning. Table laid, glassware polished, serving bowls out with sticky notes saying what goes where. It feels fussy at 10 a.m. and like genius at 6:45 p.m.",
      "Let the menu balance itself. Rich needs bright, soft needs crunch, and no ingredient gets to be the star twice. A menu that balances on the plate also balances in the kitchen — the heavy, the fresh, the make-ahead, the last-minute, all in proportion.",
      "Feed people early. Something torn, dipped, and shared within minutes of arrival — warm focaccia, a bowl of muhammara — changes the temperature of the whole evening. Nobody hovers. Nobody's hungry. The table starts doing the work.",
      "That's the whole philosophy, really. A memorable meal doesn't require panic, perfection, or performance. It requires a thoughtful plan, good ingredients, and the confidence to enjoy your own gathering.",
    ],
    onTheTable:
      "Try it this weekend: bread dough made yesterday, a dip made this morning, the main in the oven before guests arrive, one fresh thing assembled at the last minute — the one dish that asks for you. Everything else is already done.",
    closing: "Plan it calmly — the table will do the rest.",
    images: [
      { src: "/images/journal/table-chicken.webp", alt: "A laden table with a whole roasted chicken in the foreground" },
    ],
  },
  {
    slug: "chargrilled-cauliflower-tarka-spice",
    category: "From My Kitchen",
    title: "Chargrilled Cauliflower Wedges with a Tarka Spice",
    standfirst:
      "Golden, charred cauliflower wedges on a bed of spiced hummus, finished with a tarka of browned butter, garlic, ginger and warm spices — generous, a little dramatic, and made to be shared from the middle of the table.",
    hero: "/images/journal/cauliflower-tarka-hero.webp",
    heroAlt:
      "Chargrilled cauliflower wedges on spiced hummus, drizzled with tarka butter and scattered with parsley, crispy onions and walnuts.",
    body: [
      "Cauliflower does not need much to become the most interesting thing on the table — just heat, patience, and butter treated with respect. Cut into wedges with the core intact, grilled until the cut sides are crispy and golden, it holds its shape and eats like something far more elaborate than it is.",
      "The tarka is where the magic happens: butter browned low and slow until it smells nutty, then spices, garlic and ginger swirled through while the pan is still gentle. Nothing rushed, nothing burnt — just fragrance, building. Spooned over the wedges on their bed of spiced hummus, it turns a humble vegetable into a centrepiece.",
      "Serve it family-style, in the middle of the table, and let people help themselves. That's hosting etiquette the kind way: food that invites, rather than food that performs.",
    ],
    onTheTable:
      "Put the platter down in the centre with warm bread for dragging through the hummus and tarka butter, and let it sit alongside roast chicken, grilled lamb, or a big grain salad. It serves 4–6 as a side, and it is just as happy at room temperature as it is warm — one less thing asking for you at the last minute.",
    closing: "Char it well, butter it generously — the table will do the rest.",
    recipe: {
      title: "Chargrilled Cauliflower Wedges with a Tarka Spice",
      sell: "Chargrilled cauliflower wedges on spiced hummus, finished with tarka spiced butter, parsley, crispy onions and toasted walnuts.",
      meta: "Serves 4–6 as a side",
      groups: [
        {
          name: "For the cauliflower",
          items: [
            "1 head of cauliflower",
            "Olive oil",
            "Salt and pepper",
          ],
        },
        {
          name: "For the tarka",
          items: [
            "125 g (about ½ cup) butter",
            "3 garlic cloves, crushed",
            "1 large thumb (20 g) ginger, grated",
            "1 cinnamon stick",
            "10 ml (2 tsp) cumin seeds",
            "10 ml (2 tsp) fennel seeds",
            "5 ml (1 tsp) ground coriander",
            "5 ml (1 tsp) chilli flakes",
            "5 ml (1 tsp) ground black pepper",
            "5 ml (1 tsp) caraway seeds",
          ],
        },
        {
          name: "For the spiced hummus",
          items: [
            "1 tin chickpeas",
            "80 ml (⅓ cup) olive oil",
            "5 ml (1 tsp) salt",
            "5 ml (1 tsp) smoked paprika",
            "30 ml (2 tbsp) lemon juice",
            "30 ml (2 tbsp) tahini",
            "125 ml (½ cup) double thick yoghurt",
          ],
        },
        {
          name: "To serve",
          items: [
            "1 bunch of parsley",
            "Crispy onions",
            "Chopped and toasted walnuts",
          ],
        },
      ],
      method: [
        { step: "Cook the cauliflower", text: "Preheat the oven to 200°C (400°F) and prepare a roasting tray with foil or parchment paper. Cut the head of cauliflower into wedges, keeping the core stem intact so they do not fall apart. Drizzle each wedge with enough olive oil to coat and season. Grill the cut sides of each cauliflower wedge until crispy and golden. While the cauliflower is underway, prepare the tarka spice." },
        { step: "Prepare the tarka", text: "Add the butter to the pan and turn to a low heat, keeping an eye on it so that the milk solids in the butter don't burn. The butter is browned once it has a nutty aroma and a caramel colour tinge to it." },
        { step: "Add the spices", text: "Add the spices, followed by the crushed garlic and grated ginger. Gently swirl the skillet, keeping the heat low — overheating the pan will lead to burnt spices. Once the spices are fragrant, season to taste, remove from the heat and set aside." },
        { step: "Make the hummus spread", text: "In a blender add the chickpeas, olive oil, salt, smoked paprika, lemon juice and tahini. Blend until smooth. Add the yoghurt and blend until fully incorporated. Season to taste and set aside." },
        { step: "Assemble", text: "On a shallow, flat serving platter, spread the hummus to create a 'bed' for the cauliflower wedges. Sprinkle with some smoked paprika to add a pop of colour." },
        { step: "Finish", text: "Place the cauliflower wedges on top of the hummus dip and drizzle with the tarka spiced butter. Top with roughly chopped parsley and crispy onions. Alternatively you can use toasted walnuts or pine nuts for an extra crunchy element." },
      ],
      notes: [
        "Cooking with spices: the key here is to cook the spices and aromatics. Spices in their pure powder form are raw and need to be cooked out before being served.",
        "'Tarka' is a term used in Indian cuisine to describe a cooking technique involving the tempering of spices in hot oil or ghee (clarified butter). It's a fundamental step in many Indian recipes where whole or ground spices are heated in oil or ghee until they release their flavours and aromas, which are then infused into the dish. This technique is often used at the beginning or towards the end of cooking to enhance the flavour of various Indian dishes such as dals (lentil soups), curries, vegetables, and rice preparations. The spices commonly used in tarka can include mustard seeds, cumin seeds, fenugreek seeds, curry leaves, asafoetida, cloves, cinnamon, and more, depending on the recipe and regional variations.",
        "Shortcut: buy a good quality hummus so you can skip the step entirely.",
      ],
    },
  },
];

// Only three of the book's tables are named publicly for now — the rest
// are revealed closer to launch. Do not list all eight on the site.
export const teaserTables = [
  { name: "The Brunch Table", sell: "Scones still warm, terrine sliced thick, coffee that keeps coming" },
  { name: "The Harvest Table", sell: "Smoky dips, warm bread, everything torn, dipped, shared" },
  { name: "The Greek Table", sell: "Lemon, garlic, oregano, and feta in slabs, never crumbs" },
];

// Reader-facing journal categories — deliberately NOT the book's table
// names, so the journal complements the book instead of reproducing it.
export const categories = [
  { name: "From My Kitchen", slug: "from-my-kitchen", sell: "Explore new recipes exclusive to the website", colour: "bg-sky", ink: "text-deep-olive" },
  { name: "Hosting Rituals", slug: "hosting-rituals", sell: "Calm plans, work orders, and how to be a guest at your own party", colour: "bg-lemon", ink: "text-deep-olive" },
  { name: "Pantry Staples", slug: "pantry-staples", sell: "Things worth putting up, so future-you cooks easily", colour: "bg-olive", ink: "text-cream" },
  { name: "Seasonal Tables", slug: "seasonal-tables", sell: "Cooking what's in season right now", colour: "bg-tomato", ink: "text-cream" },
  { name: "Sweet Things", slug: "sweet-things", sell: "Desserts and sweet treats", colour: "bg-petal", ink: "text-deep-olive" },
];
