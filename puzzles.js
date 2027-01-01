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
2021|James Webb Space Telescope launched
-753|Rome founded, by tradition
-490|Battle of Marathon
-323|Alexander the Great dies
-221|China united under its first emperor
476|Last Roman emperor in the West deposed
800|Charlemagne crowned emperor
1271|Marco Polo sets out for Asia
1453|Constantinople falls to the Ottomans
1503|Leonardo starts the Mona Lisa (about)
1517|Martin Luther's Ninety-five Theses
1543|Copernicus puts the Sun at the centre
1588|Spanish Armada defeated
1602|Dutch East India Company founded
1605|First part of Don Quixote published
1620|The Mayflower sails to America
1688|Main group of Huguenots reaches the Cape
1755|Great Lisbon earthquake
1769|James Watt patents his steam engine
1781|Uranus discovered
1783|First crewed hot-air balloon flight
1804|Haiti declares independence
1806|Britain takes the Cape for the second time
1820|British settlers land in the Eastern Cape
1824|Beethoven's Ninth first performed
1837|Queen Victoria takes the throne
1848|Gold found in California
1861|American Civil War begins
1871|Stanley finds Livingstone
1879|Battle of Isandlwana
1883|Krakatoa erupts
1893|New Zealand women win the vote
1895|X-rays discovered
1896|First modern Olympics, in Athens
1901|First Nobel Prizes awarded
1908|Ford Model T launched
1911|Amundsen reaches the South Pole
1917|Bolsheviks take power in Russia
1927|Lindbergh flies solo across the Atlantic
1929|Wall Street crash
1930|First football World Cup
1932|Sydney Harbour Bridge opens
1947|Kon-Tiki crosses the Pacific
1948|Britain's National Health Service starts
1955|Rosa Parks refuses to give up her seat
1956|Women march to the Union Buildings
1959|Antarctic Treaty signed
1960|"Wind of change" speech in Cape Town
1962|Cuban missile crisis
1964|Mandela sentenced in the Rivonia Trial
1970|Apollo 13 returns safely
1972|Apollo 17, the last Apollo Moon landing
1973|Sydney Opera House opens
1975|Mozambique and Angola become independent
1979|Jody Scheckter wins the Formula One title
1980|Zimbabwe becomes independent
1981|First Space Shuttle flight
1984|Desmond Tutu wins the Nobel Peace Prize
1986|Chernobyl disaster
1997|First Harry Potter book published
1998|Google founded
2003|Human Genome Project declared complete
2005|YouTube launched
2006|Pluto reclassified as a dwarf planet
2009|First Avatar film released
2013|Nelson Mandela dies
2019|First image of a black hole released`.trim().split('\n').map(l=>{const [y,t]=l.split('|');return{y:+y,t}});
const WORDS=`beach braai cream table chair stone river ocean shark whale squid coral plant bread toast lemon mango peach grape apple berry melon olive onion sugar spice honey salad pizza pasta sauce knife spoon plate glass clock light night storm cloud frost windy rainy sunny earth world globe space orbit comet lunar solar metal steel brass wagon train plane truck canoe yacht wheel brake motor horse zebra camel sheep tiger hyena eagle robin finch crane heron goose snake gecko mouse puppy kitty pearl amber topaz ivory scarf shirt skirt dress shoes boots jeans piano flute drums banjo music dance waltz tango opera actor movie novel story verse print paper pages cover title draft write speak shout laugh smile frown sleep dream awake brave proud happy angry eager quiet noisy quick swift smart clean dirty heavy thick rough sharp blunt sweet salty fresh stale round curve angle point score match rugby medal track field coach tower house villa cabin hotel motel shelf couch porch floor stair brick green brown black white khaki mauve seven eight three first third fifth ninth month today early later never often north south coast shore cliff ridge delta marsh swamp grass bloom petal thorn roots trunk maple cedar acorn chess cards bingo dance party guest feast lunch snack cocoa crisp juice water drink frame photo brush paint craft bench ladle grill stove flame spark smoke ember torch crown queen royal noble judge chief guard baker miner pilot nurse tutor uncle aunty niece twins child elder heart brain elbow wrist ankle thumb spine lungs stage magic trick prize trust peace` .split(/\s+/).filter((w,i,a)=>w.length===5&&a.indexOf(w)===i);
