// Haiku-style slugs: adjective-noun-tail, e.g. smug-otter-k7m2xd
//
// Exactly 256 adjectives and 256 nouns, so one random byte picks each word.
// If you veto a word, swap in a spare from the bottom of this file.
// Word rules: 3-7 letters, a-z only. The slug ends up next to videos of real
// people, so nothing about bodies, looks, skin or faith, and nothing insulting.
// No cooking verbs either: they pair with the animals.

const words = (name: string, count: number, s: string) => {
  const list = s.trim().split(/\s+/);
  if (new Set(list).size !== count || list.length !== count)
    throw new Error(`${name}: need ${count} unique words, got ${list.length}`);
  return list;
};

export const ADJECTIVES = words(
  "adjectives",
  256,
  `
  happy merry jolly cheery giddy perky chipper sunny gleeful elated jovial serene calm
  placid mellow chill relaxed cozy snug comfy dreamy drowsy sleepy dozy grumpy cranky
  grouchy sulky moody pouty huffy wistful chirpy playful impish jaunty stoic smug proud
  humble modest bold brave daring valiant heroic plucky gutsy feisty scrappy fierce
  feral wild untamed rowdy unruly rebel sneaky sly crafty cunning wily clever witty
  savvy wise keen eager earnest honest loyal trusty noble royal regal stately posh fancy
  classy dapper suave elegant polite gentle kind chatty nosy curious bashful shy timid
  quiet hushed noisy dashing gallant bookish homey gifted silly goofy wacky zany quirky
  wonky wobbly springy zippy zappy peppy snappy speedy swift nimble dancing jumping
  hopping skating surfing gliding soaring rolling twirly swirly whirly dizzy roaming
  nomadic wayward napping snoozy snoring musing sailing hiking camping waving smiling
  giggly bobbing jazzy funky groovy bluesy buzzing jingly snazzy shiny glossy glowing
  radiant sparkly twinkly vivid neon pastel frosted gilded golden fuzzy fluffy woolly
  velvety plush cushy crinkly rustic rugged sturdy salty toasty crispy crunchy zesty
  tangy honeyed minty peppery smoky buttery cheesy lemony frothy fizzy bubbly frosty icy
  snowy breezy windy stormy misty foggy cloudy rainy moonlit starlit starry lunar solar
  cosmic astral stellar arctic alpine mossy leafy dusty ancient vintage retro antique
  tiny mini mighty epic famous secret hidden mystic magic arcane cryptic baffled amazed
  amused lucky fabled mythic obvious zen quantum turbo hyper super robotic striped plaid
  spotted marbled jeweled crowned caped zigzag spiral nifty dandy spiffy superb awesome
  uncanny eerie ghostly haunted gothic iconic
`,
);

export const NOUNS = [
  ...words(
    "animals",
    128,
    `
  otter ferret badger weasel skunk possum wombat quokka koala wallaby dingo echidna
  tapir okapi giraffe zebra gnu bongo moose deer bison yak goat sheep alpaca llama
  vicuna pony turtle gecko iguana newt axolotl frog tadpole lemming hamster gopher
  rabbit hare pika bat fox fennec wolf coyote lynx bobcat ocelot caracal cheetah jaguar
  tiger lion meerkat coati panda bear seal dolphin orca narwhal beluga puppy corgi
  beagle poodle tabby heron owl robin wren lark magpie raven jay dove pigeon rooster
  duck goose swan puffin pelican crane falcon hawk osprey eagle condor emu ostrich kiwi
  kakapo parrot macaw toucan hoopoe quetzal penguin canary salmon herring marlin koi
  guppy manta shark crab lobster prawn squid octopus snail slug urchin ladybug firefly
  mantis moth dragon griffin phoenix yeti kraken pegasus sphinx wyvern
`,
  ),
  ...words(
    "food",
    128,
    `
  noodle waffle pancake crepe scone bagel pretzel brioche naan pita crouton biscuit
  donut churro eclair strudel pudding custard mousse parfait sundae gelato sorbet
  macaron truffle toffee gumdrop halva baklava mochi dango cupcake crumble cannoli tofu
  miso ramen udon soba pho samosa pakora biryani risotto paella polenta gnocchi ravioli
  lasagna pesto pizza calzone panini burger nacho salsa hummus falafel goulash pierogi
  borscht tempura gyoza wonton sushi wasabi umami yogurt cheddar gouda brie omelet
  quiche fondue soup chowder gumbo salad ketchup mustard garlic onion radish carrot
  potato pumpkin basil paprika nutmeg latte matcha chai soda syrup honey jam butter
  apple plum apricot mango papaya lychee lime lemon pomelo yuzu berry fig olive avocado
  tomato pepper popcorn granola peanut cashew walnut teapot ladle whisk wok toaster
  teacup napkin picnic brunch banquet
`,
  ),
];

// No vowels, so the tail can't spell words. No 0/1/l/o/i/y lookalikes either.
const TAIL = "23456789bcdfghjkmnpqrstvwxz";
const TAIL_LENGTH = 6;
// 27 doesn't divide 256, so bytes from 243 (27 * 9) up are redrawn.
const LIMIT = 256 - (256 % TAIL.length);

function tail(): string {
  let out = "";
  while (out.length < TAIL_LENGTH) {
    const [b] = crypto.getRandomValues(new Uint8Array(1));
    if (b! < LIMIT) out += TAIL[b! % TAIL.length];
  }
  return out;
}

export function slug(): string {
  const [a, n] = crypto.getRandomValues(new Uint8Array(2));
  return `${ADJECTIVES[a!]}-${NOUNS[n!]}-${tail()}`;
}

// Spare adjectives:
//   gruff stern solemn pensive worldly zealous devoted beloved spry brisk rapid hasty
//   lyrical humming quilted knitted padded rumpled ruffled tousled puzzled fateful busy
//   idle patient careful tidy expert thrifty lavish opulent formal casual subtle alert
//   analog atomic dotted masked viral trendy poetic
// Spare animals:
//   stoat marten numbat gazelle oryx caribou ibex mole marmot jerboa serval borzoi finch
//   quail mallard gull stork egret kestrel tuna krill beetle cricket
// Spare food:
//   toast trifle granita nougat praline cobbler babka stollen pavlova tempeh laksa paneer
//   chutney pilaf penne fusilli orzo tahini kebab dolma nori feta ricotta souffle stew
//   bisque gravy shallot leek turnip parsnip spinach kale vanilla cider quince guava
//   lentil snack
