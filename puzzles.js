const EVENTS=`-2560|Great Pyramid of Giza finished (about)
-776|First recorded ancient Olympic Games
-44|Julius Caesar assassinated
79|Vesuvius buries Pompeii
1066|Battle of Hastings
1215|Magna Carta sealed
1347|Black Death reaches Europe
1455|Gutenberg Bible printed (about)
1488|Dias rounds the Cape
1492|Columbus reaches the Americas
1498|Vasco da Gama reaches India by sea
1522|First voyage around the world completed
1564|Shakespeare born
1610|Galileo sees Jupiter's moons
1652|Van Riebeeck lands at the Cape
1666|Great Fire of London
1687|Newton publishes his Principia
1776|American Declaration of Independence
1789|Storming of the Bastille
1796|Jenner's first smallpox vaccination
1815|Battle of Waterloo
1838|Battle of Blood River
1859|Darwin's On the Origin of Species published
1867|First diamond found near Hopetown
1869|Suez Canal opens
1876|Bell patents the telephone
1886|Gold rush begins on the Witwatersrand
1889|Eiffel Tower opens
1899|Anglo-Boer War of 1899 begins
1903|Wright brothers' first powered flight
1905|Cullinan diamond found
1910|Union of South Africa formed
1912|Titanic sinks
1914|First World War begins
1922|Tutankhamun's tomb opened
1928|Fleming discovers penicillin
1938|Living coelacanth caught off South Africa
1945|Second World War ends
1953|Everest first climbed
1957|Sputnik 1 launched
1961|Gagarin orbits the Earth
1967|First human heart transplant, Cape Town
1969|First Moon landing
1971|First email sent between computers
1976|Soweto uprising
1977|First Star Wars film released
1985|Wreck of the Titanic found
1989|Berlin Wall falls
1990|Mandela released from prison
1991|The first website goes online
1994|South Africa's first democratic election
1995|Springboks' first World Cup win
1996|Dolly the sheep born
2001|Wikipedia launched
2004|Facebook launched
2007|First iPhone goes on sale
2010|South Africa hosts the football World Cup
2012|Higgs boson discovery announced
2015|Homo naledi announced
2018|Cape Town's "Day Zero" water crisis peaks
2021|James Webb Space Telescope launched`.trim().split('\n').map(l=>{const [y,t]=l.split('|');return{y:+y,t}});
const WORDS=`beach braai cream table chair stone river ocean shark whale squid coral plant bread toast lemon mango peach grape apple berry melon olive onion sugar spice honey salad pizza pasta sauce knife spoon plate glass clock light night storm cloud frost windy rainy sunny earth world globe space orbit comet lunar solar metal steel brass wagon train plane truck canoe yacht wheel brake motor horse zebra camel sheep tiger hyena eagle robin finch crane heron goose snake gecko mouse puppy kitty pearl amber topaz ivory scarf shirt skirt dress shoes boots jeans piano flute drums banjo music dance waltz tango opera actor movie novel story verse print paper pages cover title draft write speak shout laugh smile frown sleep dream awake brave proud happy angry eager quiet noisy quick swift smart clean dirty heavy thick rough sharp blunt sweet salty fresh stale round curve angle point score match rugby medal track field coach tower house villa cabin hotel motel shelf couch porch floor stair brick green brown black white khaki mauve seven eight three first third fifth ninth month today early later never often north south coast shore cliff ridge delta marsh swamp grass bloom petal thorn roots trunk maple cedar acorn chess cards bingo dance party guest feast lunch snack cocoa crisp juice water drink frame photo brush paint craft bench ladle grill stove flame spark smoke ember torch crown queen royal noble judge chief guard baker miner pilot nurse tutor uncle aunty niece twins child elder heart brain elbow wrist ankle thumb spine lungs stage magic trick prize trust peace` .split(/\s+/).filter((w,i,a)=>w.length===5&&a.indexOf(w)===i);
