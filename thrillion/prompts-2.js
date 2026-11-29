/* Thrillion prompts, set 2: NBA/basketball and MLB/baseball. */
(window.CHRILLION_PROMPTS = window.CHRILLION_PROMPTS || []).push(
  {
    id: "s2-nba-team", core: true, broad: true, text: "Name an NBA team",
    miracle: "Memphis Grizzlies|Grizzlies|Memphis", miracleNote: "The Grizzlies began in Vancouver and moved to Memphis in 2001.",
    trap: "Seattle SuperSonics|SuperSonics|Sonics|Seattle", trapNote: "The Sonics moved in 2008 and became the Oklahoma City Thunder.",
    t75: ["Charlotte Hornets|Hornets|Charlotte", "Sacramento Kings|Kings|Sacramento", "Portland Trail Blazers|Trail Blazers|Blazers|Portland", "Utah Jazz|Jazz|Utah", "Orlando Magic|Magic|Orlando", "Indiana Pacers|Pacers|Indiana", "Detroit Pistons|Pistons|Detroit", "Washington Wizards|Wizards|Washington", "Minnesota Timberwolves|Timberwolves|Wolves|Minnesota", "San Antonio Spurs|Spurs|San Antonio", "New Orleans Pelicans|Pelicans|New Orleans"],
    t50: ["Atlanta Hawks|Hawks|Atlanta", "Cleveland Cavaliers|Cavaliers|Cavs|Cleveland", "Houston Rockets|Rockets|Houston", "Oklahoma City Thunder|Thunder|OKC|Oklahoma City", "Phoenix Suns|Suns|Phoenix", "Toronto Raptors|Raptors|Toronto", "Brooklyn Nets|Nets|Brooklyn", "Dallas Mavericks|Mavericks|Mavs|Dallas", "Denver Nuggets|Nuggets|Denver", "Milwaukee Bucks|Bucks|Milwaukee", "Los Angeles Clippers|Clippers|LA Clippers"],
    t25: ["Philadelphia 76ers|76ers|Sixers|Philadelphia", "Miami Heat|Heat|Miami", "New York Knicks|Knicks|New York", "Chicago Bulls|Bulls|Chicago", "Boston Celtics|Celtics|Boston"],
    t10: ["Los Angeles Lakers|Lakers|LA Lakers", "Golden State Warriors|Warriors|Golden State"]
  },
  {
    id: "s2-nba-player", core: true, broad: true, text: "Name a famous NBA player",
    miracle: "Bob Pettit|Pettit", miracleNote: "Pettit was the first NBA MVP to win it in two different decades and a 1958 champion with the Hawks.",
    trap: "Lionel Messi|Messi", trapNote: "Messi is a soccer player, not an NBA player.",
    t75: ["Elgin Baylor|Baylor", "Dolph Schayes|Schayes", "George Mikan|Mikan", "Bob Cousy|Cousy", "John Havlicek|Havlicek", "Dave Cowens|Cowens", "Willis Reed", "Walt Frazier|Clyde Frazier", "Earl Monroe", "Pete Maravich|Maravich|Pistol Pete", "Rick Barry", "Nate Thurmond", "Moses Malone", "George Gervin|Gervin|Iceman", "Alex English", "Dominique Wilkins|Wilkins", "Bernard King", "Robert Parish|Parish", "Kevin McHale|McHale", "Joe Dumars|Dumars", "Clyde Drexler|Drexler", "Gary Payton", "Shawn Kemp", "Grant Hill", "Penny Hardaway|Anfernee Hardaway", "Chris Webber", "Paul Pierce", "Ray Allen", "Chris Bosh", "Manu Ginobili|Ginobili", "Jaylen Brown", "Donovan Mitchell", "Cade Cunningham", "Tyrese Haliburton|Haliburton", "Paolo Banchero|Banchero"],
    t50: ["Jerry West", "Oscar Robertson|Big O", "Tim Duncan|Duncan", "Julius Erving|Dr. J|Dr J|Doctor J", "Isiah Thomas", "Dennis Rodman|Rodman", "Karl Malone|Malone", "John Stockton|Stockton", "Patrick Ewing|Ewing", "Charles Barkley|Barkley", "David Robinson", "Hakeem Olajuwon|Olajuwon|Hakeem", "Reggie Miller", "Vince Carter|Vinsanity", "Tracy McGrady|T-Mac", "Allen Iverson|Iverson", "Steve Nash|Nash", "Dirk Nowitzki|Dirk|Nowitzki", "Chris Paul|CP3", "Dwyane Wade|Wade", "Tony Parker", "Kevin Garnett|KG", "Carmelo Anthony|Melo", "Dwight Howard", "Derrick Rose", "Russell Westbrook|Westbrook", "James Harden|Harden", "Damian Lillard|Lillard|Dame", "Kawhi Leonard|Kawhi", "Paul George", "Jimmy Butler", "Klay Thompson", "Draymond Green|Draymond", "Kyrie Irving|Kyrie", "Anthony Davis", "Zion Williamson|Zion", "Ja Morant|Morant", "Luka Doncic|Luka|Doncic", "Jayson Tatum|Tatum", "Devin Booker|Booker", "Trae Young", "Anthony Edwards|Ant Edwards|Edwards", "Victor Wembanyama|Wembanyama|Wemby", "Joel Embiid|Embiid", "Shai Gilgeous-Alexander|SGA", "Scottie Pippen|Pippen"],
    t25: ["Nikola Jokic|Jokic", "Giannis Antetokounmpo|Giannis", "Larry Bird|Bird", "Magic Johnson|Magic", "Kareem Abdul-Jabbar|Kareem|Lew Alcindor", "Wilt Chamberlain|Wilt", "Bill Russell|Russell", "Shaquille O'Neal|Shaq|Shaquille", "Kevin Durant|KD|Durant"],
    t10: ["Stephen Curry|Steph Curry|Steph|Curry", "Kobe Bryant|Kobe", "Michael Jordan|Jordan|MJ", "LeBron James|LeBron"]
  },
  {
    id: "s2-nba-mvp", core: true, text: "Name a player who has won the NBA regular-season MVP award",
    miracle: "Bob McAdoo|McAdoo", miracleNote: "McAdoo won the 1975 MVP while scoring 34 points a game for the Buffalo Braves.",
    trap: "Chris Paul|CP3", trapNote: "Paul finished second in the 2008 voting but never won the award.",
    t75: ["Bob Pettit|Pettit", "Oscar Robertson|Big O", "Wes Unseld|Unseld", "Willis Reed", "Dave Cowens|Cowens", "Bill Walton|Walton", "Moses Malone", "Julius Erving|Dr. J|Dr J"],
    t50: ["Bill Russell", "Wilt Chamberlain", "Karl Malone|Malone", "Charles Barkley|Barkley", "David Robinson", "Hakeem Olajuwon|Olajuwon", "Tim Duncan|Duncan", "Steve Nash|Nash", "Dirk Nowitzki|Dirk", "Allen Iverson|Iverson", "Derrick Rose|Rose", "Russell Westbrook|Westbrook", "James Harden|Harden", "Joel Embiid|Embiid", "Shai Gilgeous-Alexander|SGA", "Kevin Garnett|KG"],
    t25: ["Shaquille O'Neal|Shaq", "Kareem Abdul-Jabbar|Kareem", "Magic Johnson", "Larry Bird|Bird", "Kevin Durant|KD", "Giannis Antetokounmpo|Giannis", "Nikola Jokic|Jokic", "Kobe Bryant|Kobe"],
    t10: ["Stephen Curry|Steph Curry|Curry", "LeBron James|LeBron", "Michael Jordan|Jordan"]
  },
  {
    id: "s2-nba-position", core: true, broad: true, text: "Name a position in basketball",
    miracle: "Stretch four|Stretch 4", miracleNote: "A power forward who can shoot three-pointers, a modern role.",
    trap: "Quarterback", trapNote: "Quarterback is a football position.",
    t75: ["Combo guard", "Point forward", "Swingman", "Stretch five|Stretch 5", "Wing", "Rim protector", "3-and-D|3 and D", "Playmaker", "Floor general", "Two guard", "Small ball four"],
    t50: ["Shooting guard|SG", "Small forward|SF", "Power forward|PF", "Forward", "Guard", "Sixth Man"],
    t25: ["Center|C", "Point guard|PG"],
    t10: []
  },
  {
    id: "s2-nba-arena", broad: true, text: "Name an NBA arena",
    miracle: "Smoothie King Center|New Orleans Arena", miracleNote: "The Pelicans' home, formerly known as the New Orleans Arena.",
    trap: "Wembley Stadium|Wembley", trapNote: "Wembley is a soccer stadium in London.",
    t75: ["Moda Center|Rose Garden", "Delta Center|Vivint Arena|Vivint Smart Home Arena|EnergySolutions Arena", "Kia Center|Amway Center", "Gainbridge Fieldhouse|Bankers Life Fieldhouse|Conseco Fieldhouse", "Little Caesars Arena|The Palace of Auburn Hills|Palace of Auburn Hills", "Capital One Arena|Verizon Center|MCI Center", "Target Center", "Frost Bank Center|AT&T Center", "Spectrum Center", "State Farm Arena|Philips Arena", "Rocket Arena|Rocket Mortgage FieldHouse|Quicken Loans Arena|The Q", "Paycom Center|Chesapeake Energy Arena", "Footprint Center|Talking Stick Resort Arena|America West Arena", "Golden 1 Center", "Toyota Center", "FedExForum", "American Airlines Center", "Ball Arena|Pepsi Center", "Fiserv Forum", "Scotiabank Arena|Air Canada Centre", "Wells Fargo Center", "The Spectrum|Spectrum", "Intuit Dome"],
    t50: ["Chicago Stadium"],
    t25: ["Barclays Center", "United Center", "Chase Center", "TD Garden|Boston Garden", "Great Western Forum|The Forum|Forum"],
    t10: ["Crypto.com Arena|Staples Center", "Madison Square Garden|MSG|The Garden"]
  },
  {
    id: "s2-nba-title-team", core: true, text: "Name an NBA team that has won a championship",
    miracle: "Portland Trail Blazers|Trail Blazers|Blazers|Portland", miracleNote: "Portland won the 1977 title led by Bill Walton.",
    trap: "Phoenix Suns|Suns|Phoenix", trapNote: "The Suns have reached the Finals three times but have never won it.",
    t75: ["Washington Wizards|Wizards|Washington Bullets|Bullets", "Seattle SuperSonics|SuperSonics|Sonics", "Atlanta Hawks|Hawks|St. Louis Hawks", "Sacramento Kings|Kings|Rochester Royals|Royals", "Syracuse Nationals|Nationals", "Baltimore Bullets", "Minneapolis Lakers", "Philadelphia Warriors", "Cleveland Cavaliers|Cavaliers|Cavs", "Dallas Mavericks|Mavericks|Mavs", "Toronto Raptors|Raptors", "Denver Nuggets|Nuggets", "Milwaukee Bucks|Bucks", "Oklahoma City Thunder|Thunder|OKC"],
    t50: ["Detroit Pistons|Pistons", "Houston Rockets|Rockets", "San Antonio Spurs|Spurs", "Miami Heat|Heat", "Philadelphia 76ers|76ers|Sixers", "New York Knicks|Knicks"],
    t25: ["Chicago Bulls|Bulls", "Golden State Warriors|Warriors"],
    t10: ["Boston Celtics|Celtics", "Los Angeles Lakers|Lakers"]
  },
  {
    id: "s2-nba-coach", core: true, text: "Name a famous NBA coach",
    miracle: "Chuck Daly|Daly", miracleNote: "Daly coached the Detroit Pistons Bad Boys to back-to-back titles and the 1992 Dream Team.",
    trap: "Vince Lombardi|Lombardi", trapNote: "Lombardi was an NFL coach.",
    t75: ["K.C. Jones|KC Jones", "Bill Fitch", "Lenny Wilkens", "Red Holzman", "Alex Hannum", "Cotton Fitzsimmons", "Doug Collins", "George Karl", "Mike Brown", "Taylor Jenkins", "Ime Udoka", "Monty Williams", "Tyronn Lue|Ty Lue", "Rick Carlisle|Carlisle", "Nick Nurse", "Billy Donovan|Donovan", "Frank Vogel", "Quin Snyder", "Darvin Ham", "Mitch Johnson", "Chauncey Billups", "Mike Budenholzer|Budenholzer|Bud", "Jacque Vaughn", "Steve Nash"],
    t50: ["Larry Brown", "Rudy Tomjanovich|Rudy T", "Jerry Sloan|Sloan", "Don Nelson|Nellie", "Mike D'Antoni|D'Antoni", "Tom Thibodeau|Thibodeau", "Brad Stevens", "Mark Daigneault", "Mike Malone", "Joe Mazzulla|Mazzulla", "Jason Kidd", "Larry Bird"],
    t25: ["Doc Rivers|Rivers", "Erik Spoelstra|Spoelstra|Spo", "Red Auerbach|Auerbach", "Pat Riley|Riley", "Steve Kerr|Kerr"],
    t10: ["Gregg Popovich|Popovich|Pop", "Phil Jackson"]
  },
  {
    id: "s2-nba-center", core: true, text: "Name an NBA center",
    miracle: "Artis Gilmore|Gilmore", miracleNote: "The 7-foot-2 A-Train starred in the ABA and NBA and has the best career field-goal percentage in NBA history.",
    trap: "Magic Johnson|Magic", trapNote: "Magic famously filled in at center in the 1980 Finals but is a point guard.",
    t75: ["Bob Lanier|Lanier", "Dave Cowens", "Willis Reed", "Nate Thurmond", "Wes Unseld", "Bill Walton|Walton", "Robert Parish|Parish", "Moses Malone", "Rik Smits|Smits", "Dikembe Mutombo|Mutombo", "Alonzo Mourning|Mourning|Zo", "Vlade Divac|Divac", "Mark Eaton|Eaton", "Brad Daugherty|Daugherty", "Zydrunas Ilgauskas|Ilgauskas", "Yao Ming|Yao", "Marc Gasol|Gasol", "Brook Lopez|Lopez", "Rudy Gobert|Gobert", "Karl-Anthony Towns|KAT|Towns", "Bam Adebayo|Adebayo", "Clint Capela", "DeAndre Ayton|Ayton", "Jarrett Allen", "Domantas Sabonis|Sabonis", "Alperen Sengun|Sengun", "Chet Holmgren|Holmgren", "Evan Mobley|Mobley", "Jusuf Nurkic", "Deandre Jordan|DeAndre Jordan", "Andre Drummond", "Dwight Howard", "Tyson Chandler", "Ben Wallace"],
    t50: ["Patrick Ewing|Ewing", "David Robinson", "Hakeem Olajuwon|Olajuwon", "Tim Duncan|Duncan", "Anthony Davis", "Joel Embiid|Embiid", "Victor Wembanyama|Wembanyama|Wemby", "Bill Russell", "Kareem Abdul-Jabbar|Kareem", "Wilt Chamberlain|Wilt", "Nikola Jokic|Jokic"],
    t25: ["Shaquille O'Neal|Shaq"],
    t10: []
  },
  {
    id: "s2-nba-animal-team", broad: true, text: "Name an NBA team whose nickname is an animal",
    miracle: "New Orleans Pelicans|Pelicans|Pelican", miracleNote: "The Pelicans are named after Louisiana's state bird.",
    trap: "Los Angeles Lakers|Lakers", trapNote: "The Lakers are named after Minnesota's lakes, not an animal.",
    t75: ["Charlotte Hornets|Hornets|Hornet", "Atlanta Hawks|Hawks|Hawk", "Milwaukee Bucks|Bucks|Buck"],
    t50: ["Memphis Grizzlies|Grizzlies|Grizzly", "Minnesota Timberwolves|Timberwolves|Wolves", "Toronto Raptors|Raptors|Raptor"],
    t25: [],
    t10: ["Chicago Bulls|Bulls|Bull"]
  },
  {
    id: "s2-basketball-violation", broad: true, text: "Name a foul or violation in basketball",
    miracle: "Basket interference", miracleNote: "Touching the ball or rim while it is on or within the cylinder above the basket.",
    trap: "Offside|Offsides", trapNote: "Offside is a rule in soccer, football and hockey, not basketball.",
    t75: ["Eight-second violation|8-second violation|Eight seconds", "Five-second violation|Five seconds", "Inbound violation", "Lane violation", "Palming", "Illegal screen|Moving screen", "Hand-checking|Hand check", "Over-and-back|Backcourt violation|Over and back", "Kicking the ball|Kicked ball", "Flagrant foul|Flagrant", "Defensive three seconds|Defensive three second", "Elbowing", "Hacking|Hack", "Reaching in|Reach in", "Shot clock violation|Shot clock", "Out of bounds"],
    t50: ["Technical foul|Technical|Tech", "Offensive foul", "Blocking foul|Blocking", "Charging|Charge", "Goaltending|Goal tending", "Three-second violation|3-second violation|Three seconds|Three second violation", "Carrying|Carrying the ball"],
    t25: ["Double dribble|Double dribbling", "Traveling|Travelling|Walking"],
    t10: ["Foul|Personal foul"]
  },
  {
    id: "s2-basketball-move", broad: true, text: "Name a basketball move or type of shot",
    miracle: "Dream Shake", miracleNote: "Hakeem Olajuwon's famous series of low-post fakes.",
    trap: "Hat trick", trapNote: "A hat trick is three goals in a game in hockey or soccer.",
    t75: ["Up-and-under|Up and under", "Teardrop|Tear drop", "Turnaround jumper|Turnaround", "Windmill|Windmill dunk", "Tomahawk", "Reverse layup|Scoop", "Shammgod"],
    t50: ["Finger roll", "Bank shot", "Pump fake|Head fake", "Euro step|Eurostep", "Hesitation|Hesi", "Spin move", "Floater|Runner", "Post-up|Post up", "Behind-the-back|Behind the back", "Step-back|Stepback|Step back", "Skyhook|Sky hook", "Pick and roll|Pick-and-roll", "And-one|And one", "No-look pass"],
    t25: ["Jump hook|Hook shot", "Fadeaway|Fade away|Fade", "Alley-oop|Alley oop|Lob", "Free throw|Foul shot|Free-throw", "Crossover|Cross over", "Three-pointer|3-pointer|Three pointer|Triple", "Jump shot|Jumper"],
    t10: ["Layup|Lay-up|Lay up", "Slam dunk|Dunk"]
  },
  {
    id: "s2-basketball-court-term", broad: true, text: "Name a marking or part of a basketball court",
    miracle: "Restricted area|Restricted arc|Charge circle", miracleNote: "The small arc under the basket where defenders cannot draw a charge.",
    trap: "Goal line", trapNote: "A goal line belongs to football, hockey and soccer, not basketball.",
    t75: ["Block|Blocks", "Lane|Free throw lane", "Elbow", "Wing", "Corner|Corner three", "Baseline|Endline|End line", "Sideline", "Midcourt line|Half court line|Halfcourt line|Division line|Midcourt", "Center circle|Jump circle", "Key|The key", "Hash marks|Hash mark", "Top of the key", "Free throw circle", "Backcourt|Frontcourt"],
    t50: ["Backboard", "Free-throw line|Free throw line|Foul line", "Paint|The paint", "Rim|Hoop", "Net", "Basket", "Shot clock"],
    t25: ["Three-point line|3-point line|Arc|Three point arc|Three-point arc"],
    t10: ["Court|Floor|Hardwood"]
  },
  {
    id: "s2-nba-award", broad: true, text: "Name an NBA award",
    miracle: "Twyman-Stokes Teammate of the Year|Twyman-Stokes|Teammate of the Year", miracleNote: "Given to the player who is the best teammate, named for Jack Twyman and Maurice Stokes.",
    trap: "Heisman Trophy|Heisman", trapNote: "The Heisman is a college football award.",
    t75: ["Joe Dumars Trophy|Sportsmanship Award|Sportsmanship", "Hakeem Olajuwon Trophy", "Wilt Chamberlain Trophy", "John Havlicek Trophy", "Red Auerbach Trophy", "Maurice Podoloff Trophy|Podoloff Trophy", "Eddie Gottlieb Trophy"],
    t50: ["Jerry West Trophy|Clutch Player of the Year|Clutch Player", "Kobe Bryant All-Star MVP|All-Star MVP|All Star MVP", "All-NBA Team|All NBA", "All-Defensive Team|All Defensive Team", "Most Improved Player|MIP", "Coach of the Year"],
    t25: ["Bill Russell Trophy|Finals MVP|NBA Finals MVP", "Larry O'Brien Trophy|O'Brien Trophy", "Defensive Player of the Year|DPOY", "Rookie of the Year|ROY", "Sixth Man of the Year|Sixth Man"],
    t10: ["Michael Jordan Trophy|Kia MVP|NBA MVP|MVP"]
  },
  {
    id: "s2-dream-team", broad: true, text: "Name a member of the 1992 US Olympic basketball Dream Team",
    miracle: "Christian Laettner|Laettner", miracleNote: "Laettner was the only college player on the 1992 Dream Team.",
    trap: "Kobe Bryant|Kobe", trapNote: "Kobe was a teenager in 1992 and joined Team USA in 2008.",
    t75: ["Chris Mullin|Mullin", "Clyde Drexler|Drexler", "John Stockton|Stockton", "Karl Malone|Malone", "David Robinson|Robinson", "Patrick Ewing|Ewing"],
    t50: ["Scottie Pippen|Pippen", "Charles Barkley|Barkley"],
    t25: ["Larry Bird|Bird", "Magic Johnson|Magic"],
    t10: ["Michael Jordan|Jordan"]
  },
  {
    id: "s2-mlb-team", core: true, broad: true, text: "Name an MLB team",
    miracle: "Tampa Bay Rays|Rays|Tampa Bay", miracleNote: "The Rays joined in 1998 as the Devil Rays and have reached the World Series twice.",
    trap: "Brooklyn Dodgers|Brooklyn", trapNote: "The Dodgers left Brooklyn for Los Angeles in 1957.",
    t75: ["Milwaukee Brewers|Brewers|Milwaukee", "Kansas City Royals|Royals|Kansas City", "Cincinnati Reds|Reds|Cincinnati", "Miami Marlins|Marlins|Miami", "Colorado Rockies|Rockies|Colorado", "Arizona Diamondbacks|Diamondbacks|D-backs|Arizona", "Minnesota Twins|Twins|Minnesota", "Seattle Mariners|Mariners|Seattle", "Oakland Athletics|Athletics|A's|Oakland|Sacramento Athletics", "Texas Rangers|Rangers|Texas"],
    t50: ["Detroit Tigers|Tigers|Detroit", "Cleveland Guardians|Guardians|Cleveland", "Pittsburgh Pirates|Pirates|Pittsburgh", "Washington Nationals|Nationals|Nats|Washington", "San Diego Padres|Padres|San Diego", "Baltimore Orioles|Orioles|Baltimore", "Toronto Blue Jays|Blue Jays|Toronto", "Chicago White Sox|White Sox|Chicago White Sox", "Los Angeles Angels|Angels|Anaheim Angels", "Houston Astros|Astros|Houston", "Atlanta Braves|Braves|Atlanta", "Philadelphia Phillies|Phillies|Philadelphia", "St. Louis Cardinals|Cardinals|St Louis Cardinals|St. Louis"],
    t25: ["Boston Red Sox|Red Sox|Boston", "Chicago Cubs|Cubs", "San Francisco Giants|Giants|SF Giants", "New York Mets|Mets"],
    t10: ["New York Yankees|Yankees|NY Yankees", "Los Angeles Dodgers|Dodgers|LA Dodgers"]
  },
  {
    id: "s2-mlb-hall-of-famer", core: true, text: "Name a baseball Hall of Famer",
    miracle: "Satchel Paige|Paige", miracleNote: "Paige starred in the Negro Leagues and became the oldest MLB rookie at 42.",
    trap: "Barry Bonds|Bonds", trapNote: "Bonds has not been elected to the Hall of Fame.",
    t75: ["Mel Ott", "Jimmie Foxx|Foxx", "Lefty Grove|Grove", "Robin Roberts", "Juan Marichal|Marichal", "Harmon Killebrew|Killebrew", "Willie McCovey|McCovey", "Steve Carlton", "Catfish Hunter", "Rollie Fingers", "Jim Rice", "Ryne Sandberg|Sandberg", "Todd Helton", "Joe Mauer", "Scott Rolen", "Larry Walker", "Edgar Martinez"],
    t50: ["Cy Young", "Walter Johnson", "Christy Mathewson|Mathewson", "Honus Wagner|Wagner", "Tris Speaker|Speaker", "Rogers Hornsby|Hornsby", "Josh Gibson|Gibson", "Cool Papa Bell", "Roy Campanella|Campanella", "Whitey Ford|Ford", "Duke Snider|Snider", "Stan Musial|Musial", "Bob Gibson", "Brooks Robinson", "Frank Robinson", "Carl Yastrzemski|Yaz", "Lou Brock", "Reggie Jackson|Mr. October", "Joe Morgan", "Johnny Bench|Bench", "Rod Carew|Carew", "Tom Seaver|Seaver", "Gary Carter", "Eddie Murray", "Paul Molitor|Molitor", "Robin Yount|Yount", "Kirby Puckett|Puckett", "Ozzie Smith", "Wade Boggs|Boggs", "Dave Winfield", "Rickey Henderson|Henderson", "Mike Schmidt|Schmidt", "George Brett|Brett", "Dennis Eckersley", "Randy Johnson", "Greg Maddux|Maddux", "Tom Glavine|Glavine", "John Smoltz|Smoltz", "Pedro Martinez|Pedro", "Mike Piazza|Piazza", "Frank Thomas|Big Hurt", "Chipper Jones", "Jim Thome|Thome", "Vladimir Guerrero|Vlad Guerrero", "Ichiro Suzuki|Ichiro", "David Ortiz|Big Papi|Ortiz", "Roy Halladay|Halladay", "Ernie Banks|Banks"],
    t25: ["Yogi Berra|Berra", "Sandy Koufax|Koufax", "Roberto Clemente|Clemente", "Nolan Ryan|Ryan", "Tony Gwynn|Gwynn", "Cal Ripken Jr.|Cal Ripken|Ripken", "Ken Griffey Jr.|Ken Griffey|Griffey", "Mariano Rivera|Rivera", "Derek Jeter|Jeter", "Ty Cobb|Cobb", "Lou Gehrig|Gehrig", "Joe DiMaggio|DiMaggio", "Mickey Mantle|Mantle", "Ted Williams", "Willie Mays|Mays", "Hank Aaron|Aaron"],
    t10: ["Jackie Robinson", "Babe Ruth|Ruth"]
  },
  {
    id: "s2-mlb-current-star", core: true, text: "Name a current MLB star",
    miracle: "Cal Raleigh|Raleigh", miracleNote: "The Mariners catcher hit 60 home runs in 2025, a record for a catcher.",
    trap: "Babe Ruth|Ruth", trapNote: "Ruth is a legend but retired in 1935.",
    t75: ["Marcell Ozuna", "Cody Bellinger|Bellinger", "Jazz Chisholm Jr.|Jazz Chisholm", "Wyatt Langford", "Jackson Chourio|Chourio", "Roman Anthony", "Jackson Holliday"],
    t50: ["Corbin Carroll|Carroll", "Bobby Witt Jr.|Bobby Witt|Witt", "Gunnar Henderson|Henderson", "Elly De La Cruz|De La Cruz", "Tarik Skubal|Skubal", "Garrett Crochet|Crochet", "Jacob deGrom|deGrom", "Zack Wheeler|Wheeler", "Corbin Burnes|Burnes", "Spencer Strider|Strider", "Julio Rodriguez|J-Rod", "Fernando Tatis Jr.|Tatis", "Jose Ramirez", "Rafael Devers|Devers", "Pete Alonso|Alonso", "Kyle Tucker|Tucker", "Alex Bregman|Bregman", "Yordan Alvarez|Alvarez", "Jose Altuve|Altuve", "Freddie Freeman|Freeman", "Manny Machado|Machado", "Trea Turner", "Kyle Schwarber|Schwarber", "Ronald Acuna Jr.|Acuna", "Matt Olson", "Max Scherzer|Scherzer", "Clayton Kershaw|Kershaw", "Justin Verlander|Verlander", "Gerrit Cole|Cole", "Yoshinobu Yamamoto|Yamamoto", "Roki Sasaki|Sasaki", "Vladimir Guerrero Jr.|Vlad Jr.|Vlad Guerrero Jr.", "Bo Bichette|Bichette"],
    t25: ["Paul Skenes|Skenes", "Francisco Lindor|Lindor", "Juan Soto|Soto", "Bryce Harper|Harper", "Mookie Betts|Betts", "Mike Trout|Trout"],
    t10: ["Aaron Judge|Judge", "Shohei Ohtani|Ohtani"]
  },
  {
    id: "s2-baseball-position", core: true, broad: true, text: "Name a position in baseball",
    miracle: "Designated hitter|DH", miracleNote: "A player who bats in place of the pitcher but does not play defense.",
    trap: "Goalkeeper|Goalie", trapNote: "A goalkeeper plays in hockey and soccer, not baseball.",
    t75: ["Closer", "Setup man|Setup pitcher|Set-up man", "Utility player|Utility man|Utility infielder", "Pinch hitter|Pinch-hitter", "Pinch runner|Pinch-runner", "Relief pitcher|Reliever|Middle reliever", "Starting pitcher|Starter", "Opener", "Left field|Right field|Center field"],
    t50: ["Shortstop|SS", "Second base|Second baseman|2B", "Third base|Third baseman|3B", "First base|First baseman|1B", "Catcher", "Left fielder|Right fielder", "Center fielder"],
    t25: ["Outfielder|Outfield", "Infielder|Infield"],
    t10: ["Pitcher", "Batter|Hitter"]
  },
  {
    id: "s2-baseball-pitch", core: true, broad: true, text: "Name a type of baseball pitch",
    miracle: "Eephus|Eephus pitch", miracleNote: "An extremely slow, high-arcing pitch used as a surprise.",
    trap: "Hail Mary", trapNote: "A Hail Mary is a long pass in football.",
    t75: ["Palmball|Palm ball", "Forkball|Fork ball", "Splitter|Split-finger fastball|Split-finger|Splitty", "Cutter|Cut fastball", "Two-seam fastball|Two-seamer|Two seamer", "Four-seam fastball|Four-seamer|Four seamer", "Sweeper", "Slurve", "Screwball", "Gyroball", "Knuckle curve|Knuckle-curve", "Circle change|Circle changeup", "Spitball|Spitter", "Vulcan changeup|Vulcan", "Sinker|Sinking fastball", "Shuuto"],
    t50: ["Knuckleball|Knuckler|Knuckle ball", "Changeup|Change-up|Change up", "Slider"],
    t25: ["Curveball|Curve ball|Curve"],
    t10: ["Fastball|Fast ball", "Heater"]
  },
  {
    id: "s2-ways-on-base", text: "Name a way a batter can reach base in baseball",
    miracle: "Catcher's interference|Catchers interference", miracleNote: "If the catcher hinders the swing, the batter is awarded first base.",
    trap: "Strikeout", trapNote: "A strikeout is an out, though a batter can reach on a dropped third strike.",
    t75: ["Dropped third strike|Uncaught third strike", "Fielder's choice|Fielders choice", "Intentional walk|IBB|Intentional base on balls", "Reach on error|Error|Fielding error", "Infield hit", "Bunt single|Bunt hit|Drag bunt", "Fan interference", "Obstruction"],
    t50: ["Triple", "Double", "Single", "Base hit|Hit", "Hit by pitch|HBP|Plunked|Hit batsman"],
    t25: ["Home run|Homer"],
    t10: ["Walk|Base on balls|BB"]
  },
  {
    id: "s2-baseball-stat", broad: true, text: "Name a baseball statistic",
    miracle: "FIP|Fielding independent pitching", miracleNote: "A pitching measure that uses only results the pitcher controls.",
    trap: "Passer rating", trapNote: "Passer rating is a football quarterback measure.",
    t75: ["BABIP|Batting average on balls in play", "OPS plus|Adjusted OPS", "ERA plus|Adjusted ERA", "wOBA", "wRC+", "Launch angle", "Spin rate", "Barrel rate", "xBA|Expected batting average", "xwOBA", "Isolated power|ISO", "Pitches per plate appearance|P/PA", "Complete games|Complete game", "Shutouts|Shutout", "Range factor", "Defensive runs saved|DRS", "Ultimate zone rating|UZR", "Outs above average|OAA", "Win probability added|WPA", "Left on base|LOB", "Walk rate|BB%", "K/9|Strikeouts per nine", "Pitch count", "Plate appearances|PA", "At bats|AB", "Extra-base hits|XBH", "Grand slams", "Double plays|GIDP"],
    t50: ["WHIP|Walks plus hits per inning pitched", "Wins above replacement|WAR", "Exit velocity", "Slugging percentage|SLG|Slugging", "Holds|Hold", "Total bases", "Putouts|Putout", "Assists", "Fielding percentage", "Strikeout rate|K%", "Quality start", "On-base percentage|OBP|On base percentage", "OPS|On-base plus slugging", "Earned run average|ERA", "Saves|Save", "Stolen bases|SB", "Runs batted in|RBI|RBIs", "Strikeouts|K's|Ks"],
    t25: ["Batting average|AVG|BA", "Home runs|HR"],
    t10: ["Runs|Hits"]
  },
  {
    id: "s2-mlb-ballpark", broad: true, text: "Name a famous MLB ballpark",
    miracle: "Crosley Field", miracleNote: "Cincinnati's old ballpark hosted the first night game in the majors in 1935.",
    trap: "Soldier Field", trapNote: "Soldier Field is a football stadium in Chicago.",
    t75: ["Nationals Park", "loanDepot park|Marlins Park", "Oakland Coliseum|Oakland Alameda Coliseum", "Sutter Health Park", "George M. Steinbrenner Field|Steinbrenner Field", "Veterans Stadium|The Vet", "Three Rivers Stadium", "Olympic Stadium", "Metrodome|Hubert H. Humphrey Metrodome", "Kingdome", "Cinergy Field|Riverfront Stadium", "Forbes Field", "Sportsman's Park"],
    t50: ["Kauffman Stadium|Royals Stadium", "Comerica Park", "Great American Ball Park", "Truist Park|SunTrust Park", "Daikin Park|Minute Maid Park|Enron Field", "Citizens Bank Park", "Progressive Field|Jacobs Field", "PNC Park", "Target Field", "Rate Field|Guaranteed Rate Field|U.S. Cellular Field|Comiskey Park", "Chase Field|Bank One Ballpark", "T-Mobile Park|Safeco Field", "Globe Life Field", "Rogers Centre|SkyDome", "American Family Field|Miller Park", "Tropicana Field|The Trop", "Angel Stadium|Anaheim Stadium", "Candlestick Park|Candlestick", "Shea Stadium|Shea", "Polo Grounds", "Ebbets Field", "Tiger Stadium|Briggs Stadium|Navin Field", "Astrodome|Houston Astrodome"],
    t25: ["Camden Yards|Oriole Park at Camden Yards", "Citi Field", "Coors Field", "Petco Park", "Busch Stadium", "Oracle Park|AT&T Park|SBC Park|Pacific Bell Park"],
    t10: ["Yankee Stadium|The House that Ruth Built", "Fenway Park|Fenway", "Dodger Stadium|Chavez Ravine", "Wrigley Field|Wrigley"]
  },
  {
    id: "s2-mlb-moment", core: true, text: "Name a famous moment or event in baseball history",
    miracle: "Carlton Fisk Game 6 home run|Fisk waves it fair|Fisk home run|Fisk", miracleNote: "Carlton Fisk waved his 1975 World Series homer fair at Fenway Park.",
    trap: "Hail Mary", trapNote: "A Hail Mary is a football play.",
    t75: ["Pine Tar Game|Pine tar incident", "Disco Demolition Night|Disco Demolition", "Ichiro 262 hits|Ichiro hit record", "Sosa corked bat", "Immaculate inning", "Bucky Dent home run|Bucky Dent|Bucky Bleeping Dent", "Aaron Boone home run|Aaron Boone", "David Freese Game 6|Freese Game 6", "Dave Roberts steal|The Steal|Roberts steal", "Madison Bumgarner Game 7|Bumgarner Game 7", "Freddie Freeman walk-off grand slam|Freeman grand slam", "Clayton Kershaw no-hitter|Kershaw no-hitter"],
    t50: ["Don Larsen perfect game|Larsen's perfect game|Larsen perfect game", "Bill Mazeroski home run|Mazeroski home run|Maz's homer", "Kirk Gibson home run|Gibson's homer|Gibson homer", "Joe Carter walk-off|Joe Carter home run|Carter's walk-off", "Bartman|Steve Bartman|Bartman play", "Buckner's error|Bill Buckner error|Buckner error|Buckner", "Curse of the Bambino|Curse of the Billy Goat", "Black Sox Scandal|Black Sox|1919 World Series", "Shot Heard Round the World|Bobby Thomson home run|Thomson", "Roger Maris 61|Maris 61|61 in 61", "McGwire and Sosa home run race|Home run race|McGwire Sosa", "Joe DiMaggio hitting streak|DiMaggio 56|56-game hitting streak", "Ted Williams .406", "Red Sox 2004 comeback|2004 ALCS|Red Sox reverse the curse", "Derek Jeter flip|The Flip", "Pete Rose 4,192|Rose breaks Cobb's record", "Ohtani 50-50|50-50 season", "Bonds 756|Bonds breaks Aaron's record", "Miracle Mets|1969 Mets|Miracle Mets 1969", "Willie Mays catch|The Catch Willie Mays|Mays' catch", "Babe Ruth 60 home runs|Ruth 60"],
    t25: ["Called shot|Babe Ruth called shot", "Jackie Robinson debut|Jackie Robinson breaks color barrier", "Hank Aaron 715|Aaron breaks Ruth's record|715", "Cal Ripken 2,131|Ripken streak|Ripken's streak|Iron Man streak", "Lou Gehrig farewell|Gehrig's speech|Luckiest man", "Cubs 2016 World Series|Cubs win 2016|Cubs break the curse"],
    t10: []
  }
);
