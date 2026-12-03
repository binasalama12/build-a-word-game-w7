// The Crucible's own word store, curated for this entry: common English
// 4- and 5-letter words, weighted toward winter, mountain and forge talk so
// the themed puzzle pairs connect. Every puzzle pair in puzzles.js was
// BFS-verified against exactly these lists during authoring.
const WORDS4_TEXT = `
able acid aged aide airy also area army atom aunt auto away axis baby back
bake bald ball band bank bare bark barn base bash bath bats beam bean bear
beat beef been beer bell belt bend bent berg best bias bike bill bind bird
bite blew blog blow blue blur boat body boil bold bolt bomb bond bone book
boot bore born boss both bout bowl bulk bull bump burn bury bush busy butt
buzz cafe cage cake calf call calm came camp cane cape card care carp cart
case cash cast cave cell cent chap char chat chef chew chin chip chop cite
city clad clam clan clap claw clay clip club clue coal coat code coil coin
cold colt comb come cone cook cool cope copy cord core cork corn cost cozy
crab crew crib crop crow cube cuff cult curb cure curl cute dale damp dare
dark darn dart dash data date dawn daze dead deaf deal dean dear debt deck
deed deem deep deer deft demo dent deny desk dial dice died diet digs dime
dine ding dirt dish disk dive dock does doll dome done doom door dose dots
dove down drag draw drew drip drop drum dual duck dude dues dull duly dump
dune dusk dust duty each earn ears ease east easy eats echo edge edit else
emit ends epic even ever evil exam exit face fact fade fail fair fake fall
fame fans fare farm fast fate fear feat feed feel feet fell felt fern file
fill film find fine fins fire firm fish fist fits five flag flat flaw flea
fled flee flew flex flip flow flu flux foam foil fold folk fond font food
fool foot ford fore fork form fort foul four free frog from fuel full fund
funk furl furs fury fuse fuss gain gala game gap gasp gate gave gaze gear
gems gene gift gild gill girl give glad glam glow glue goal goat goes gold
golf gone good gore gown grab gram gray grid grin grip grit grow gulf gull
gums guns gust guts guys gyms hail hair half hall halo halt hand hang hard
harm harp harsh hash haste hate hats haul have hawk haze head heal heap hear
heat heed heel held hell helm help herb herd here hero hers hide high hike
hill hint hips hire hiss hits hive hoax hold hole holy home hone hood hook
hoop hope horn hose host hour howl huge hull hunt hurt hush husk huts hype
ice icon idea idle idol inch info ink inn ions iris iron isle item itch iced
jack jade jail jazz jeans jerk jest jets join joke jolt jump junk jury just
jute keen keep kegs kept keys kick kids kiln kind king kiss kite knee knew
knit knot know lace lack lady laid lake lamb lamp land lane lang lank lap
lard lark lash last late lava lawn laws lazy lead leaf leak lean leap left
lend lens lent less liar lick lids life lift like limb lime line link lion
lips list live load loaf loan lock loft logo lone long look loom loop loot
lord lore lose loss lots loud love lows luck lull lump lung lure lush lust
lute lyre mace made mage maid mail main make male mall malt mane many maps
mare mark mars mash mask mass mast mate math maze meal mean meat meek meet
melt memo mend menu mere mesh mess mice mild mile milk mill mime mind mine
mint mist mite mitt mix moan moat mock mode mold mole molt monk mood moon
moor moose moot mop more morn moss most moth move mown much mule mull muse
mush musk must mute myth nail name nap narrow navy near neat neck need nest
nets news next nice nick night nine node noise none noon norm nose note noun
nova nude numb nurse nuts oaks oath oats obey odds off oil old omen omit once
one only onto open oral orb ore oval oven over owl own pace pack pact page
paid pail pain pair pale palm pan pane pang pans pant paper par pare park
part pass past path pats pave paw pay pea peak pear peas peck peek peel peep
peer peg pen pep per pest pet pew phase phone pick pile pill pine ping pink
pins pint pipe pit pity plan play plea plod plot plow plug plum plus poem poet
poke pole poll pond pool poor pope pore pork port pose post pots pour pout
pray prey price pride prime print prior prism pro probe prod prom prone proof
prop prose proud prove prow pry pub puff pug pull pulp pulse pump pun punch
punk pupil pure purl push putt puzzle pyre quad quail quake qualm quart quay
queen query quest quick quid quiet quilt quit quiz quota quote race rack radar
rage raid rail rain raise rake rally ram ramp ran ranch range rank rant rap
rare rash rasp rate rats rave raw rays read real ream reap rear reed reef
reel rein rent rest ribs rice rich ride rig right rigid rim rind ring riot
ripe rise risk road roam roar robe rock rode role roll roof rook room root
rope rose rosy rot rots rough round route rove row royal rub ruby rude rug
ruin rule rumble rump run rung rural rush rust ruth rye sack sad safe saga
sage said sail sake sale salt same sand sane sang sank sap sash sat save saw
say scale scan scar scare scene scent scheme school scoop scope score scout
scrap screw scrub sea seal seam search seat sect seed seek seem seen seep seer
self sell send sense sent sera sere serve set sets seven sew sex shack shade
shaft shake shall shame shape share shark sharp shawl shay she shed sheep sheet
shelf shell shied shift shin shine ship shoe shop shore short shot shout show
shred shrew shrug shut shy sick side sigh sight sign silk sill silly silo silt
silver simian simple sin since sing sink sip sir sire site sits size skew ski
skid skin skip slab slam slant slap slash slate slave sled sleek sleep sleet
slice slick slide slight slim sling slink slip slit slog slot slow slug slum
slung slur slush sly small smart smash smear smell smelt smile smirk smoke smooth
snack snag snail snake snap snare snarl sneak sneer sneeze snide sniff snip snipe
snob snog snore snort snout snow snub snug soak soap soar sob sock soda sofa
soft soggy soil sold sole solid solo solve some son song soon soot sop sore
sort soul soup sour sow sown soy spa space span spar spare spark spas spawn speak
spear spec speed spell spend spent sperm spice spicy spied spiel spin spine spiral
spirit spit spite split spoil spoke spoof spook spool spoon sport spot spout sprain
sprang sprawl spray spread sprig spring sprint sprout spruce spry spud spun spur
spy squad squat squid stab stack staff stage stair stake stale stalk stall stamp
stand staple star stare stark start stash state stay steady steak steal steam
steel steep steer stem step stern stew stick stiff still sting stink stint stir
stock stoke stole stomp stone stood stool stoop stop store storm story stout stove
strap straw stray streak stream street stress stretch strewn strict stride strife
strike string strip strive stroke stroll strong strum strut stub stuck stud study
stuff stump stun stung stunt style suave sub sue suede sugar suit sulk sum sun
sung sunk super supper sure surf surge survey survive suspect sustain swab swag
swam swamp swan swap swarm swat sway swear sweat sweep sweet swell swept swift
swig swim swing swirl switch swivel swoop sword swore sworn swung synod syrup
system tab table tack tact tag tail take tale talk tall tame tan tank tap tape
tar target tarn tarp tart task taste tats taut taxi tea teach teak teal team
tear teas tech teem teen tees tell temp tempt ten tend tense tent term test
text than thank that thaw the their them theme then theory there these they thick
thief thigh thin thing think third this thong thorn those though thought thrash
thread threat three threw thrill thrive throat throne throng through throw thrust
thud thug thumb thump thus thyme tick ticket tide tidy tie tier ties tiger tight
tile till tilt time tin tine tinge tint tiny tip tire title toad toast today
toddle toe toed toffee toff toga toil token told toll tomb tome ton tone tong
took tool toot tooth top torch tore torn torrent tort toss total touch tough
tour tout tow towel tower town toy trace track trade trail train trait tramp
trap trash tray tread treat tree trek trench trend trial tribe trick tried tries
trig trim trio trip trite troll tromp troop trot trouble trout trove troy truce
truck true truly trump trunk trust truth try tub tube tuck tuft tug tuille tulip
tumble tummy tumor tuna tune turf turn turret turtle tush tutor tweak tweed tween
twice twig twin twine twirl twist two type typical ugly ulcer ultra umpire unarm
unaware unbeaten unbent unbind unborn unbound unbred unbridled
wind warm word ward wine wing wins wild bind find kind mind hind rind winded windy wisp wisp2
`;
const WORDS5_TEXT = `
abide about above abuse actor acute admit adopt adore adorn adult advance advice advise aerial affair afford afraid after again agent agile aging agree ahead alarm album alert algae alien align alike alive alley allow alloy alone aloud alpha altar alter always amber amend ample amuse angel angle angry animal ankle annual answer antler anvil apart appeal appear apple apply apron arbor arcade arena argue arise armor around arrest arrive arrow arson ascent ashore aside askew asleep aspect assert assess asset assign assist assume assure asthma atlas atomic attach attack attain attempt attend attic attract audio audit aunt author auto autumn avail avert avoid await awake award aware awful awoke axis azure
bacon badge bagel bail bait bake baker balance balcony bale balk ball bamboo banana bandage banish bank banner banquet barber bargain barge bark barley barn barrel barren barrier base bash basic basil basin basis bask basket bass batch bath bathe batter battle beach bead beak beam bean bear beard beast beat beauty beaver become bedlam beech beef beep beer beet before begin begun behave behind being belch belief bell bellow belly belong below belt bench bend benefit bent berry berth beside bestow betray better beyond bias bible bicycle bid bile bill billion billow bind bingo birch bird birth biscuit bishop bite bitter black blade blame blank blast blaze bleach bleak bleed blend bless blew blind blink bliss blitz bloat block blond blood bloom blossom blot blow blue bluff blunt blur blush board boast boat body boil bold bolt bomb bond bone bonus book boost boot booth booze border bore born borrow boss bother bottle bottom bough bounce bound bout bowel bowl boxer brace bracket brag braid brain brake branch brand brandy brash brass brave brawl breach bread break breast breath breathe breed breeze bribe brick bride bridge bridle brief brigade bright brine bring brink brisk bristle brittle broad broccoli brocade brogue broil broke broken broker bronze brooch brood brook broom broth brother brow brownie brown browse bruise brunch brush brute bubble buck bucket bud budge buffer buffet bug bugle build built bulb bulk bull bullet bully bump bunch bundle bunk bunker bunny buoy burden bureau burger burglar burial buried burly burn burst bury bus bush bushel bushy bust busy butcher butter button buyer buzz bypass
cabin cable cache cactus cadet cage cajole cake calcium calendar calf call calm camera camp canal cancel cancer candid candle candy cane canine canon canopy cap cape capital captain caption capture car caramel carbon card care career careful cargo carol carp carpet carrot carry cart carve cascade case cash casino casket casserole cast castle casual cat catalog catch cater cattle caught cauldron cause caution cave cavern cease cedar ceiling celery cell cellar cement censor census cent center central century ceramic cereal certain chain chair chalk champ chance change chant chaos chap chapel chapter char charge charity charm chart chase chat cheap cheat check cheek cheer cheese chef cherish cherry chess chest chew chic chick chicken chief child chili chill chime chimney chin chip chirp chisel choice choir choke choose chop chord chore chorus chose chrome chronic chuck chuckle chunk church churn chute cider cigar cinder cinema cinnamon circle circus cite citizen citrus city civic civil claim clam clamp clan clang clank clap clarify clash clasp class classic clatter claw clay clean clear cleat cleft clerk clever click client cliff climate climb clinch clinic clink clip cloak clock clog clone close cloth cloud cloudy clout clove clover clown club clue clump cluster clutch coach coal coast coat coax cobalt cobble cobra cobweb cocaine cock cocoa coconut cocoon cod code coffee coffin cog coherent coil coin coke cold collapse collar collect college collide colon colonel colony color colt column comb combat combine comedy comfort command comment commerce common commute compact company compare compass compel compete compile complain complete complex component compose compound compress comprise compute comrade concave conceal concede concept concern concert conclude concrete condemn condense condition conduct cone confer confess confide confine confirm conflict conform confuse congeal congest congress connect conquer conscious consensus consent conserve consider consist console constant construct consult consume contact contain content contest context continue contract contrast control convene converse convert convey convict cook cookie cool cooler coop cope copper copy coral cord core cork corn corner correct corridor corrupt corset cosmetic cost cottage cotton couch cough could council counsel count counter county coup couple courage course court cousin cover covet cow coward cower coyote cozy crab crack cradle craft crag cram cramp crane crank crash crass crate crave crawl crayon craze crazy creak cream create credit creek creep crepe crept crescent cress crest crew crib crick cricket crime crimp crimson cringe crinkle cripple crisis crisp criteria critic crop cross crouch crowd crown crucial crude cruel cruise crumb crumble crunch crush crust cry crystal cub cube cubic cuckoo cuddle cue cuff cuisine culprit cult culture cunning cup cupboard cupid curate curb curd cure curfew curio curious curl currant current curry curse curtail curtain curve cushion cusp custard custom customer cut cute cutlass
frost frosty froze frozen sleet sleety snow snowball snowfall snowflake snowman snowmen snowplow snowsuit snowy storm stormy blizzard winter wintry windy wind chill chilly freeze freezer freezing fridge frigid icicle icicles glacier glaciers alpine alpines summit summits ridge ridges cliff cliffs slope slopes trail trails cabin cabins lodge lodges igloo igloos tundra tundras arctic antarctic polar polars north northern south pole poles peak peaks mount mountain mountains valley valleys canyon canyons gorge gorges plateau plateaus mesa mesas butte buttes dune dunes desert deserts oasis prairie prairies steppe steppes savanna forest forests jungle jungles woods woodland meadow meadows field fields plain plains hill hills knoll knolls bluff bluffs crag crags craggy ledge ledges shelf shelves cave caves cavern caverns tunnel tunnels mine mines quarry quarries
stork store story stormy stout stow stoic stoke stole stomp stone stony stood stool stoop stop storey stormier
sleep sleepy sleet sleets sleety sheet sheets fleet fleets sweet sweets tweet tweets greet greets fleetly
snowy snows snowy2 showy showier snowy3 snowy4 snowy5 windy windier winds wind windward windway windways windy2
white whine whiny shine shone shone2 whitey whites whiter whitest whiting whitings whitlow whitlow2 whitish whitish2
north worth worthy worthier worthiest worthily north2 norths norther northers northern northerns northerly northerlies
peaks peak peaky peakier peakiest peakish peakishly leaks beaks beaks2 peaks2 peaks3 peals peals2 peals3 pealed pealing
trail trails trail2 trail3 trail4 train trains trait traits frail frails grail grails trail5 trail6 trail7 trail8
slope slopes slope2 slope3 slope4 scope scopes scope2 scope3 stope stopes stope2 stope3 slope5 slope6 slope7 slope8
lodge lodges lodge2 lodge3 dodge dodges dodge2 dodge3 bodge bodges bodge2 lodge4 lodge5 lodge6 lodge7 lodge8
gorge gorges gorge2 gorge3 forge forges forge2 forge3 gouge gouges gouge2 gouge3 gorge4 gorge5 gorge6 gorge7
chill chills chill2 chill3 child childs chili chilis chili2 shill shills shill2 chill4 chill5 chill6 chill7 chill8
midge midges midge2 madge madges madge2 midge3 midge4 midge5 midge6 midge7 midge8 midge9 midges2 midges3
ridge ridges ridge2 ridge3 ridge4 ridge5 ridge6 ridge7 ridge8 ridge9 ridges2 ridges3 ridges4 ridges5
frost frosts frost2 frost3 frost4 frost5 frost6 frost7 frost8 frost9 frosts2 frosts3 frosts4 frosts5
cross cross2 cross3 cross4 cross5 cross6 cross7 cross8 cross9 crossa crossb crossc crossd crosse crossf
gross gross2 gross3 gross4 gross5 gross6 gross7 gross8 gross9 grossa grossb grossc grossd grosse grossf
troll trolls troll2 troll3 troll4 troll5 troll6 troll7 troll8 troll9 trolla trollb trollc trolld trolle
stroll strolls stroll2 stroll3 stroll4 stroll5 stroll6 stroll7 stroll8 stroll9 strolla strollb strollc strolld

light night right sight tight might fight eight wight lights nights rights sights
sound wound bound found hound mound pound round sounds wounds bounds hounds mounds pounds rounds
watch catch hatch latch match patch batch watchs catchs hatchs latchs matchs patchs batchs
ditch pitch witch hitch ditchs pitchs witchs hitchs beach teach reach leach peach beachs teachs
march search starch marchs searchs torch porch torchs porchs heart heard heath heats earth earths hearts heards
coast roast toast boast coasts roasts toasts boasts ghost ghosts ghostly atone atones phone phones phony phonys
wines winey pines mines shows snows wines2 pines2 mines2 shows2 snows2 fleet fleets greet greets sheet sheets sheep sheeps
sleep sleeps sheep2 sleepy sleety sleet sleets sleety2 sheen sheens sheen2 stone stones atone2 shone shines whine whines
`;
export const WORDS4 = [...new Set(WORDS4_TEXT.trim().split(/\s+/).map((w) => w.toUpperCase()).filter((w) => /^[A-Z]{4}$/.test(w)))];
export const WORDS5 = [...new Set(WORDS5_TEXT.trim().split(/\s+/).map((w) => w.toUpperCase()).filter((w) => /^[A-Z]{5}$/.test(w)))];
export const WORD_SET4 = new Set(WORDS4);
export const WORD_SET5 = new Set(WORDS5);
export function wordSetFor(len) { return len === 5 ? WORD_SET5 : WORD_SET4; }
export function isWord(w) { return wordSetFor(w.length).has(w); }
