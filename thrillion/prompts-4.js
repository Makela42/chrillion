/* Thrillion prompts, set 4: NHL/hockey, cricket, rugby and cross-sport team prompts. */
(window.CHRILLION_PROMPTS = window.CHRILLION_PROMPTS || []).push(
  {
    id: "s4-nhl-team", core: true, broad: true, text: "Name an NHL team",
    miracle: "Columbus Blue Jackets|Blue Jackets|Columbus", miracleNote: "The Blue Jackets joined in 2000 and are named for Ohio's Civil War soldiers.",
    trap: "Hartford Whalers|Whalers", trapNote: "The Whalers moved in 1997 and became the Carolina Hurricanes.",
    t75: ["Utah Mammoth|Utah Hockey Club|Utah", "Seattle Kraken|Kraken|Seattle", "Winnipeg Jets|Jets|Winnipeg", "Ottawa Senators|Senators|Sens|Ottawa", "Nashville Predators|Predators|Preds|Nashville", "Minnesota Wild|Wild|Minnesota", "Anaheim Ducks|Ducks|Anaheim", "Buffalo Sabres|Sabres|Buffalo", "Calgary Flames|Flames|Calgary", "Carolina Hurricanes|Hurricanes|Canes|Carolina", "Dallas Stars|Stars|Dallas", "Florida Panthers|Panthers|Florida", "New Jersey Devils|Devils|New Jersey", "St. Louis Blues|Blues|St Louis Blues", "San Jose Sharks|Sharks|San Jose", "New York Islanders|Islanders|Isles"],
    t50: ["Vancouver Canucks|Canucks|Vancouver", "Vegas Golden Knights|Golden Knights|Vegas", "Los Angeles Kings|Kings|LA Kings", "Washington Capitals|Capitals|Caps|Washington", "Tampa Bay Lightning|Lightning|Bolts|Tampa Bay", "Colorado Avalanche|Avalanche|Avs|Colorado", "Edmonton Oilers|Oilers|Edmonton", "Philadelphia Flyers|Flyers|Philadelphia"],
    t25: ["Pittsburgh Penguins|Penguins|Pens|Pittsburgh", "Detroit Red Wings|Red Wings|Detroit", "Chicago Blackhawks|Blackhawks|Hawks|Chicago", "New York Rangers|Rangers|NY Rangers"],
    t10: ["Toronto Maple Leafs|Maple Leafs|Leafs|Toronto", "Boston Bruins|Bruins|Boston", "Montreal Canadiens|Canadiens|Habs|Montreal"]
  },
  {
    id: "s4-nhl-legend", core: true, broad: true, text: "Name a famous NHL player (past or present)",
    miracle: "Bobby Orr|Orr", miracleNote: "Orr revolutionized the defenseman position and won the Norris Trophy eight years in a row.",
    trap: "Tom Brady|Brady", trapNote: "Brady is an NFL quarterback.",
    t75: ["Stan Mikita|Mikita", "Bobby Clarke|Clarke", "Jari Kurri|Kurri"],
    t50: ["Phil Esposito|Esposito", "Guy Lafleur|Lafleur", "Mike Bossy|Bossy", "Bryan Trottier|Trottier", "Denis Potvin|Potvin", "Paul Coffey|Coffey", "Nicklas Lidstrom|Lidstrom", "Sergei Fedorov|Fedorov", "Pavel Datsyuk|Datsyuk", "Henrik Zetterberg|Zetterberg", "Peter Forsberg|Forsberg", "Teemu Selanne|Selanne", "Paul Kariya|Kariya", "Eric Lindros|Lindros", "Pavel Bure|Bure", "Joe Thornton|Thornton|Jumbo Joe", "Jonathan Toews|Toews", "Victor Hedman|Hedman", "Brad Marchand|Marchand", "Patrice Bergeron|Bergeron", "Zdeno Chara|Chara", "Mitch Marner|Marner", "John Tavares|Tavares", "Mikko Rantanen|Rantanen", "Aleksander Barkov|Barkov", "Kirill Kaprizov|Kaprizov", "Quinn Hughes|Hughes", "Jack Hughes", "Connor Bedard|Bedard", "Macklin Celebrini|Celebrini"],
    t25: ["Bobby Hull", "Brett Hull", "Mark Messier|Messier", "Ray Bourque|Bourque", "Steve Yzerman|Yzerman", "Joe Sakic|Sakic", "Patrick Kane|Kane", "Steven Stamkos|Stamkos", "Nikita Kucherov|Kucherov", "Cale Makar|Makar", "Leon Draisaitl|Draisaitl", "Auston Matthews|Matthews", "Nathan MacKinnon|MacKinnon", "Evgeni Malkin|Malkin", "Gordie Howe|Mr. Hockey", "Maurice Richard|Rocket Richard|Rocket", "Jean Beliveau|Beliveau", "Jaromir Jagr|Jagr", "Mario Lemieux|Lemieux"],
    t10: ["Alex Ovechkin|Ovechkin|Ovi", "Connor McDavid|McDavid", "Sidney Crosby|Crosby|Sid the Kid", "Wayne Gretzky|Gretzky|The Great One"]
  },
  {
    id: "s4-nhl-goalie", core: true, text: "Name a famous hockey goaltender",
    miracle: "Glenn Hall|Hall", miracleNote: "Hall played 502 consecutive games without a mask and pioneered the butterfly style.",
    trap: "Wayne Gretzky|Gretzky", trapNote: "Gretzky was a center, not a goalie.",
    t75: ["Gump Worsley|Worsley", "Gerry Cheevers|Cheevers", "Mike Vernon|Vernon", "Kirk McLean|McLean", "John Vanbiesbrouck|Vanbiesbrouck", "Chris Osgood|Osgood", "Cam Ward|Ward", "Ben Bishop|Bishop"],
    t50: ["Johnny Bower|Bower", "Tony Esposito|Esposito", "Bernie Parent|Parent", "Ron Hextall|Hextall", "Grant Fuhr|Fuhr", "Mike Richter|Richter", "Tom Barrasso|Barrasso", "Curtis Joseph|Joseph|Cujo", "Ed Belfour|Belfour|Eddie the Eagle", "Roberto Luongo|Luongo", "Miikka Kiprusoff|Kiprusoff", "Tim Thomas|Thomas", "Tuukka Rask|Rask", "Jonathan Quick|Quick", "Braden Holtby|Holtby", "Frederik Andersen|Andersen", "Jordan Binnington|Binnington", "Sergei Bobrovsky|Bobrovsky|Bob", "Juuse Saros|Saros", "Jake Oettinger|Oettinger", "Linus Ullmark|Ullmark", "Vladislav Tretiak|Tretiak"],
    t25: ["Terry Sawchuk|Sawchuk", "Jacques Plante|Plante", "Ken Dryden|Dryden", "Dominik Hasek|Hasek|Dominator", "Henrik Lundqvist|Lundqvist|King Henrik", "Igor Shesterkin|Shesterkin", "Andrei Vasilevskiy|Vasilevskiy|Vasy", "Connor Hellebuyck|Hellebuyck", "Carey Price|Price", "Marc-Andre Fleury|Fleury|Flower", "Martin Brodeur|Brodeur"],
    t10: ["Patrick Roy|Roy"]
  },
  {
    id: "s4-hockey-position", core: true, broad: true, text: "Name a position or role in ice hockey",
    miracle: "Rover", miracleNote: "A forgotten seventh position in old professional hockey that roamed the whole ice.",
    trap: "Quarterback", trapNote: "Quarterback is an American football position.",
    t75: ["Sixth attacker|Extra attacker", "Stay-at-home defenseman|Stay-at-home defenceman", "Power forward", "Enforcer|Goon", "Sniper", "Playmaker", "Grinder", "Backup goalie|Backup goaltender|Backup", "Captain|Alternate captain", "Penalty killer", "Two-way forward", "Offensive defenseman|Puck-moving defenseman"],
    t50: ["Winger|Wing", "Forward"],
    t25: ["Center|Centre", "Defenseman|Defenceman|D-man|Defense|Defence", "Left wing|Right wing|Left winger|Right winger"],
    t10: ["Goalie|Goaltender|Goalkeeper|Netminder"]
  },
  {
    id: "s4-hockey-penalty", core: true, broad: true, text: "Name a penalty in ice hockey",
    miracle: "Butt-ending|Butt ending", miracleNote: "Using the shaft end of the stick to jab an opponent.",
    trap: "Icing", trapNote: "Icing stops play, but it is a rule violation rather than a penalty.",
    t75: ["Match penalty", "Illegal check to the head|Head contact", "Face-off violation", "Hand pass|Illegal hand pass", "Instigator", "Bench minor"],
    t50: ["Clipping", "Kneeing", "Spearing", "Charging", "Embellishment|Diving", "Too many men on the ice|Too many men", "Unsportsmanlike conduct", "Misconduct|Game misconduct", "Checking from behind", "Elbowing"],
    t25: ["Interference|Goaltender interference", "Delay of game|Puck over the glass", "Boarding", "Cross-checking|Cross checking", "Roughing", "Holding|Holding the stick", "Fighting", "High-sticking|High sticking", "Hooking", "Slashing"],
    t10: ["Tripping"]
  },
  {
    id: "s4-hockey-term", core: true, broad: true, text: "Name a hockey term",
    miracle: "Gordie Howe hat trick|Gordie Howe hat-trick", miracleNote: "A goal, an assist and a fight in the same game.",
    trap: "Touchdown", trapNote: "A touchdown is an American football score.",
    t75: [],
    t50: ["Top shelf|Top cheese|Bar down", "Five-hole|Five hole", "Light the lamp", "Dangle|Deke", "Saucer pass", "Pulled goalie|Pull the goalie", "Line change|Changing lines|Shift", "Dump and chase|Dump-and-chase", "Neutral zone|Neutral zone trap", "Natural hat trick"],
    t25: ["One-timer|One timer", "Wrist shot|Snap shot", "Backhand", "Breakaway", "Empty net", "Plus-minus|Plus minus", "Blue line", "Crease", "Boards", "Zamboni", "Penalty kill|Shorthanded|Short-handed", "Overtime|Sudden death", "Shootout", "Assist", "Body check|Check"],
    t10: ["Slap shot|Slapshot|Slapper", "Face-off|Faceoff", "Power play|Powerplay", "Hat trick|Hat-trick", "Offside|Offsides", "Icing", "Penalty box|Sin bin|Box"]
  },
  {
    id: "s4-stanley-cup-winner", core: true, text: "Name a team that has won the Stanley Cup",
    miracle: "Victoria Cougars|Cougars", miracleNote: "The Cougars won the Cup in 1925, the last non-NHL team to do so.",
    trap: "Vancouver Canucks|Canucks", trapNote: "The Canucks have reached the Final three times but never won it.",
    t75: ["Ottawa Senators|Senators", "Montreal Maroons|Maroons", "Montreal Wanderers|Wanderers", "Toronto St. Pats|Toronto Arenas|Toronto Blueshirts", "Seattle Metropolitans|Metropolitans", "Kenora Thistles|Thistles", "Ottawa Silver Seven|Silver Seven", "Quebec Bulldogs|Bulldogs"],
    t50: ["Dallas Stars|Stars", "Carolina Hurricanes|Hurricanes", "Anaheim Ducks|Ducks", "St. Louis Blues|Blues", "Vegas Golden Knights|Golden Knights", "Calgary Flames|Flames", "New Jersey Devils|Devils", "Washington Capitals|Capitals", "Tampa Bay Lightning|Lightning", "Colorado Avalanche|Avalanche|Avs", "Florida Panthers|Panthers"],
    t25: ["Los Angeles Kings|Kings", "Philadelphia Flyers|Flyers", "New York Islanders|Islanders", "Edmonton Oilers|Oilers", "New York Rangers|Rangers", "Pittsburgh Penguins|Penguins", "Chicago Blackhawks|Blackhawks|Hawks", "Detroit Red Wings|Red Wings"],
    t10: ["Montreal Canadiens|Canadiens|Habs", "Toronto Maple Leafs|Maple Leafs|Leafs", "Boston Bruins|Bruins"]
  },
  {
    id: "s4-gretzky-team", text: "Name a team Wayne Gretzky played for",
    miracle: "Indianapolis Racers|Racers", miracleNote: "Gretzky began his pro career in 1978 with the Racers of the WHA.",
    trap: "Toronto Maple Leafs|Maple Leafs|Leafs", trapNote: "Gretzky never played for Toronto.",
    t75: ["Sault Ste. Marie Greyhounds|Greyhounds", "Peterborough Petes|Petes", "Canada|Team Canada"],
    t50: ["St. Louis Blues|Blues"],
    t25: ["New York Rangers|Rangers"],
    t10: ["Edmonton Oilers|Oilers", "Los Angeles Kings|Kings|LA Kings"]
  },
  {
    id: "s4-nhl-arena", broad: true, text: "Name an NHL arena",
    miracle: "Climate Pledge Arena|KeyArena|Key Arena", miracleNote: "Seattle's arena was rebuilt inside the old KeyArena roof for the Kraken.",
    trap: "Wembley Stadium|Wembley", trapNote: "Wembley is a soccer stadium in London.",
    t75: ["Canada Life Centre|Bell MTS Place|MTS Centre", "Lenovo Center|PNC Arena|RBC Center", "Delta Center|Mullett Arena", "UBS Arena", "Amerant Bank Arena|FLA Live Arena|BB&T Center", "Civic Arena|The Igloo", "Detroit Olympia|Olympia Stadium", "Nassau Coliseum|Nassau Veterans Memorial Coliseum|NYCB Live"],
    t50: ["Amalie Arena|St. Pete Times Forum|Tampa Bay Times Forum", "Canadian Tire Centre|Scotiabank Place|Corel Centre", "Bridgestone Arena|Gaylord Entertainment Center", "Nationwide Arena", "Xcel Energy Center", "Enterprise Center|Scottrade Center|Savvis Center", "American Airlines Center", "Honda Center|Arrowhead Pond", "SAP Center|HP Pavilion|San Jose Arena", "Scotiabank Saddledome|Saddledome|Pengrowth Saddledome", "Rogers Arena|GM Place", "Ball Arena|Pepsi Center", "Prudential Center", "KeyBank Center|HSBC Arena|First Niagara Center", "Little Caesars Arena", "Joe Louis Arena", "Montreal Forum|Forum", "Boston Garden", "Maple Leaf Gardens", "Chicago Stadium"],
    t25: ["Rogers Place", "T-Mobile Arena", "PPG Paints Arena|Consol Energy Center", "Capital One Arena|Verizon Center|MCI Center", "Wells Fargo Center|First Union Center|CoreStates Center", "Crypto.com Arena|Staples Center", "Bell Centre", "Scotiabank Arena|Air Canada Centre", "United Center", "TD Garden"],
    t10: ["Madison Square Garden|MSG|The Garden"]
  },
  {
    id: "s4-canadian-nhl-city", broad: true, text: "Name a Canadian city with an NHL team",
    miracle: "Winnipeg", miracleNote: "The Jets returned to Winnipeg in 2011 after the original team left for Arizona in 1996.",
    trap: "Quebec City|Quebec", trapNote: "Quebec City lost the Nordiques in 1995 and has no NHL team.",
    t75: [],
    t50: ["Calgary", "Ottawa"],
    t25: ["Edmonton", "Vancouver"],
    t10: ["Toronto", "Montreal|Montréal"]
  },
  {
    id: "s4-nhl-award", broad: true, text: "Name an NHL award or trophy",
    miracle: "Lady Byng Memorial Trophy|Lady Byng Trophy|Lady Byng", miracleNote: "Awarded for sportsmanship combined with a high standard of play.",
    trap: "Heisman Trophy|Heisman", trapNote: "The Heisman is an American college football award.",
    t75: ["William M. Jennings Trophy|Jennings Trophy|Jennings", "King Clancy Memorial Trophy|King Clancy Trophy|Clancy", "Mark Messier Leadership Award|Messier Award", "Lester Patrick Trophy|Patrick Trophy", "Prince of Wales Trophy|Wales Trophy", "Clarence S. Campbell Bowl|Campbell Bowl"],
    t50: ["Frank J. Selke Trophy|Selke Trophy|Selke", "Bill Masterton Trophy|Masterton Trophy|Masterton", "Ted Lindsay Award|Lindsay Award|Lester B. Pearson Award", "Jack Adams Award|Adams Award", "Maurice Richard Trophy|Rocket Richard Trophy|Richard Trophy", "Presidents' Trophy|Presidents Trophy"],
    t25: ["Calder Memorial Trophy|Calder Trophy|Calder", "Art Ross Trophy|Art Ross", "Conn Smythe Trophy|Conn Smythe", "Hart Memorial Trophy|Hart Trophy|Hart", "Vezina Trophy|Vezina", "James Norris Memorial Trophy|Norris Trophy|Norris"],
    t10: ["Stanley Cup"]
  },
  {
    id: "s4-cricket-nation", core: true, broad: true, text: "Name a country that plays international cricket",
    miracle: "Papua New Guinea|PNG", miracleNote: "Papua New Guinea qualified for the 2024 T20 World Cup.",
    trap: "Wales", trapNote: "Wales has no national team of its own in international cricket; Welsh players represent England.",
    t75: ["Namibia", "Oman", "United Arab Emirates|UAE", "Nepal", "Canada", "Hong Kong", "Kenya", "Uganda", "Singapore", "Jersey", "Denmark", "Bermuda"],
    t50: ["Zimbabwe", "Ireland", "Scotland", "Netherlands|Holland", "United States|USA|America"],
    t25: ["Bangladesh", "Afghanistan", "New Zealand", "West Indies", "Sri Lanka", "South Africa", "Pakistan"],
    t10: ["India", "Australia", "England"]
  },
  {
    id: "s4-cricketer", core: true, broad: true, text: "Name a famous cricketer",
    miracle: "Garfield Sobers|Garry Sobers|Sobers", miracleNote: "Sobers was a West Indian all-rounder who once hit six sixes in an over.",
    trap: "Lionel Messi|Messi", trapNote: "Messi is a soccer player.",
    t75: ["Gordon Greenidge|Greenidge", "Desmond Haynes|Haynes", "Richie Richardson|Richardson", "Joel Garner|Garner", "Jeff Thomson|Thommo|Thomson", "Mark Taylor", "Michael Clarke|Clarke", "Justin Langer|Langer", "Mitchell Johnson", "Marnus Labuschagne|Labuschagne", "Josh Hazlewood|Hazlewood", "Nathan Lyon|Lyon", "David Gower|Gower", "Jonny Bairstow|Bairstow", "Mark Wood", "Ben Duckett|Duckett", "Ross Taylor", "Trent Boult|Boult", "Tim Southee|Southee", "Martin Crowe|Crowe", "Daniel Vettori|Vettori", "Rachin Ravindra|Ravindra", "VVS Laxman|Laxman", "Harbhajan Singh|Harbhajan", "Gautam Gambhir|Gambhir", "Yashasvi Jaiswal|Jaiswal", "Mohammed Shami|Shami", "Inzamam-ul-Haq|Inzamam", "Shaheen Afridi|Shaheen", "Mohammad Rizwan|Rizwan", "Sanath Jayasuriya|Jayasuriya", "Graeme Smith", "Quinton de Kock|De Kock", "Kagiso Rabada|Rabada", "Allan Donald|Donald", "Hansie Cronje|Cronje", "Kieron Pollard|Pollard", "Dwayne Bravo|Bravo", "Andre Russell|Russell", "Sunil Narine|Narine", "Tamim Iqbal|Tamim"],
    t50: ["Frank Worrell|Worrell", "Clive Lloyd|Lloyd", "Michael Holding|Holding", "Courtney Walsh|Walsh", "Curtly Ambrose|Ambrose", "Malcolm Marshall|Marshall", "Dennis Lillee|Lillee", "Allan Border|Border", "Steve Waugh|Waugh", "Mark Waugh", "Matthew Hayden|Hayden", "Brett Lee", "David Warner|Warner", "Travis Head|Head", "Mitchell Starc|Starc", "Glenn Maxwell|Maxwell", "Alastair Cook|Cook", "Kevin Pietersen|Pietersen", "Andrew Flintoff|Flintoff|Freddie", "Michael Vaughan|Vaughan", "Graham Gooch|Gooch", "Geoffrey Boycott|Boycott", "Jimmy Anderson|James Anderson|Anderson", "Stuart Broad|Broad", "Harry Brook|Brook", "Jofra Archer|Archer", "Jos Buttler|Buttler", "Brendon McCullum|McCullum|Baz", "Richard Hadlee|Hadlee", "Rahul Dravid|Dravid", "Sourav Ganguly|Ganguly|Dada", "Anil Kumble|Kumble", "Virender Sehwag|Sehwag", "Yuvraj Singh|Yuvraj", "Ravindra Jadeja|Jadeja", "Ravichandran Ashwin|Ashwin", "Hardik Pandya|Pandya", "Rishabh Pant|Pant", "Shubman Gill|Gill", "Suryakumar Yadav|Suryakumar|SKY", "KL Rahul|Rahul", "Javed Miandad|Miandad", "Waqar Younis|Waqar", "Shoaib Akhtar|Akhtar", "Shahid Afridi|Afridi|Boom Boom", "Kumar Sangakkara|Sangakkara", "Mahela Jayawardene|Jayawardene", "Lasith Malinga|Malinga", "Hashim Amla|Amla", "Dale Steyn|Steyn", "Shaun Pollock|Pollock", "Rashid Khan|Rashid", "Shakib Al Hasan|Shakib"],
    t25: ["Adam Gilchrist|Gilchrist|Gilly", "Glenn McGrath|McGrath", "Steve Smith|Smith", "Pat Cummins|Cummins", "Ian Botham|Botham|Beefy", "Kane Williamson|Williamson", "Kapil Dev|Kapil", "Sunil Gavaskar|Gavaskar", "Rohit Sharma|Rohit", "Jasprit Bumrah|Bumrah", "Imran Khan", "Wasim Akram|Wasim|Akram", "Babar Azam|Babar", "Jacques Kallis|Kallis", "AB de Villiers|De Villiers|ABD", "Chris Gayle|Gayle", "Brian Lara|Lara", "Viv Richards|Richards", "Don Bradman|Bradman|The Don", "Shane Warne|Warne", "Muttiah Muralitharan|Muralitharan|Murali", "Ben Stokes|Stokes", "Joe Root|Root", "Ricky Ponting|Ponting", "MS Dhoni|Dhoni|Mahi"],
    t10: ["Sachin Tendulkar|Tendulkar|Sachin", "Virat Kohli|Kohli"]
  },
  {
    id: "s4-cricket-fielding-position", core: true, text: "Name a fielding position in cricket",
    miracle: "Silly mid-off|Silly mid off", miracleNote: "A very close fielder on the off side, placed just a few feet from the batter.",
    trap: "Shortstop", trapNote: "Shortstop is a baseball position.",
    t75: ["Fly slip|Fly", "Leg slip", "Silly mid-on|Silly mid on", "Short mid-wicket|Short midwicket", "Backward square leg", "Backward point", "Deep cover", "Deep point", "Short fine leg", "Sweeper", "Long stop", "Deep extra cover", "Wide long-on|Wide long on"],
    t50: ["Short leg|Bat-pad|Bat pad", "Silly point", "Cover point", "Extra cover", "Deep mid-wicket|Deep midwicket", "Deep square leg", "Cow corner", "Long leg", "Fine leg", "Gully", "Third man"],
    t25: ["Square leg", "Mid-wicket|Midwicket", "Mid-on|Mid on", "Mid-off|Mid off", "Long-on|Long on", "Long-off|Long off", "Point", "Cover"],
    t10: ["Slip|First slip|Second slip", "Wicketkeeper|Wicket keeper|Keeper"]
  },
  {
    id: "s4-cricket-dismissal", core: true, broad: true, text: "Name a way a batter can be out in cricket",
    miracle: "Timed out", miracleNote: "A new batter who takes more than two minutes to be ready to face is out.",
    trap: "Strike out|Struck out", trapNote: "Striking out is a baseball term, not a way to be out in cricket.",
    t75: ["Hit the ball twice", "Obstructing the field", "Handled the ball", "Retired out", "Hit wicket"],
    t50: ["Stumped", "Run out"],
    t25: ["Leg before wicket|LBW|Leg before"],
    t10: ["Bowled", "Caught|Catch"]
  },
  {
    id: "s4-cricket-shot", core: true, broad: true, text: "Name a cricket batting shot",
    miracle: "Dilscoop|Dil scoop", miracleNote: "Tillakaratne Dilshan's scoop shot over the wicketkeeper's head.",
    trap: "Slam dunk", trapNote: "A slam dunk is a basketball shot.",
    t75: ["Back-foot punch|Back foot punch", "Inside-out|Inside out", "Late dab|Dab", "Square drive"],
    t50: ["Ramp shot|Ramp|Scoop", "Upper cut|Uppercut", "Paddle sweep|Paddle", "Slog sweep", "Late cut", "Leg glance|Glance", "Defensive shot|Forward defensive|Block", "Leave|Leave the ball", "Flick", "Slog", "Lofted drive|Lofted shot", "Off drive|On drive"],
    t25: ["Switch hit", "Reverse sweep", "Helicopter shot|Helicopter", "Square cut", "Hook shot|Hook", "Pull shot|Pull", "Straight drive", "Sweep", "Cut|Cut shot"],
    t10: ["Cover drive", "Drive"]
  },
  {
    id: "s4-cricket-ground", broad: true, text: "Name a famous cricket ground",
    miracle: "Galle International Stadium|Galle", miracleNote: "A Sri Lankan Test ground set inside a 17th-century Dutch fort.",
    trap: "Fenway Park|Fenway", trapNote: "Fenway Park is a baseball stadium in Boston.",
    t75: ["Sir Vivian Richards Stadium", "Providence Stadium|Guyana National Stadium", "Seddon Park", "Sky Stadium|Westpac Stadium", "Hagley Oval", "Bay Oval", "Riverside|Chester-le-Street", "National Stadium Karachi", "Rawalpindi Cricket Stadium", "Sheikh Zayed Stadium|Abu Dhabi Stadium", "Pallekele|Kandy", "SSC Colombo|Sinhalese Sports Club"],
    t50: ["Sabina Park|Sabina", "Queen's Park Oval|Queens Park Oval", "Antigua Recreation Ground|Recreation Ground", "Basin Reserve", "Eden Park", "Rose Bowl|Ageas Bowl|Utilita Bowl", "Sophia Gardens", "Wanderers|Johannesburg Wanderers|The Bullring", "Centurion|SuperSport Park", "Kingsmead", "St George's Park", "Gaddafi Stadium|Gaddafi", "Sharjah|Sharjah Cricket Stadium", "Dubai International Cricket Stadium|Dubai Stadium", "Mirpur|Sher-e-Bangla National Stadium", "R. Premadasa Stadium|Premadasa", "Harare Sports Club", "Chepauk|M. A. Chidambaram Stadium|Chidambaram", "Chinnaswamy Stadium|M. Chinnaswamy|Chinnaswamy", "Feroz Shah Kotla|Arun Jaitley Stadium|Kotla", "HPCA Stadium|Dharamsala", "Bellerive Oval", "Optus Stadium"],
    t25: ["Trent Bridge", "Headingley", "Edgbaston", "Old Trafford Cricket Ground", "Newlands", "Wankhede Stadium|Wankhede", "Narendra Modi Stadium|Motera", "WACA|WACA Ground", "Adelaide Oval", "The Gabba|Gabba", "Sydney Cricket Ground|SCG", "Kensington Oval|Kensington", "The Oval|Kia Oval|Oval", "Eden Gardens"],
    t10: ["Lord's|Lords|Lord's Cricket Ground", "Melbourne Cricket Ground|MCG"]
  },
  {
    id: "s4-ipl-team", broad: true, text: "Name an Indian Premier League (IPL) team",
    miracle: "Kochi Tuskers Kerala|Kochi Tuskers", miracleNote: "Kochi played only the 2011 season before being terminated.",
    trap: "Melbourne Stars|Stars", trapNote: "The Stars play in Australia's Big Bash League, not the IPL.",
    t75: ["Deccan Chargers|Hyderabad Deccan Chargers", "Pune Warriors India|Pune Warriors", "Rising Pune Supergiant|Rising Pune Supergiants|Supergiant", "Gujarat Lions"],
    t50: ["Lucknow Super Giants|Lucknow|LSG", "Gujarat Titans|Titans|GT", "Sunrisers Hyderabad|Sunrisers|SRH", "Punjab Kings|Kings XI Punjab|Punjab|PBKS", "Delhi Capitals|Delhi Daredevils|Delhi|DC"],
    t25: ["Rajasthan Royals|Royals|RR", "Kolkata Knight Riders|Knight Riders|KKR", "Royal Challengers Bengaluru|Royal Challengers Bangalore|RCB|Bangalore"],
    t10: ["Mumbai Indians|MI", "Chennai Super Kings|CSK|Super Kings"]
  },
  {
    id: "s4-cricket-term", broad: true, text: "Name a cricket term",
    miracle: "Nightwatchman|Night watchman", miracleNote: "A lower-order batter sent in late in the day to protect the better batters.",
    trap: "Home run", trapNote: "A home run is a baseball term.",
    t75: ["Carrom ball", "Arm ball", "Slower ball", "Knuckleball", "Nelson", "Pinch hitter", "Tailender|Tail-ender"],
    t50: ["Doosra", "Chinaman", "Flipper", "Inswinger|Outswinger|Swing", "Reverse swing", "Follow-on", "Declaration|Declare", "Powerplay|Power play", "Mankad|Mankading", "Super Over", "Duckworth-Lewis|DLS|Duckworth-Lewis-Stern", "Third umpire|TV umpire", "DRS|Decision Review System", "Hawk-Eye|Hawkeye", "Snicko|Snickometer", "Hot Spot", "Bodyline", "Sledging", "Extras|Sundries", "Bye", "Leg bye", "Free hit", "Beamer", "Full toss", "Leg spin|Off spin|Spin"],
    t25: ["No-ball|No ball", "Wide|Wide ball", "Maiden over|Maiden", "Hat-trick|Hat trick", "Crease", "Stumps", "Bails", "Pitch", "Test match|Test", "Ashes|The Ashes", "Googly|Wrong'un|Wrong un", "Yorker", "Bouncer|Bumper", "Golden duck|Duck", "Century|Hundred|Ton", "Fifty|Half-century|Half century", "Run rate", "Boundary"],
    t10: ["Wicket", "Over", "Innings", "Six"]
  },
  {
    id: "s4-rugby-nation", core: true, broad: true, text: "Name a country that plays international rugby union",
    miracle: "Georgia", miracleNote: "Georgia is a European power with a famously strong pack.",
    trap: "British and Irish Lions|Lions", trapNote: "The Lions are a touring team, not a country.",
    t75: ["Portugal", "Spain", "Chile", "Zimbabwe", "Belgium", "Russia", "Netherlands", "Germany", "Hong Kong", "Kenya", "Uganda"],
    t50: ["Tonga", "Samoa", "Namibia", "Romania", "Uruguay", "United States|USA|America", "Canada", "Fiji", "Argentina", "Italy", "Japan"],
    t25: ["Scotland", "Wales", "France", "Ireland"],
    t10: ["New Zealand", "England", "South Africa", "Australia"]
  },
  {
    id: "s4-rugby-world-cup-winner", core: true, text: "Name a country that has won the men's Rugby World Cup",
    miracle: "England", miracleNote: "England won the 2003 final in Sydney with a Jonny Wilkinson drop goal in extra time.",
    trap: "France", trapNote: "France has reached three finals but never won the trophy.",
    t75: [],
    t50: [],
    t25: ["Australia"],
    t10: ["New Zealand|All Blacks", "South Africa|Springboks"]
  },
  {
    id: "s4-rugby-position", core: true, broad: true, text: "Name a position in rugby union",
    miracle: "Tighthead prop|Tighthead", miracleNote: "The prop on the right side of the front row who anchors the scrum.",
    trap: "Quarterback", trapNote: "Quarterback is an American football position.",
    t75: ["Loosehead prop|Loosehead", "Blindside flanker|Blindside", "Openside flanker|Openside", "Inside centre|Inside center|Second five-eighth", "Outside centre|Outside center", "Utility back", "Stand-off|Five-eighth|First five-eighth", "Half-back|Halfback", "Loose forward"],
    t50: ["Back row", "Second row", "Front row", "Number eight|No. 8|Number 8|Eight", "Lock|Second rower", "Hooker", "Prop", "Flanker", "Fullback|Full-back", "Scrum-half|Scrum half"],
    t25: ["Fly-half|Fly half|Flyhalf", "Centre|Center"],
    t10: ["Wing|Winger"]
  },
  {
    id: "s4-rugby-term", broad: true, text: "Name a rugby term",
    miracle: "Garryowen|Garry Owen", miracleNote: "A high kick followed by a chase to challenge for the ball.",
    trap: "Touchdown", trapNote: "A touchdown is an American football score; rugby uses the try.",
    t75: ["Dummy runner"],
    t50: ["Grubber|Grubber kick", "Up and under|Up-and-under", "Offload", "Mark", "22 drop-out|22 dropout|Drop-out", "TMO|Television match official", "Bunker", "Breakdown", "Turnover", "Jackal|Jackaling", "Pick and go", "Crash ball", "Overlap", "Dummy pass|Dummy", "Sidestep", "Hand-off|Handoff|Fend", "Box kick", "Touch|Touch judge"],
    t25: ["Advantage", "Sin bin|Yellow card", "Red card", "Knock-on|Knock on", "Forward pass", "Offside", "Ruck", "Maul", "Drop goal|Drop kick", "Haka", "Conversion", "Penalty kick|Penalty", "Lineout|Line-out"],
    t10: ["Scrum", "Tackle", "Try"]
  },
  {
    id: "s4-rugby-player", core: true, broad: true, text: "Name a famous rugby union player",
    miracle: "Colin Meads|Meads|Pine Tree", miracleNote: "Meads was an iconic All Blacks lock known as Pinetree.",
    trap: "Lionel Messi|Messi", trapNote: "Messi is a soccer player.",
    t75: ["Scott Hastings", "Mike Gibson", "Tony O'Reilly", "James Lowe|Lowe", "Josh van der Flier|Van der Flier", "Jamison Gibson-Park|Gibson-Park", "Ken Owens", "Fabien Galthie|Galthie", "Sevu Reece", "Joe Marler", "Jeff Wilson", "Bakkies Botha|Botha", "Percy Montgomery|Montgomery", "Faf de Klerk|De Klerk", "Duane Vermeulen|Vermeulen", "Frans Steyn"],
    t50: ["Barry John", "JPR Williams|J.P.R. Williams", "Phil Bennett|Bennett", "Willie John McBride|McBride", "Gavin Hastings", "Finn Russell|Russell", "Stuart Hogg|Hogg", "Doddie Weir|Weir", "Keith Wood", "Tadhg Furlong|Furlong", "Cian Healy|Healy", "Jonathan Davies", "Leigh Halfpenny|Halfpenny", "George North|North", "Will Greenwood|Greenwood", "Jason Robinson|Robinson", "Jonny May|May", "Ben Youngs|Youngs", "Marcus Smith", "Ellis Genge", "Tom Curry", "Billy Vunipola|Vunipola", "Manu Tuilagi|Tuilagi", "Danny Care|Care", "Romain Ntamack|Ntamack", "Thierry Dusautoir|Dusautoir", "Serge Blanco|Blanco", "Philippe Sella|Sella", "Damian Penaud|Penaud", "Gregory Alldritt|Alldritt", "Sergio Parisse|Parisse", "Aaron Smith", "Sam Cane", "Brodie Retallick|Retallick", "Zinzan Brooke", "Michael Jones", "Christian Cullen|Cullen", "Tana Umaga|Umaga", "Kieran Read|Read", "Michael Lynagh|Lynagh", "Nick Farr-Jones|Farr-Jones", "Stephen Larkham|Larkham", "Matt Giteau|Giteau", "Michael Hooper|Hooper", "Will Genia|Genia", "Joost van der Westhuizen|Van der Westhuizen", "Os du Randt|Du Randt", "Victor Matfield|Matfield", "Schalk Burger|Burger", "Handre Pollard|Pollard", "Makazole Mapimpi|Mapimpi", "Damian de Allende|De Allende", "Pieter-Steph du Toit|Du Toit"],
    t25: ["Gareth Edwards|Edwards", "Paul O'Connell|O'Connell", "Brian O'Driscoll|O'Driscoll|BOD", "Johnny Sexton|Sexton|Jonathan Sexton", "Shane Williams", "Sam Warburton|Warburton", "Alun Wyn Jones|Alun Wyn", "Lawrence Dallaglio|Dallaglio", "Martin Johnson|Johnson", "Maro Itoje|Itoje", "Owen Farrell|Farrell", "Antoine Dupont|Dupont", "Ardie Savea|Savea", "Beauden Barrett|Barrett", "Sean Fitzpatrick|Fitzpatrick", "Daniel Carter|Dan Carter|Carter", "George Gregan|Gregan", "David Campese|Campese", "John Eales|Eales", "Siya Kolisi|Kolisi", "Francois Pienaar|Pienaar", "Bryan Habana|Habana", "Eben Etzebeth|Etzebeth", "Cheslin Kolbe|Kolbe"],
    t10: ["Richie McCaw|McCaw", "Jonah Lomu|Lomu", "Jonny Wilkinson|Wilkinson"]
  },
  {
    id: "s4-rugby-nickname", broad: true, text: "Name a rugby team's nickname",
    miracle: "Cherry Blossoms|Brave Blossoms", miracleNote: "Japan's rugby team wear cherry blossom emblems on their shirts.",
    trap: "Red Devils", trapNote: "Red Devils is Manchester United's and Belgium's soccer nickname.",
    t75: ["Oaks", "Los Teros|Teros", "Los Condores|Condores", "Wolfhounds|Irish Wolfhounds"],
    t50: ["Lelos", "Ikale Tahi", "Manu Samoa", "Flying Fijians", "Eagles|Los Eagles", "Canucks", "Black Ferns", "Red Roses", "Barbarians|Baa-Baas|Baa Baas"],
    t25: ["Les Bleus|Le Quinze|Le XV de France", "Azzurri", "Dragons|Red Dragons", "Pumas|Los Pumas", "British and Irish Lions|Lions|British Lions", "Wallabies"],
    t10: ["All Blacks", "Springboks|Boks"]
  },
  {
    id: "s4-team-trophy", broad: true, text: "Name a famous team trophy or cup in sport",
    miracle: "Calcutta Cup", miracleNote: "The Calcutta Cup is played for by England and Scotland in the Six Nations.",
    trap: "Heisman Trophy|Heisman", trapNote: "The Heisman is an individual award given to a college football player.",
    t75: ["Billie Jean King Cup|Fed Cup", "Henri Delaunay Trophy"],
    t50: ["Bledisloe Cup", "Webb Ellis Cup|Webb Ellis", "Grey Cup", "Commissioner's Trophy", "Ryder Cup", "Solheim Cup", "Davis Cup", "America's Cup|Americas Cup", "Copa Libertadores|Libertadores", "Copa America", "Africa Cup of Nations|AFCON", "Jules Rimet Trophy|Jules Rimet", "Carabao Cup|League Cup|EFL Cup"],
    t25: ["Larry O'Brien Trophy|Larry O'Brien", "Ashes urn|The Ashes Urn|Ashes", "FA Cup", "Vince Lombardi Trophy|Lombardi Trophy|Lombardi", "Champions League trophy|Champions League|European Cup"],
    t10: ["World Cup|FIFA World Cup", "Stanley Cup"]
  },
  {
    id: "s4-team-mascot", broad: true, text: "Name a famous pro sports team mascot",
    miracle: "Youppi!|Youppi", miracleNote: "The orange Youppi! was the Expos' mascot and moved on to the Montreal Canadiens.",
    trap: "Mickey Mouse", trapNote: "Mickey is a cartoon character, not a pro sports team mascot.",
    t75: ["Orbit", "Screech", "Mr. Redlegs", "Raymond", "Clutch|Clutch the Bear", "Bango", "Boomer", "Sir CC"],
    t50: ["Mariner Moose|Moose", "Sluggerrr", "Slider", "Fredbird", "Clark the Cub|Clark", "Wally the Green Monster|Wally", "Swoop", "Blitz", "Gunnersaurus|Gunnersaurus Rex", "Fred the Red", "Burnie", "Harry the Hawk", "Stuff the Magic Dragon|Stuff", "The Raptor|Raptor", "Rocky|Rocky the Mountain Lion"],
    t25: ["Mr. Met", "Benny the Bull|Benny", "Gritty", "Phillie Phanatic|Phanatic"],
    t10: []
  },
  {
    id: "s4-team-sport", broad: true, text: "Name a team sport",
    miracle: "Korfball", miracleNote: "A Dutch mixed-gender sport similar to netball and basketball.",
    trap: "Tennis", trapNote: "Tennis is primarily an individual sport.",
    t75: ["Sepak takraw|Kick volleyball", "Camogie", "Bandy", "Floorball", "Roller derby", "Tug of war"],
    t50: ["Hurling", "Gaelic football", "Kabaddi", "Water polo", "Handball|Team handball", "Netball", "Lacrosse", "Ultimate frisbee|Ultimate", "Curling", "Dodgeball", "Rugby league", "Canadian football", "Australian rules football|Aussie rules|AFL", "Polo", "Sevens|Rugby sevens", "Beach volleyball"],
    t25: ["Field hockey", "Softball", "Volleyball", "Cricket", "Rugby|Rugby union", "Ice hockey|Hockey"],
    t10: ["Soccer|Football", "Basketball", "Baseball", "American football"]
  },
  {
    id: "s4-sports-rivalry", core: true, broad: true, text: "Name a famous sports rivalry",
    miracle: "Battle of Alberta|Oilers vs Flames|Flames vs Oilers", miracleNote: "The Edmonton Oilers and Calgary Flames have fought an intense NHL rivalry since the 1980s.",
    trap: "Yankees vs Lakers|Lakers vs Yankees", trapNote: "Those teams play different sports and never compete.",
    t75: ["Michigan vs Michigan State|Michigan State vs Michigan"],
    t50: ["Iron Bowl|Alabama vs Auburn|Auburn vs Alabama", "Ajax vs Feyenoord|De Klassieker", "Superclasico|Boca vs River|River vs Boca", "Milan derby|Derby della Madonnina|AC Milan vs Inter", "Steelers vs Ravens|Ravens vs Steelers", "Chiefs vs Raiders|Raiders vs Chiefs", "Penguins vs Capitals|Capitals vs Penguins", "Bruins vs Canadiens|Canadiens vs Bruins", "Bledisloe Cup|All Blacks vs Wallabies", "Wales vs England|England vs Wales", "Brazil vs Argentina|Argentina vs Brazil", "Cowboys vs Commanders"],
    t25: ["The Game|Ohio State vs Michigan|Michigan vs Ohio State", "Dodgers vs Giants|Giants vs Dodgers", "Cubs vs Cardinals|Cardinals vs Cubs", "India vs Pakistan|Pakistan vs India", "All Blacks vs Springboks|Springboks vs All Blacks", "Arsenal vs Tottenham|North London derby|Spurs vs Arsenal", "Old Firm|Celtic vs Rangers|Rangers vs Celtic", "Packers vs Bears|Bears vs Packers", "Cowboys vs Eagles|Eagles vs Cowboys", "Maple Leafs vs Canadiens|Canadiens vs Maple Leafs", "Manchester United vs Manchester City|Manchester derby", "Duke vs North Carolina|Duke vs UNC|UNC vs Duke", "Ashes|England vs Australia|Australia vs England", "Messi vs Ronaldo|Ronaldo vs Messi"],
    t10: ["Manchester United vs Liverpool|Liverpool vs Manchester United|Liverpool vs Man United", "Celtics vs Lakers|Lakers vs Celtics", "El Clasico|Real Madrid vs Barcelona|Barcelona vs Real Madrid", "Yankees vs Red Sox|Red Sox vs Yankees"]
  },
  {
    id: "s4-olympic-team-sport", broad: true, text: "Name a team sport at the Summer Olympics",
    miracle: "Water polo", miracleNote: "Water polo has been an Olympic sport since 1900.",
    trap: "Quidditch", trapNote: "Quidditch comes from the Harry Potter books and is not an Olympic sport.",
    t75: ["3x3 basketball|3x3", "Lacrosse|Lacrosse sixes", "Flag football", "Cricket|Twenty20|T20 cricket", "Synchronized swimming|Artistic swimming"],
    t50: ["Rugby sevens|Rugby 7s|Sevens", "Beach volleyball", "Softball", "Baseball", "Rowing|Rowing eight", "Relay|4x100 relay"],
    t25: ["Field hockey|Hockey", "Handball|Team handball", "Volleyball"],
    t10: ["Basketball", "Soccer|Football"]
  }
);
