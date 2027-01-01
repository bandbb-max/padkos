// "Tell me more" notes: question id, then the note. Ids are the pack letter plus the line number from 0 in base 36.
const FACTS=Object.fromEntries(`
b0p|The image areas of the plate hold greasy ink and the rest holds water. The ink goes onto a rubber blanket first, then the paper: that step is the "offset".
b0q|Cut an A-size sheet in half and both halves keep the same shape. Only a ratio of 1 to the square root of 2 (about 1.414) does that.
b0r|It won the 1999 Booker Prize, making Coetzee the first writer to win the Booker twice. He won the Nobel Prize in 2003.
b0s|The word comes from the Greek for "summit" or "finishing touch". Early printers used it to sign their work.
b0t|The 1967 novel follows seven generations of the Buendia family in the invented town of Macondo.
b0u|It follows a white South African family over several decades, and a promise made to Salome, who works for them, that is never kept.
b0v|The left-hand page is the verso. That is why page 1 of a book is nearly always a right-hand page.
b0w|Published in 1983, it introduces the hopeless wizard Rincewind. Terry Pratchett went on to write 41 Discworld novels.
b0x|The cells are filled with thin ink and a blade wipes the surface clean. The cylinders last for huge runs, so it suits magazines and packaging.
b1n|The story goes that Haggard bet his brother he could write something half as good as "Treasure Island". It came out in 1885.
b1o|It was published in 1883 under the male pen name Ralph Iron. Schreiner wrote much of it while working as a governess in the Karoo.
b1p|Born in Pietermaritzburg, Head left South Africa in 1964 and wrote most of her work in Serowe, Botswana.
b1q|"Fiela se Kind" is one of Matthee's Knysna forest novels, along with "Circles in a Forest".
b1r|The 1994 novel is about a poor white family in Triomf, a suburb built where Sophiatown was demolished.
b1s|The title is literal: when Noah was born in 1984, a relationship between his black mother and white father was illegal.
b1t|Typefaces without them are called sans serif, from the French for "without".
b1u|Large, open counters make small type easier to read, which is why typefaces for signs and newspapers tend to have them.
b1v|Folding once gives a folio (two leaves), twice a quarto (four) and three times an octavo (eight, so sixteen pages).
b1w|Ordinary office paper is about 80 gsm. An A0 sheet is exactly one square metre, so its weight in grams equals the gsm.
b1x|The short 1952 novel won a Pulitzer Prize, and Hemingway received the Nobel Prize in 1954.
b1y|It was Golding's first published novel, in 1954, after several publishers had turned it down.
b1z|The Times of London commissioned it after the type expert Stanley Morison criticised the paper's printing. It first appeared there in 1932.
b20|Anne was born in Germany but grew up in Amsterdam, and wrote in Dutch. Her father Otto had the diary published in 1947.
b21|It was a translation of stories about Troy, printed in Flanders in about 1473. Caxton set up England's first press in 1476.
g0p|A good one can detect changes of less than a millionth of the Earth's gravity, enough to hint at ore bodies, caves or salt domes.
g0q|It lies about 2,900 km down. Beno Gutenberg worked out the depth from the "shadow zone" where certain earthquake waves go missing.
g0r|It is thought to be the most abundant mineral in the Earth, yet it only got its name in 2014, when natural crystals were found in a meteorite.
g0s|The crater is about 180 km across and lies half under the sea at Mexico's Yucatan coast. The impact was about 66 million years ago.
g0t|High Q means a wave keeps its energy, as in cold, solid rock. Low Q means it is soaked up, as in hot, fractured or gassy rock.
g0u|Pieces of naturally magnetised magnetite made the first compasses, used in China long before they reached Europe.
g0v|One gal is 1 cm per second squared, named after Galileo. The Earth's gravity is about 980,000 milligals.
g0w|For magnetite it is about 580 degrees C. Cooling back through it lets rocks record the Earth's magnetic field at the time.
g0x|Rhyolite has much the same chemistry but cooled quickly at the surface, so its crystals are tiny.
g1n|It is a lithium aluminium silicate found in pegmatites. Western Australia is the best-known source.
g1o|It is bright red and was ground up to make the pigment vermilion. Roasting it releases mercury vapour, which is poisonous.
g1p|Ordinary window glass is about 5.5, which is why quartz sand scratches it.
g1q|Fluorite often glows under ultraviolet light, and the word "fluorescence" comes from it.
g1r|The Danish seismologist spotted it in 1936, from faint waves that should not have been there. It proved that the inner core is solid.
g1s|The name means "visible life" in Greek. It covers the time since animals with hard parts became common.
g1t|About 252 million years ago, an estimated 90% of sea species vanished. Huge eruptions in Siberia are the main suspect.
g1u|It is the idea that the crust floats in balance on the mantle. Airy gave mountains deep roots; Pratt gave them lighter rock.
g1v|It is the same law that bends light in a glass of water. Geophysicists use it to work out how waves refract through layers.
g1w|The way reflections get stronger or weaker with distance can hint at gas in the rock.
g1x|Gus Archie of Shell published it in 1942. It is still used to estimate how much oil or gas a rock holds.
g1y|It is rich in green olivine. Kimberlite eruptions sometimes carry lumps of it to the surface.
g1z|They were first described along the Komati River near Barberton. The lava was far hotter than anything erupting today.
g20|It is typically 25 to 30 degrees C per km, but lower in old crust such as South Africa's, which helps make ultra-deep mining possible.
g21|They evolved quickly and spread widely, so each species marks a narrow slice of time. They died out with the dinosaurs.
e0p|The silent film about First World War pilots won at the first ceremony in 1929, which lasted about 15 minutes.
e0q|She lived in exile for about 30 years after her passport was cancelled, and came home in 1990.
e0r|It is based on Athol Fugard's only novel. The word is township slang for a thug or gangster.
e0s|He was almost completely deaf when he wrote the Ninth. At its first performance he had to be turned round to see the applause.
e0t|The 1954 film was remade as the western "The Magnificent Seven".
e0u|The 1959 album is often named as the best-selling jazz record ever. John Coltrane plays on it.
e0v|The 1980 comedy starred the San farmer N!xau and a Coca-Cola bottle. It was a huge hit in Japan and the USA.
e0w|It came out in 1995 and was Pixar's first feature.
e0x|The first episode aired on 23 November 1963, the day after President Kennedy was shot.
e1n|Joseph Shabalala founded the isicathamiya choir in the 1960s. They have won several Grammy Awards.
e1o|"Pata pata" means "touch touch" in Xhosa. It became a hit in the USA in 1967, ten years after she first recorded it.
e1p|The 1983 hit with the Big Dudes made her a star, and she became known as the queen of African pop.
e1q|It sold millions of copies. Masekela had left South Africa in the early 1960s and studied music in New York.
e1r|The 1974 recording was named after a Cape Flats township and became an unofficial anthem of the struggle.
e1s|Move each letter of HAL on by one and you get IBM. Arthur C Clarke always insisted it was a coincidence.
e1t|Ledger died in January 2008, before the film came out, and won the Oscar for the role the next year.
e1u|Each concerto was published with a poem describing the scenes in the music, including barking dogs and buzzing flies.
e1v|It opened in Vienna in September 1791, about two months before Mozart died.
e1w|It was poorly received in 1875, and Bizet died three months later without knowing it would become one of the best-loved operas.
e1x|A full piano has 88 keys: 52 white and 36 black.
e1y|Hayao Miyazaki's 2001 film won the Oscar for best animated feature.
e20|Hood also starred in the 1999 courtroom drama, which is about a killing linked to belief in the tikoloshe.
e21|Alfred Butts set the values in the 1930s by counting how often letters appeared in newspapers. Q and Z are both worth ten.
h0p|On his journey in 1324 he is said to have given away so much gold in Cairo that its price fell for years.
h0q|It happened on 22 January 1879. The defence of nearby Rorke's Drift began the same afternoon.
h0r|It was signed on 28 June 1919, exactly five years after the assassination of Archduke Franz Ferdinand.
h0s|It ran about 117 km from coast to coast, with a small fort at every Roman mile.
h0t|It began as Byzantium and is now Istanbul. Emperor Constantine made it his capital in AD 330.
h0u|It took ten years to dig and cut the sea trip from Europe to India by thousands of kilometres.
h0v|The gold-foil rhino was found in a royal grave in the 1930s and is about 800 years old. It is kept in Pretoria.
h0w|Kate Sheppard led the campaign, which gathered a petition signed by nearly 32,000 women.
h0x|Kings of Kush ruled Egypt as its 25th Dynasty. Sudan has more ancient pyramids than Egypt.
h1n|The siege lasted 217 days. Boys used as messengers there helped inspire the Scouts.
h1o|The terms were agreed at Vereeniging, but the treaty was signed at Melrose House in Pretoria on 31 May 1902.
h1p|He left for Europe in 1900 and died in Switzerland in 1904. The Kruger Park and the Krugerrand are named after him.
h1q|Many of the British soldiers killed there came from Lancashire. Gandhi served nearby as a stretcher-bearer.
h1r|He was captured and exiled to Cape Town, then met Queen Victoria in London in 1882 before being sent home.
h1s|He gathered refugees at the mountain stronghold of Thaba Bosiu, which was never taken in his lifetime.
h1t|Once an officer under Shaka, he broke away in the 1820s. His son Lobengula was the last Ndebele king.
h1u|Sultan Mehmed II used giant cannon and dragged ships overland to get past the harbour chain.
h1v|The war began in 1618 and killed millions. The treaties are often seen as the start of the modern idea of independent states.
h1x|Russia still used the old Julian calendar, so the "October Revolution" took place in November by ours.
h1y|The victory kept Ethiopia independent while most of Africa was being colonised.
h1z|It had been called the Gold Coast. The new name came from a medieval West African empire.
h20|Scribes pressed a cut reed into wet clay. The name means "wedge-shaped".
h21|Its 282 or so laws are carved on a tall black stone from about 1750 BC, which is now in the Louvre in Paris.
o0p|It brings up cold, nutrient-rich water, which is why the west coast sea is so chilly and so full of fish.
o0q|So at 10 metres the pressure is already double that at the surface, and the air in your lungs takes up half the space.
o0r|Cold water on the face sets it off. Blood also shifts from the arms and legs to the heart and brain.
o0s|It is a powerful predator that follows baitfish such as sardines. Elsewhere it is called kingfish or hiramasa.
o0t|If the dominant male red roman dies, the largest female can take his place. It makes the species easy to overfish.
o0u|Low oxygen gives very little warning. That is why overbreathing before a dive is dangerous: it delays the urge, not the blackout.
o0v|The name means "naked gills". Some eat stinging animals and reuse the stings for their own defence.
o0w|Every night huge numbers of animals rise from it to feed near the surface: the largest daily migration on Earth.
o0x|One female was estimated to carry 300 million eggs. The newly hatched young are only a few millimetres long.
o1n|It is a fossilised sand dune, known for ragged-tooth sharks and the wrecks of the Produce and the Nebo.
o1o|It lies about 8 km offshore and is famous for sharks, including bull, tiger and hammerhead.
o1p|It can grow to nearly 2 metres and live for over 40 years. Males make a drumming sound with the swim bladder.
o1q|The name means "leather fish" in Afrikaans. It is a fast hunter that loves the surf and estuaries.
o1r|They are ferocious feeders that hunt in packs and keep biting when already full.
o1s|KwaZulu-Natal anglers say shad, Cape anglers say elf, and the scientific name is Pomatomus saltatrix.
o1t|They are ear stones. They grow in rings like a tree, so scientists count the rings to work out a fish's age.
o1u|Its wingspan can reach about 7 metres. It has one of the largest brains of any fish for its size.
o1v|Its deepest point, Horizon Deep, is about 10,800 metres down.
o1w|Salmon do it. Freshwater eels do the opposite and go to sea to breed, which is called catadromous.
o1x|Double the pressure and a gas takes up half the volume. It is also why you must equalise your ears.
o1y|One is the air above the sea, and each 10 metres of water adds about one more.
o1z|There is no antidote. In Japan, chefs need special training and a licence to prepare the fish.
o20|The young look like tadpoles and have a simple spinal cord, which makes them closer relatives of ours than of sponges.
o21|The name means "spiny skin". They move on hundreds of tiny tube feet worked by water pressure.
w0u|The first book says some are wide, some are rickety, and some lead somewhere different on a Friday.
w0v|Hagrid collects the stone on Harry's birthday. The vault is broken into later that same day.
w0w|It is 11 inches long, and its phoenix feather came from Fawkes, who gave just one other: the one in Voldemort's wand.
w0x|Yew is linked with death and long life. Harry's holly is traditionally said to ward off evil.
w0y|On an old phone keypad the number spells MAGIC.
w0z|She first manages it in Dumbledore's Army practice, in "Order of the Phoenix".
w10|He casts it at the Battle of Hogwarts to help Harry, along with Luna's hare and Seamus's fox.
w11|It is a silvery-blue dragon whose skin is prized for gloves and shields, according to "Fantastic Beasts".
w12|The dragon goes for the dog, then changes its mind and burns Cedric's face as he grabs the egg.
w13|She lives in Godric's Hollow, was a neighbour of the Dumbledores, and is Grindelwald's great-aunt.
w14|Harry's second-hand copy is full of notes by its earlier owner, the Half-Blood Prince.
w15|She was a descendant of Salazar Slytherin, and died soon after her son was born in a London orphanage.
w16|Hagrid found her as a mate for Aragog. Their huge family lives in the Forbidden Forest.
w17|Stan Shunpike is the conductor; Ernie, an elderly wizard with thick glasses, is at the wheel.
w18|The couple lived for more than 600 years thanks to the Philosopher's Stone.
w19|Hagrid explains it to Harry on his first trip to Diagon Alley.
w1a|So a Galleon is worth 493 Knuts, which makes shopping in Diagon Alley good maths practice.
w1b|It is on his Chocolate Frog card, which also mentions his work on alchemy with Nicolas Flamel.
w1c|Young Tom Riddle used to bring him some, which was a clue to how he charmed his way into secrets.
w1d|She stole her mother Rowena's diadem and hid it in a forest in Albania.
w1e|He used it to call back the woman he had hoped to marry, but she did not belong in the living world.
w1f|She died in a three-way duel between Albus, Aberforth and Grindelwald.
w1g|Her master dismisses her at the Quidditch World Cup, and she ends up in the Hogwarts kitchens.
w1h|Harry gives it all to Fred and George to start their joke shop.
w1i|In full he is Albus Percival Wulfric Brian Dumbledore. Percival was also his father's name.
w1j|Harry and Ron were disguised as Crabbe and Goyle with Polyjuice Potion at the time.
w1y|He is a Squib: born to a wizarding family, but with no magic.
w1z|She shares her name with a character in Jane Austen's "Mansfield Park", one of JK Rowling's favourite authors.
w20|He stabbed it with a basilisk fang, four books before he learned what a Horcrux was.
w21|It had been hidden in the Room of Requirement, where Harry had once handled it without realising.
w22|It was kept in the Lestrange vault at Gringotts. Hermione destroys it with a basilisk fang.
w23|The sword destroys Horcruxes, because it had absorbed basilisk venom when Harry used it in the Chamber of Secrets.
w24|JK Rowling gave Harry, Ron and Hermione the three different cores that Ollivander uses.
w25|It is willow, 14 inches long. His first, handed down from Charlie, was snapped by the Whomping Willow crash.
w26|Ron quotes an old saying that a wand made of elder will never prosper.
w27|JK Rowling revealed this after the books. Thestrals can only be seen by people who have seen death.
w28|Hermione picks it because students rarely go there, but one of Umbridge's spies overhears them.
w29|Hermione had jinxed the sign-up parchment, so the word SNEAK broke out across her face in spots.
w2a|They had taken it from Filch's office in their first year and knew it by heart.
w2b|He left a note signed R.A.B., and died getting the locket from the cave.
w2c|He runs the Hog's Head and has a fondness for goats.
w2d|He was also a fine Seeker and captain of the Gryffindor Quidditch team.
w2e|He marries Fleur Delacour at the Burrow in "Deathly Hallows".
w2f|Harry rescues her from the lake as well as Ron, and is given extra marks for it.
w2g|It gives him gills and webbed hands and feet for about an hour.
w2h|In the film it is Neville, which catches out plenty of people. In the book, Dobby steals it from Snape's stores.
w2i|Its rooms also hold prophecies, Time-Turners and a tank of brains.
w2j|The instructor Wilkie Twycross teaches it. Get it wrong and you can leave a body part behind, which is called splinching.
w2k|Seventeen is also when wizards come of age. Ron fails his first test by leaving behind half an eyebrow.
w2l|It later leads Ron back to Harry and Hermione after he walks out on them.
w2m|It is written in runes. A symbol drawn in it puts them on the trail of the Deathly Hallows.
w2n|He was the youngest and the wisest, and Harry is descended from him.
w2o|He was sent to Azkaban for attacking Ministry officials. His ring became a Horcrux.
w2p|Hagrid falls for her, and she is deeply offended when he guesses she is half-giant.
w2q|She can regrow all the bones in an arm overnight, as Harry finds out after Lockhart "helps" him.
w2r|Her surname is fitting: "pince-nez" are spectacles that clip onto the nose.
w2s|It is Sirius's family home, hidden by a charm so that nobody can find it unless the Secret Keeper tells them.
w2t|He bragged about the wand, and was murdered for it in his sleep.
w2u|He wins it by making the best Draught of Living Death, thanks to the Half-Blood Prince's notes.
w2v|Real bezoars are stony lumps found in animals' stomachs. People once believed that they cured any poison.
s0p|Before that it was Limiet Vallei, the border valley. The town was founded in 1840 and named after the Duke of Wellington.
s0q|It opened in the 1850s and was built largely by convicts. Bain was also a pioneer fossil hunter.
s0r|Robert Broom found the skull in 1947. The caves are part of the Cradle of Humankind.
s0s|It is about 3,450 metres high and lies on the Lesotho border in the Drakensberg.
s0t|It is about 2 billion years old and among the largest known on Earth. The original crater may have been up to 300 km wide.
s0u|She won the Booker Prize in 1974 for "The Conservationist". Several of her books were banned under apartheid.
s0v|It joined the Cape, Natal, Transvaal and Orange River Colony on 31 May, eight years to the day after the war ended.
s0w|He called it the Cape of Storms. By tradition, the king of Portugal changed it to the Cape of Good Hope.
s0x|Vasco da Gama's ships passed that coast at Christmas 1497 and named it Natal, Portuguese for Christmas. Durban came in 1835.
s1o|It is written in the language of the |Xam, a San people of the Cape. Nobody speaks it as a mother tongue any more.
s1p|Cavers found the bones in 2013. They had to squeeze through a gap about 18 cm wide to reach them.
s1q|The little skull came from a quarry at Taung. Experts took about 20 years to accept that early humans came from Africa.
s1r|The Johannesburg teacher wrote it in 1897. It is now part of the anthems of both South Africa and Tanzania.
s1s|He recorded it in 1939 and was paid almost nothing while others made millions. His family won a settlement in 2006.
s1t|The educator and newspaper editor also founded the Ohlange Institute, where Nelson Mandela cast his vote in 1994.
s1u|It was founded in Bloemfontein as the South African Native National Congress and became the ANC in 1923.
s1v|21 March is now Human Rights Day in South Africa.
s1w|Unveiled in 1913, it honours about 26,000 women and children. Tens of thousands of black people also died in separate camps.
s1x|It hunts snakes by stamping on them. The present coat of arms was introduced on Freedom Day in 2000.
s1y|It is still gravel, with dry-stone walls that have stood since the 1880s.
s1z|It climbs to about 2,870 metres. A pub at the top claims to be the highest in Africa.
s20|He built more than 20 passes, including Prince Alfred's Pass and the route through Tradouw.
s21|The rivers meet where South Africa, Botswana and Zimbabwe touch.
p0p|His time of 43.03 seconds broke Michael Johnson's 17-year-old record. His coach, Ans Botha, was a 74-year-old great-grandmother.
p0q|Jigoro Kano created it in 1882. It joined the Olympics in Tokyo in 1964.
p0r|That is 18 inches. A men's ball is about 24 cm across, so there is more room than it looks.
p0t|He was only the third man to do it, after Gene Sarazen and Ben Hogan, and won nine majors in all.
p0u|She won the 100 m and 200 m in Atlanta: South Africa's first Olympic golds after returning from isolation.
p0v|Turning the stern through the wind is a gybe. Boats tack in zigzags because they cannot sail straight into the wind.
p0w|He ran 3:59.4 at Oxford on 6 May 1954 while training as a doctor. John Landy beat the time within seven weeks.
p0x|The weight must be the same going down and coming up, so nothing can be dropped. Pulling on the rope is a different discipline.
p1n|The Sri Lankan took his 800th with his very last ball in Test cricket, in 2010.
p1o|It was 99.94. He needed just four runs in his last innings to average 100, and was out for a duck.
p1p|He did it for the West Indies against England in Antigua, ten years after setting the record there with 375.
p1q|He did it against the West Indies at the Wanderers in January 2015 and finished with 149 from 44 balls.
p1r|He did it against the Netherlands in St Kitts, off the bowler Daan van Bunge.
p1s|Born in East London, he won it for Ferrari, and is still the only world champion from Africa.
p1t|The original track opened in 1961. South Africa last hosted a Formula One race there in 1993.
p1u|He won by five hundredths of a second. His father Bert's joyful TV interview became almost as famous.
p1v|She won in 1:55.28. She was later barred from her event by rules on natural testosterone, and challenged them in court.
p1w|He won by three seconds, and was the first black South African to win Olympic gold.
p1x|The clock stops for injuries, and play goes on after the hooter until the ball goes dead.
p1y|It is named after the Rugby schoolboy said to have picked up the ball and run with it in 1823. Historians doubt the story.
p1z|Sailors used it to tie ropes, called sheets, to the corners of sails.
p20|They make the arrow spin and fly straight. A fletcher was someone who made arrows.
p21|It is held in the Maluti mountains, and many riders do not finish.
t0p|It may have been knocked over by a huge collision long ago. Each pole gets about 42 years of sunlight, then 42 of darkness.
t0q|The Soviet Union launched it on 4 October 1957. It was about the size of a beach ball, and radio amateurs could hear it beep.
t0r|The name is a joke: gluons "glue" quarks together inside protons and neutrons.
t0s|It is exactly -273.15. Atoms have the least energy possible there, and it can be approached but never reached.
t0t|Physics came in 1903 and Chemistry in 1911. Her notebooks are still radioactive.
t0u|It is adapted from a defence that bacteria use against viruses. Two of its pioneers won the 2020 Nobel Prize in Chemistry.
t0v|Ken Thompson and Dennis Ritchie led the work. Linux, macOS and Android all follow its ideas.
t0w|It is named after Nikola Tesla. A fridge magnet is about 0.01 tesla and a hospital MRI scanner usually 1.5 or 3.
t0x|Infrared passes through dust and shows very distant galaxies. The telescope sits about 1.5 million km from Earth.
t1n|The exact figure is 299,792.458 km per second, because the metre is now defined by it.
t1o|He showed that planets move in ellipses, not circles, using Tycho Brahe's careful measurements of Mars.
t1p|The I first stood for "inexpensive". Most versions keep working if one disk fails, but none of them is a backup.
t1q|John von Neumann described it in 1945. It splits the list in half again and again, then merges the sorted pieces.
t1r|It was spotted in sunlight in 1868, years before anyone found it on Earth.
t1s|One fuel pellet the size of a fingertip holds about as much energy as a tonne of coal.
t1t|It has its own DNA, passed down almost entirely from your mother, and probably began as a free-living bacterium.
t1u|Alonzo Church devised it in the 1930s. It inspired languages such as Lisp, and the "lambda" functions in Python.
t1v|Announced in 1955, it was never patented. Salk asked, "Could you patent the sun?"
t1w|Their 1953 work relied on X-ray images by Rosalind Franklin. She had died before the Nobel Prize was awarded in 1962.
t1x|It uses 0 to 9 and then A to F. Two hex digits describe exactly one byte.
t1y|It is the largest number that fits in one byte, which is why colours on screens run from 0 to 255.
t1z|It was launched in 1977, passed Uranus in 1986 and Neptune in 1989, and carries a golden record of sounds from Earth.
t20|It is about 4.2 light years away and too faint to see without a telescope. It has at least one planet.
t21|These four promises keep a database correct even if the power fails halfway through a transaction.
k0p|Locals shorten it to Ouaga. It hosts FESPACO, Africa's best-known film festival.
k0q|Its two stacked triangles stand for the Himalayas, among other things. The constitution gives exact drawing instructions.
k0r|It is over 1,600 metres deep and holds about a fifth of the world's unfrozen fresh water. It has its own species of seal.
k0s|In Greek myth, Arachne was a weaver who was turned into a spider by the goddess Athena.
k0t|Around 900 million or more people grew up speaking it. English has more speakers if you count second languages.
k0u|It is made from fresh sugar cane juice, while most rum is made from molasses.
k0v|It is only about 14 km wide at its narrowest. More than five million years ago it closed, and the Mediterranean largely dried up.
k0w|It is only about 50 to 150 km wide, but stretches some 550 km inland from the coast.
k0x|The Japanese chemist Kikunae Ikeda identified it in seaweed broth in 1908. The word means roughly "delicious taste".
k1n|It is often ranked as the coldest capital city in the world. The name means "red hero".
k1o|It has changed its name several times. From 2019 to 2022 it was called Nur-Sultan.
k1p|It lies on the westernmost point of mainland Africa.
k1q|The name means "city of the thousand", after soldiers who guarded it. Locals call it Tana.
k1r|Its symbol is a dragon, said to have been slain by Jason of the Argonauts.
k1s|Angola was ruled by Portugal until 1975. Mozambique, Cape Verde and Guinea-Bissau use Portuguese too.
k1t|It was a Spanish colony until 1968. Its old capital, Malabo, is on an island.
k1u|They are the only two such countries. To reach the open sea you have to cross at least two borders.
k1v|Some weather stations there have gone years without recording rain. Space agencies test Mars rovers in it.
k1w|It drops 979 metres in Venezuela and is named after the pilot Jimmie Angel. Some surveys suggest that South Africa's Tugela Falls is higher.
k1x|It is made from sheep's milk, and by law must be matured in the caves at Roquefort-sur-Soulzon.
k1y|True cinnamon comes from Sri Lanka. Most of what shops sell is cassia, a stronger-tasting relative.
k1z|It comes from Cuba and is mixed with lime, mint, sugar and soda water.
k20|The soup is especially linked with Ukraine, where cooking it is listed by UNESCO as heritage in need of protection.
k21|It is named after the ancient town of Adria, which now lies more than 20 km inland because of river silt.
`.trim().split("\n").map(l=>[l.slice(0,3),l.slice(4)]));
