/* Thrillion prompts, set 1: NFL and American football. */
(window.CHRILLION_PROMPTS = window.CHRILLION_PROMPTS || []).push(
  {
    id: "s1-nfl-team", core: true, broad: true, text: "Name an NFL team",
    miracle: "Jacksonville Jaguars|Jaguars|Jacksonville|Jags", miracleNote: "The Jaguars joined in 1995 and are one of the least named of the 32 teams.",
    trap: "Oakland Raiders|Oakland", trapNote: "Oakland is a former home of the Raiders; the team now plays in Las Vegas.",
    t75: ["Tennessee Titans|Titans|Tennessee", "Carolina Panthers|Panthers|Carolina", "Houston Texans|Texans|Houston", "Arizona Cardinals|Cardinals|Arizona", "Washington Commanders|Commanders|Washington", "Cincinnati Bengals|Bengals|Cincinnati"],
    t50: ["Atlanta Falcons|Falcons|Atlanta", "Detroit Lions|Lions|Detroit", "Los Angeles Chargers|Chargers|LA Chargers", "Cleveland Browns|Browns|Cleveland", "Indianapolis Colts|Colts|Indianapolis", "Minnesota Vikings|Vikings|Minnesota", "New Orleans Saints|Saints|New Orleans", "New York Jets|Jets|NY Jets", "Miami Dolphins|Dolphins|Miami", "Tampa Bay Buccaneers|Buccaneers|Bucs|Tampa Bay"],
    t25: ["Buffalo Bills|Bills|Buffalo", "Baltimore Ravens|Ravens|Baltimore", "Seattle Seahawks|Seahawks|Seattle", "Denver Broncos|Broncos|Denver", "Los Angeles Rams|Rams|LA Rams", "Las Vegas Raiders|Raiders|Las Vegas", "Chicago Bears|Bears|Chicago", "New York Giants|Giants|NY Giants", "Philadelphia Eagles|Eagles|Philadelphia", "San Francisco 49ers|49ers|Niners|San Francisco"],
    t10: ["Dallas Cowboys|Cowboys|Dallas", "New England Patriots|Patriots|Pats|New England", "Kansas City Chiefs|Chiefs|Kansas City", "Green Bay Packers|Packers|Green Bay", "Pittsburgh Steelers|Steelers|Pittsburgh"]
  },
  {
    id: "s1-nfl-quarterback", core: true, broad: true, text: "Name an NFL quarterback",
    miracle: "Steve Young|Young", miracleNote: "Hall of Famer who succeeded Joe Montana and won a Super Bowl MVP with the 49ers.",
    trap: "Tim Tebow|Tebow", trapNote: "Tebow was a famous college star but had a short NFL career.",
    t75: ["Roger Staubach|Staubach", "Bart Starr|Starr", "Len Dawson|Dawson", "Kurt Warner|Warner", "Warren Moon|Moon", "Boomer Esiason|Esiason", "Jim Kelly", "Ken Stabler|Stabler", "Bob Griese|Griese", "Sonny Jurgensen|Jurgensen", "Fran Tarkenton|Tarkenton", "Y.A. Tittle|YA Tittle|Tittle", "Bobby Layne", "Sammy Baugh|Baugh", "Norm Van Brocklin|Van Brocklin", "Sam Darnold|Darnold", "Bo Nix|Nix", "Jayden Daniels", "Drake Maye|Maye", "Brock Purdy|Purdy", "Daniel Jones", "Geno Smith", "Baker Mayfield|Mayfield", "Jared Goff|Goff"],
    t50: ["Terry Bradshaw|Bradshaw", "Troy Aikman|Aikman", "Jim Plunkett|Plunkett", "Phil Simms|Simms", "Joe Namath|Namath", "Johnny Unitas|Unitas", "Donovan McNabb|McNabb", "Matt Ryan", "Philip Rivers|Rivers", "Tony Romo|Romo", "Ben Roethlisberger|Roethlisberger|Big Ben", "Russell Wilson", "Matthew Stafford|Stafford", "Dak Prescott|Prescott", "Jalen Hurts|Hurts", "Justin Herbert|Herbert", "Lamar Jackson", "Joe Burrow|Burrow", "Josh Allen", "Kyler Murray", "Trevor Lawrence", "Caleb Williams", "Michael Vick|Vick", "Cam Newton", "Eli Manning", "Dan Marino|Marino", "Drew Bledsoe|Bledsoe", "Dan Fouts|Fouts"],
    t25: ["Joe Montana|Montana", "John Elway|Elway", "Brett Favre|Favre", "Drew Brees|Brees", "Aaron Rodgers|Rodgers", "Peyton Manning"],
    t10: ["Tom Brady|Brady", "Patrick Mahomes|Mahomes"]
  },
  {
    id: "s1-nfl-running-back", core: true, broad: true, text: "Name an NFL running back",
    miracle: "Lenny Moore", miracleNote: "A Colts Hall of Famer from the 1950s and 1960s who scored touchdowns in 18 straight games.",
    trap: "Patrick Mahomes|Mahomes", trapNote: "Mahomes is a quarterback, not a running back.",
    t75: ["Gale Sayers|Sayers", "Larry Csonka|Csonka", "John Riggins|Riggins", "Joe Perry", "Ottis Anderson", "Eddie George", "Ricky Watters", "Terrell Davis|T.D.|TD", "Chris Johnson", "Clinton Portis|Portis", "Shaun Alexander", "Priest Holmes", "Edgerrin James", "Fred Taylor", "Jamal Lewis", "Jim Taylor", "Floyd Little", "Ricky Williams", "Curtis Martin", "Marcus Allen", "Thurman Thomas", "Earl Campbell|Campbell", "Franco Harris", "Mike Alstott|Alstott", "Rashaad Penny"],
    t50: ["Jerome Bettis|Bettis|The Bus", "Tony Dorsett|Dorsett", "Bo Jackson", "Marshawn Lynch|Lynch|Beast Mode", "Frank Gore|Gore", "Adrian Peterson", "Marshall Faulk|Faulk", "Eric Dickerson|Dickerson", "Ezekiel Elliott|Zeke Elliott|Zeke", "Josh Jacobs", "Alvin Kamara|Kamara", "Nick Chubb|Chubb", "Jonathan Taylor", "Bijan Robinson|Bijan", "Jahmyr Gibbs|Gibbs", "Saquon Barkley|Saquon", "Joe Mixon", "Derrick Henry", "Le'Veon Bell|Bell", "LeSean McCoy|Shady McCoy|McCoy"],
    t25: ["Christian McCaffrey|McCaffrey|CMC", "LaDainian Tomlinson|Tomlinson|LT", "Jim Brown", "Emmitt Smith"],
    t10: ["Walter Payton|Payton|Sweetness", "Barry Sanders|Sanders"]
  },
  {
    id: "s1-nfl-wide-receiver", core: true, broad: true, text: "Name an NFL wide receiver",
    miracle: "Don Hutson|Hutson", miracleNote: "A Packers pioneer of the 1930s and 1940s who set records that stood for decades.",
    trap: "Travis Kelce|Kelce", trapNote: "Kelce is a tight end, not a wide receiver.",
    t75: ["Raymond Berry", "Lance Alworth|Alworth|Bambi", "Paul Warfield|Warfield", "Fred Biletnikoff|Biletnikoff", "Charley Taylor", "Harold Carmichael|Carmichael", "Drew Pearson", "Art Monk|Monk", "Steve Largent|Largent", "Henry Ellard", "Gary Clark", "Isaac Bruce|Bruce", "Torry Holt|Holt", "Reggie Wayne|Wayne", "Donald Driver|Driver", "Hines Ward|Ward", "Muhsin Muhammad", "Joe Horn", "Plaxico Burress|Burress", "Santana Moss", "Brandon Lloyd", "Mike Wallace", "Antonio Brown", "Brandin Cooks", "Tyler Lockett", "Amari Cooper", "Chris Olave", "Jaxon Smith-Njigba|JSN", "Malik Nabers|Nabers", "Marvin Harrison Jr."],
    t50: ["Lynn Swann|Swann", "Michael Irvin|Irvin", "Cris Carter|Carter", "Tim Brown", "Marvin Harrison Sr.|Marvin Harrison", "Jimmy Smith", "Andre Johnson", "Anquan Boldin|Boldin", "Wes Welker|Welker", "Julian Edelman|Edelman", "Larry Fitzgerald|Fitzgerald|Fitz", "Calvin Johnson|Megatron", "Roddy White", "Brandon Marshall", "Chad Johnson|Ochocinco|Chad Ochocinco", "DeSean Jackson", "Julio Jones", "Odell Beckham Jr.|Odell Beckham|OBJ", "Mike Evans", "DK Metcalf", "A.J. Brown|AJ Brown", "Amon-Ra St. Brown|Amon-Ra", "Cooper Kupp|Kupp", "Davante Adams", "Stefon Diggs|Diggs", "DeAndre Hopkins|Nuk Hopkins", "Keenan Allen", "Puka Nacua|Puka", "Deebo Samuel", "Ja'Marr Chase|Chase"],
    t25: ["Terrell Owens|T.O.|TO", "Randy Moss|Moss", "Tyreek Hill|Hill|Cheetah", "Justin Jefferson|Jefferson", "CeeDee Lamb|Lamb"],
    t10: ["Jerry Rice|Rice"]
  },
  {
    id: "s1-nfl-tight-end", core: true, text: "Name an NFL tight end",
    miracle: "Mark Bavaro|Bavaro", miracleNote: "A bruising Giants tight end on two Super Bowl champion teams.",
    trap: "Julian Edelman|Edelman", trapNote: "Edelman was a wide receiver, not a tight end.",
    t75: ["Dave Casper|Casper", "Ozzie Newsome|Newsome", "Todd Christensen", "Keith Jackson", "John Mackey|Mackey", "Jackie Smith", "Kellen Winslow Sr.|Kellen Winslow", "Shannon Sharpe|Sharpe", "Dallas Clark", "Jeremy Shockey|Shockey", "Heath Miller", "Delanie Walker", "Greg Olsen|Olsen", "Vernon Davis", "Zach Ertz|Ertz", "Dallas Goedert|Goedert", "Evan Engram", "Kyle Pitts|Pitts", "Sam LaPorta|LaPorta", "T.J. Hockenson|TJ Hockenson|Hockenson", "Mark Andrews", "Trey McBride|McBride", "Dalton Kincaid|Kincaid", "Pat Freiermuth|Freiermuth", "Jason Witten|Witten", "Tony Gonzalez|Gonzalez"],
    t50: ["Antonio Gates|Gates", "Jimmy Graham|Graham", "Brock Bowers|Bowers", "George Kittle|Kittle", "Mike Ditka|Ditka"],
    t25: ["Rob Gronkowski|Gronkowski|Gronk"],
    t10: ["Travis Kelce|Kelce"]
  },
  {
    id: "s1-super-bowl-qb", core: true, text: "Name a quarterback who has won a Super Bowl",
    miracle: "Jeff Hostetler|Hostetler", miracleNote: "Hostetler stepped in for the injured Phil Simms and won Super Bowl XXV with the Giants.",
    trap: "Dan Marino|Marino", trapNote: "Marino never won a Super Bowl.",
    t75: ["Len Dawson|Dawson", "Bob Griese|Griese", "Ken Stabler|Stabler|Snake", "Jim Plunkett|Plunkett", "Joe Theismann|Theismann", "Doug Williams", "Mark Rypien|Rypien", "Jim McMahon|McMahon", "Brad Johnson", "Trent Dilfer|Dilfer", "Johnny Unitas|Unitas", "Joe Flacco|Flacco", "Nick Foles|Foles", "Matthew Stafford|Stafford", "Joe Namath|Namath", "Roger Staubach|Staubach", "Phil Simms|Simms", "Steve Young", "Terry Bradshaw|Bradshaw", "Bart Starr|Starr", "Troy Aikman|Aikman"],
    t50: ["Kurt Warner|Warner", "Ben Roethlisberger|Roethlisberger|Big Ben", "Russell Wilson", "Jalen Hurts|Hurts", "Eli Manning|Eli", "John Elway|Elway", "Brett Favre|Favre", "Joe Montana|Montana"],
    t25: ["Drew Brees|Brees", "Aaron Rodgers|Rodgers", "Peyton Manning|Peyton"],
    t10: ["Tom Brady|Brady", "Patrick Mahomes|Mahomes"]
  },
  {
    id: "s1-non-qb-super-bowl-mvp", core: true, text: "Name a non-quarterback who was named Super Bowl MVP",
    miracle: "Chuck Howley|Howley", miracleNote: "Howley is the only player from a losing team to win Super Bowl MVP, after Super Bowl V.",
    trap: "Tom Brady|Brady", trapNote: "Brady won Super Bowl MVP, but he is a quarterback.",
    t75: ["Jake Scott", "Harvey Martin", "Randy White", "Larry Brown", "Richard Dent", "Ottis Anderson", "Desmond Howard", "Dexter Jackson", "Deion Branch|Branch", "Malcolm Smith", "Santonio Holmes|Holmes", "Hines Ward|Ward", "Fred Biletnikoff|Biletnikoff", "Larry Csonka|Csonka", "John Riggins|Riggins", "Marcus Allen", "Ray Lewis"],
    t50: ["Franco Harris", "Lynn Swann|Swann", "Jerry Rice", "Emmitt Smith", "Terrell Davis", "Julian Edelman|Edelman", "Von Miller", "Cooper Kupp|Kupp"],
    t25: [],
    t10: []
  },
  {
    id: "s1-offensive-position", core: true, broad: true, text: "Name an offensive position in American football",
    miracle: "Fullback|FB", miracleNote: "A blocking and short-yardage back that has become rare in the modern NFL.",
    trap: "Linebacker", trapNote: "Linebacker is a defensive position.",
    t75: ["Slot receiver|Slot back|Slotback", "Flanker", "Split end", "H-back|H back", "Wingback|Wing back", "Halfback|HB", "Left guard|Right guard", "Left tackle|Right tackle", "Offensive guard|Guard", "Offensive tackle|Tackle", "Tailback", "Long snapper|Snapper"],
    t50: ["Center|C", "Tight end|TE", "Wide receiver|WR|Receiver", "Offensive lineman|Offensive line|Lineman", "Running back|RB"],
    t25: ["Kicker", "Punter"],
    t10: ["Quarterback|QB"]
  },
  {
    id: "s1-defensive-position", core: true, broad: true, text: "Name a defensive position in American football",
    miracle: "Nickelback|Nickel back|Nickel", miracleNote: "The fifth defensive back, usually covering the slot receiver.",
    trap: "Kicker", trapNote: "A kicker is a special teams player, not a defender.",
    t75: ["Dimeback|Dime back|Dime", "Strong safety|Free safety", "Nose tackle|Nose guard", "Defensive end|DE", "Defensive tackle|DT", "Edge rusher|Edge", "Middle linebacker|Mike", "Outside linebacker|OLB", "Inside linebacker|ILB", "Cornerback|Corner|CB", "Slot corner", "Weak-side linebacker|Will linebacker", "Sam linebacker|Strongside linebacker"],
    t50: ["Safety|S", "Defensive back|DB", "Defensive lineman|Defensive line"],
    t25: ["Linebacker|LB"],
    t10: []
  },
  {
    id: "s1-football-penalty", core: true, broad: true, text: "Name a penalty in American football",
    miracle: "Chop block", miracleNote: "An illegal block low on a defender who is already being blocked high.",
    trap: "Foul ball", trapNote: "A foul ball is a baseball term, not a football penalty.",
    t75: ["Illegal formation", "Illegal shift", "Illegal motion", "Illegal contact", "Illegal use of hands", "Ineligible receiver downfield", "Intentional grounding", "Roughing the kicker", "Running into the kicker", "Horse-collar tackle|Horse collar", "Facemask|Face mask", "Tripping", "Encroachment", "Neutral zone infraction", "Illegal touching", "Illegal block in the back|Block in the back", "Clipping", "Too many men on the field|Too many men", "Unsportsmanlike conduct", "Defensive pass interference", "Offensive pass interference", "Tackling the quarterback late|Late hit", "Illegal forward pass"],
    t50: ["Roughing the passer", "Unnecessary roughness", "Personal foul", "Taunting", "Spearing", "Illegal substitution", "Delay of game", "Defensive holding", "Offensive holding", "Hands to the face"],
    t25: ["Pass interference", "False start", "Offside|Offsides"],
    t10: ["Holding"]
  },
  {
    id: "s1-ways-to-score", broad: true, text: "Name a way to score points in American football",
    miracle: "Defensive two-point conversion|Defensive conversion", miracleNote: "A defender can score two points by returning a failed conversion attempt to the other end zone.",
    trap: "Home run", trapNote: "A home run is a baseball term.",
    t75: ["Pick six|Pick-six", "Fumble return|Fumble return touchdown", "Kickoff return touchdown|Kick return touchdown", "Punt return touchdown", "Blocked punt touchdown|Blocked kick return", "Missed field goal return touchdown"],
    t50: ["Two-point conversion|Two point conversion|2-point conversion", "Extra point|PAT|Point after touchdown|Point after", "Safety", "Defensive touchdown|Defensive score"],
    t25: ["Field goal|Field goals"],
    t10: ["Touchdown|TD"]
  },
  {
    id: "s1-nfl-stadium", broad: true, text: "Name an NFL stadium",
    miracle: "Lumen Field|CenturyLink Field|Qwest Field", miracleNote: "The Seahawks' home is known for crowd noise that has set world records.",
    trap: "Rose Bowl", trapNote: "The Rose Bowl is a famous college stadium, not an NFL home.",
    t75: ["Lucas Oil Stadium", "Huntington Bank Field|FirstEnergy Stadium|Cleveland Browns Stadium", "Highmark Stadium|Bills Stadium|New Era Field|Ralph Wilson Stadium", "Paycor Stadium|Paul Brown Stadium", "Nissan Stadium", "NRG Stadium", "EverBank Stadium|TIAA Bank Field|Jacksonville Municipal Stadium", "Bank of America Stadium", "Raymond James Stadium", "State Farm Stadium|University of Phoenix Stadium", "Caesars Superdome|Superdome|Louisiana Superdome", "Mercedes-Benz Stadium", "Ford Field", "U.S. Bank Stadium|US Bank Stadium", "Acrisure Stadium|Heinz Field", "M&T Bank Stadium", "Empower Field at Mile High|Mile High|Mile High Stadium|Invesco Field", "Hard Rock Stadium|Joe Robbie Stadium|Sun Life Stadium", "Northwest Stadium|FedExField|FedEx Field", "Levi's Stadium|Levis Stadium", "Allegiant Stadium", "Gillette Stadium"],
    t50: ["Arrowhead Stadium|Arrowhead|GEHA Field at Arrowhead", "Lambeau Field|Lambeau", "SoFi Stadium|SoFi", "MetLife Stadium|MetLife|Giants Stadium", "Lincoln Financial Field|The Linc", "AT&T Stadium|Cowboys Stadium|Jerry World", "Soldier Field", "Candlestick Park|Candlestick", "Texas Stadium", "Three Rivers Stadium", "Oakland Coliseum|Oakland-Alameda County Coliseum", "Los Angeles Memorial Coliseum|LA Coliseum|Memorial Coliseum", "Pontiac Silverdome|Silverdome", "Astrodome|Houston Astrodome"],
    t25: [],
    t10: []
  },
  {
    id: "s1-nfl-coach", core: true, text: "Name a famous NFL head coach",
    miracle: "George Halas|Halas|Papa Bear", miracleNote: "Halas founded the Bears, coached them for 40 seasons and helped create the league.",
    trap: "Nick Saban|Saban", trapNote: "Saban was a legend in college and had a brief, unsuccessful NFL stint with the Dolphins.",
    t75: ["Paul Brown", "Chuck Noll|Noll", "Marv Levy", "Mike Holmgren|Holmgren", "Dick Vermeil|Vermeil", "George Allen", "Bud Grant", "Weeb Ewbank|Ewbank", "Hank Stram|Stram", "Doug Pederson|Pederson", "Dan Campbell", "Ben Johnson", "Kevin Stefanski|Stefanski", "Mike Vrabel|Vrabel", "Brian Daboll|Daboll", "Dave Canales|Canales", "Zac Taylor", "Sean McDermott|McDermott", "Mike McDaniel|McDaniel", "Mike Shanahan", "Jim Harbaugh"],
    t50: ["Don Shula|Shula", "Bill Walsh|Walsh", "Joe Gibbs|Gibbs", "Tom Landry|Landry", "Bill Cowher|Cowher", "Tony Dungy|Dungy", "Jimmy Johnson", "Mike Ditka|Ditka", "Jon Gruden|Gruden", "Pete Carroll|Carroll", "Tom Coughlin|Coughlin", "Bill Parcells|Parcells", "Sean Payton|Payton", "Mike McCarthy", "Nick Sirianni|Sirianni", "John Harbaugh|Harbaugh", "Matt LaFleur|LaFleur", "Kyle Shanahan|Shanahan"],
    t25: ["Andy Reid|Reid", "Mike Tomlin|Tomlin", "Sean McVay|McVay", "John Madden|Madden"],
    t10: ["Vince Lombardi|Lombardi", "Bill Belichick|Belichick"]
  },
  {
    id: "s1-nfl-defensive-legend", core: true, text: "Name a legendary NFL defensive player",
    miracle: "Deacon Jones|Deacon", miracleNote: "Jones coined the word sack and was part of the Los Angeles Rams Fearsome Foursome.",
    trap: "Tom Brady|Brady", trapNote: "Brady was a quarterback, not a defensive player.",
    t75: ["Bob Lilly", "Merlin Olsen|Olsen", "Jack Ham|Ham", "Ray Nitschke|Nitschke", "Willie Davis", "Night Train Lane|Dick Lane", "Steve Atwater", "Ty Law", "Patrick Willis", "Luke Kuechly|Kuechly", "Cortez Kennedy", "Randy White", "Howie Long", "Kevin Greene", "Derrick Thomas", "Jason Taylor", "Dwight Freeney|Freeney", "Julius Peppers|Peppers", "Fred Warner", "Sauce Gardner|Gardner", "Patrick Surtain II|Patrick Surtain|Surtain", "Derwin James", "Trey Hendrickson"],
    t50: ["Bruce Smith", "Charles Woodson", "Brian Urlacher|Urlacher", "Junior Seau|Seau", "Khalil Mack|Mack", "Nick Bosa|Bosa", "Joey Bosa", "Warren Sapp|Sapp", "Rod Woodson", "Darrelle Revis|Revis", "Champ Bailey", "Jack Lambert|Lambert", "Mike Singletary|Singletary", "Charles Haley", "Derrick Brooks", "Mean Joe Greene|Joe Greene|Mean Joe", "Dick Butkus|Butkus", "Ed Reed"],
    t25: ["Reggie White", "J.J. Watt|JJ Watt|Watt", "Deion Sanders|Prime Time|Neon Deion", "Ronnie Lott|Lott", "Troy Polamalu|Polamalu", "Michael Strahan|Strahan", "Von Miller", "Myles Garrett|Garrett", "T.J. Watt|TJ Watt", "Micah Parsons|Parsons"],
    t10: ["Lawrence Taylor|LT|L.T.", "Ray Lewis", "Aaron Donald|Donald"]
  },
  {
    id: "s1-nfl-moment", core: true, text: "Name a famous play or moment in NFL history",
    miracle: "Philly Special", miracleNote: "The trick play on fourth down in Super Bowl LII that helped the Eagles win.",
    trap: "Deflategate", trapNote: "Deflategate was a controversy about footballs, not a play.",
    t75: ["Ice Bowl", "Sea of Hands", "Music City Miracle", "Minneapolis Miracle", "Miracle at the Meadowlands", "The Drive", "Wide Right", "The Fumble", "Beast Quake", "Helmet Catch|The Helmet Catch", "The Catch", "Kick-Six|Kick Six", "Fog Bowl", "Tuck Rule|Tuck Rule Game", "Heidi Game", "Hail Mary|Hail Mary pass", "Butt fumble", "Monday Night Miracle", "Epic in Miami", "28-3|28 to 3|Falcons 28-3 comeback", "Malcolm Butler interception|Malcolm Butler", "Immaculate Reception|Immaculate"],
    t50: ["Brady comeback|Super Bowl LI comeback", "Wardrobe malfunction|Janet Jackson wardrobe malfunction", "Harbaugh Bowl", "Fourth and 26|4th and 26", "Santonio Holmes catch|Holmes toe-tap catch"],
    t25: [],
    t10: []
  },
  {
    id: "s1-no-super-bowl-win", core: true, text: "Name an NFL team that has never won a Super Bowl",
    miracle: "Jacksonville Jaguars|Jaguars|Jacksonville|Jags", miracleNote: "The Jaguars have reached AFC title games but never a Super Bowl.",
    trap: "Dallas Cowboys|Cowboys", trapNote: "Dallas has won five Super Bowls.",
    t75: ["Houston Texans|Texans|Houston", "Tennessee Titans|Titans|Tennessee|Houston Oilers", "Carolina Panthers|Panthers|Carolina", "Arizona Cardinals|Cardinals|Arizona", "Los Angeles Chargers|Chargers|San Diego Chargers"],
    t50: ["Cincinnati Bengals|Bengals|Cincinnati", "Atlanta Falcons|Falcons|Atlanta", "Detroit Lions|Lions|Detroit"],
    t25: ["Buffalo Bills|Bills|Buffalo", "Minnesota Vikings|Vikings|Minnesota"],
    t10: ["Cleveland Browns|Browns|Cleveland"]
  },
  {
    id: "s1-nfl-bird-team", broad: true, text: "Name an NFL team named after a bird",
    miracle: "Arizona Cardinals|Cardinals|Arizona Cardinal|Arizona", miracleNote: "The Cardinals are the franchise with the oldest continuous history, begun in Chicago in 1898.",
    trap: "Blue Jays", trapNote: "The Blue Jays are a baseball team in Toronto.",
    t75: [],
    t50: ["Seattle Seahawks|Seahawks|Seahawk"],
    t25: ["Baltimore Ravens|Ravens", "Atlanta Falcons|Falcons"],
    t10: ["Philadelphia Eagles|Eagles"]
  },
  {
    id: "s1-nfl-moved-team", core: true, text: "Name an NFL team that has moved to a different city",
    miracle: "Indianapolis Colts|Colts|Baltimore Colts", miracleNote: "The Colts left Baltimore in a 1984 overnight move to Indianapolis.",
    trap: "Brooklyn Dodgers|Dodgers", trapNote: "The Dodgers are a baseball team.",
    t75: ["Arizona Cardinals|Cardinals", "Tennessee Titans|Titans|Houston Oilers|Oilers", "Baltimore Ravens|Ravens", "Washington Commanders|Commanders"],
    t50: ["Los Angeles Chargers|Chargers|San Diego Chargers", "Las Vegas Raiders|Raiders|Oakland Raiders|Los Angeles Raiders"],
    t25: ["Los Angeles Rams|Rams|St. Louis Rams|St Louis Rams"],
    t10: []
  },
  {
    id: "s1-nfl-division", broad: true, text: "Name one of the NFL's eight divisions",
    miracle: "AFC South", miracleNote: "Home to the Colts, Jaguars, Texans and Titans.",
    trap: "Pacific Division|Atlantic Division", trapNote: "Those are NHL and NBA division names.",
    t75: ["NFC South", "AFC West", "NFC West"],
    t50: ["NFC North", "AFC North"],
    t25: ["AFC East"],
    t10: ["NFC East"]
  },
  {
    id: "s1-first-overall-qb", core: true, text: "Name a quarterback taken first overall in the NFL draft",
    miracle: "Steve Bartkowski|Bartkowski", miracleNote: "The Falcons took him first overall in 1975.",
    trap: "Tom Brady|Brady", trapNote: "Brady was drafted in the sixth round, 199th overall.",
    t75: ["Jeff George", "Tim Couch|Couch", "David Carr", "Alex Smith", "JaMarcus Russell|Russell", "Sam Bradford|Bradford", "Jameis Winston|Winston", "Jared Goff|Goff", "Baker Mayfield|Mayfield", "Bryce Young", "Cam Ward", "Vinny Testaverde|Testaverde", "Jim Plunkett|Plunkett", "Terry Bradshaw|Bradshaw", "Drew Bledsoe|Bledsoe", "Carson Palmer|Palmer", "Michael Vick|Vick", "Eli Manning|Eli"],
    t50: ["John Elway|Elway", "Troy Aikman|Aikman", "Peyton Manning|Peyton", "Andrew Luck|Luck", "Cam Newton|Newton", "Matthew Stafford|Stafford", "Kyler Murray|Murray", "Joe Burrow|Burrow", "Trevor Lawrence|Lawrence", "Caleb Williams|Williams"],
    t25: [],
    t10: []
  },
  {
    id: "s1-heisman-winner", broad: true, text: "Name a Heisman Trophy winner",
    miracle: "Jay Berwanger|Berwanger", miracleNote: "Berwanger won the first Heisman Trophy in 1935.",
    trap: "Peyton Manning|Manning", trapNote: "Manning was a college star but never won the Heisman.",
    t75: ["Doak Walker", "Roger Staubach|Staubach", "Archie Griffin|Griffin", "Tony Dorsett|Dorsett", "Billy Sims|Sims", "Herschel Walker", "Mike Rozier|Rozier", "Doug Flutie|Flutie", "Vinny Testaverde|Testaverde", "Charlie Ward", "Rashaan Salaam", "Danny Wuerffel|Wuerffel", "Ron Dayne", "Eric Crouch", "Jason White", "Troy Smith", "Sam Bradford|Bradford", "Mark Ingram", "Robert Griffin III|RG3|Robert Griffin", "Marcus Mariota|Mariota", "Jameis Winston|Winston", "Derrick Henry|Henry", "DeVonta Smith", "Jayden Daniels|Daniels", "Travis Hunter", "Fernando Mendoza|Mendoza", "Carson Palmer|Palmer", "Matt Leinart|Leinart", "Vince Young", "Desmond Howard", "Charles Woodson", "Ricky Williams", "Marcus Allen", "Earl Campbell"],
    t50: ["Joe Burrow|Burrow", "Lamar Jackson", "Caleb Williams", "Kyler Murray|Murray", "Bryce Young|Young", "Baker Mayfield|Mayfield", "Bo Jackson", "Barry Sanders"],
    t25: ["Tim Tebow|Tebow", "Cam Newton|Newton", "Reggie Bush|Bush", "Johnny Manziel|Manziel|Johnny Football"],
    t10: []
  },
  {
    id: "s1-super-bowl-halftime", core: true, broad: true, text: "Name a performer at a Super Bowl halftime show",
    miracle: "Up with People", miracleNote: "The group performed at several early Super Bowl halftime shows in the 1970s and 1980s.",
    trap: "Taylor Swift", trapNote: "Swift attended Super Bowls but has not headlined a halftime show.",
    t75: ["ZZ Top", "James Brown", "Boyz II Men", "Queen Latifah", "Martha Reeves", "Chubby Checker", "Blues Brothers", "Smokey Robinson", "Gloria Estefan", "Lenny Kravitz", "SZA", "Missy Elliott", "Nelly", "Kid Rock"],
    t50: ["Travis Scott", "Alicia Keys", "Mary J. Blige", "Black Eyed Peas", "Tom Petty|Tom Petty and the Heartbreakers", "Aerosmith", "The Who|Who", "Diana Ross", "Stevie Wonder", "NSYNC|*NSYNC", "Maroon 5", "Dr. Dre|Dr Dre", "Snoop Dogg", "Paul McCartney", "U2"],
    t25: ["Shakira", "Jennifer Lopez|J.Lo|JLo", "Coldplay", "The Weeknd|Weeknd", "Eminem", "Kendrick Lamar", "Justin Timberlake", "Madonna", "Britney Spears", "Bad Bunny", "The Rolling Stones|Rolling Stones", "Bruce Springsteen", "Prince", "Usher", "Bruno Mars"],
    t10: ["Michael Jackson", "Beyonce|Beyonce Knowles", "Rihanna", "Lady Gaga", "Katy Perry"]
  },
  {
    id: "s1-football-equipment", broad: true, text: "Name a piece of American football equipment",
    miracle: "Hip pads|Hip pad", miracleNote: "Padding worn at the hips that is required under the pants for most players.",
    trap: "Baseball bat", trapNote: "A baseball bat is not football equipment.",
    t75: ["Thigh pads|Thigh pad", "Knee pads|Knee pad", "Girdle", "Chin strap|Chinstrap", "Eye black", "Visor", "Kicking tee|Tee", "Down marker|Down markers|Chains|Yard chain", "Pylon|Pylons", "Goal post|Goalpost|Goalposts|Uprights", "Mouthguard|Mouth guard", "Cleats|Cleat|Football cleats", "Receiver gloves|Gloves", "Face mask|Facemask", "Neck roll", "Rib protector", "Flag|Penalty flag", "Jersey", "Play clock", "Sideline"],
    t50: ["Shoulder pads|Shoulder pad", "Football pants"],
    t25: ["Football|Pigskin"],
    t10: ["Helmet"]
  },
  {
    id: "s1-qb-number-12", text: "Name a quarterback who wore number 12",
    miracle: "Bob Griese|Griese", miracleNote: "The Dolphins quarterback of the perfect 1972 season wore number 12.",
    trap: "Dan Marino|Marino", trapNote: "Marino wore number 13.",
    t75: ["Jim Kelly|Kelly", "Andrew Luck|Luck", "Roger Staubach|Staubach", "Joe Namath|Namath"],
    t50: ["Terry Bradshaw|Bradshaw"],
    t25: ["Aaron Rodgers|Rodgers"],
    t10: ["Tom Brady|Brady"]
  }
);
