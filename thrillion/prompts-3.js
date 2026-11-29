/* Thrillion prompts, set 3: soccer / football. */
(window.CHRILLION_PROMPTS = window.CHRILLION_PROMPTS || []).push(
  {
    id: "s3-premier-league-club", core: true, broad: true, text: "Name a club that has played in the Premier League",
    miracle: "Swindon Town|Swindon", miracleNote: "Swindon spent the 1993-94 season in the Premier League and conceded 100 goals.",
    trap: "Celtic", trapNote: "Celtic play in Scotland, not in the Premier League.",
    t75: ["Wimbledon|Wimbledon FC", "Bradford City|Bradford", "Barnsley", "Oldham Athletic|Oldham", "Coventry City|Coventry", "Ipswich Town|Ipswich", "Norwich City|Norwich", "Sheffield United|Sheffield Utd", "Sheffield Wednesday", "Blackburn Rovers|Blackburn", "Portsmouth|Pompey", "Charlton Athletic|Charlton", "Derby County|Derby", "Hull City|Hull", "Stoke City|Stoke", "Wigan Athletic|Wigan", "Reading", "Swansea City|Swansea", "Cardiff City|Cardiff", "Watford", "Queens Park Rangers|QPR", "Blackpool", "Middlesbrough|Boro", "Huddersfield Town|Huddersfield", "Birmingham City|Birmingham", "Bolton Wanderers|Bolton", "West Bromwich Albion|West Brom|WBA", "Nottingham Forest|Forest", "Luton Town|Luton", "Burnley", "Sunderland", "Leeds United|Leeds"],
    t50: ["Southampton|Saints", "Leicester City|Leicester", "Wolverhampton Wanderers|Wolves", "Brighton & Hove Albion|Brighton", "AFC Bournemouth|Bournemouth", "Brentford", "Fulham", "Crystal Palace|Palace", "Aston Villa|Villa", "Everton", "West Ham United|West Ham", "Newcastle United|Newcastle"],
    t25: ["Tottenham Hotspur|Tottenham|Spurs", "Arsenal", "Chelsea", "Liverpool"],
    t10: ["Manchester United|Man United|Man Utd", "Manchester City|Man City"]
  },
  {
    id: "s3-premier-league-champion", core: true, broad: true, text: "Name a club that has won the Premier League",
    miracle: "Blackburn Rovers|Blackburn", miracleNote: "Blackburn won the 1994-95 title, funded by Jack Walker.",
    trap: "Tottenham Hotspur|Tottenham|Spurs", trapNote: "Spurs have never won the Premier League.",
    t75: [],
    t50: ["Leicester City|Leicester|Foxes"],
    t25: ["Liverpool", "Arsenal", "Chelsea"],
    t10: ["Manchester United|Man United|Man Utd", "Manchester City|Man City"]
  },
  {
    id: "s3-ballon-dor-winner", core: true, broad: true, text: "Name a men's Ballon d'Or winner",
    miracle: "Oleg Blokhin|Blokhin", miracleNote: "The Dynamo Kyiv forward won the 1975 Ballon d'Or.",
    trap: "Pele|Pelé", trapNote: "Pelé was never awarded the annual Ballon d'Or; he only received an honorary one.",
    t75: ["Stanley Matthews|Matthews", "Raymond Kopa|Kopa", "Luis Suarez Miramontes|Luis Suárez Miramontes", "Omar Sivori|Sivori", "Josef Masopust|Masopust", "Denis Law|Law", "Florian Albert|Albert", "Gianni Rivera|Rivera", "Karl-Heinz Rummenigge|Rummenigge", "Allan Simonsen|Simonsen", "Igor Belanov|Belanov", "Jean-Pierre Papin|Papin", "Matthias Sammer|Sammer"],
    t50: ["Alfredo Di Stefano|Di Stefano|Alfredo di Stéfano", "Lev Yashin|Yashin", "Eusebio|Eusébio", "Bobby Charlton|Charlton", "Gerd Muller|Muller|Gerd Müller", "Kevin Keegan|Keegan", "Paolo Rossi|Rossi", "Michel Platini|Platini", "Ruud Gullit|Gullit", "Lothar Matthaus|Matthäus|Matthaus", "Roberto Baggio|Baggio", "Hristo Stoichkov|Stoichkov", "George Weah|Weah", "Pavel Nedved|Nedved", "Andriy Shevchenko|Shevchenko|Sheva", "Fabio Cannavaro|Cannavaro", "Michael Owen|Owen", "Rivaldo", "Luis Figo|Figo", "Franz Beckenbauer|Beckenbauer", "Marco van Basten|Van Basten", "George Best|Best", "Rodri|Rodrigo Hernandez", "Ousmane Dembele|Dembele|Dembélé"],
    t25: ["Kaka|Kaká", "Ronaldinho", "Johan Cruyff|Cruyff|Cruijff", "Karim Benzema|Benzema", "Luka Modric|Modric", "Zinedine Zidane|Zidane", "Lionel Messi|Messi", "Cristiano Ronaldo|Ronaldo|CR7", "Ronaldo Nazario|R9|Brazilian Ronaldo|Ronaldo Luis Nazario"],
    t10: []
  },
  {
    id: "s3-premier-league-golden-boot", core: true, text: "Name a Premier League Golden Boot winner",
    miracle: "Kevin Phillips|Phillips", miracleNote: "Phillips won the Golden Boot in 1999-2000 with 30 goals for Sunderland.",
    trap: "Wayne Rooney|Rooney", trapNote: "Rooney scored many Premier League goals but never won the Golden Boot.",
    t75: ["Teddy Sheringham|Sheringham", "Chris Sutton|Sutton", "Dion Dublin|Dublin", "Jimmy Floyd Hasselbaink|Hasselbaink", "Dwight Yorke|Yorke", "Nicolas Anelka|Anelka", "Dimitar Berbatov|Berbatov", "Pierre-Emerick Aubameyang|Aubameyang", "Sadio Mane|Mane"],
    t50: ["Andy Cole|Cole", "Michael Owen|Owen", "Ruud van Nistelrooy|Van Nistelrooy|Nistelrooy", "Carlos Tevez|Tevez", "Didier Drogba|Drogba", "Robin van Persie|Van Persie", "Luis Suarez|Suarez", "Jamie Vardy|Vardy"],
    t25: ["Cristiano Ronaldo|Ronaldo", "Sergio Aguero|Aguero|Kun Aguero", "Son Heung-min|Son|Heung-min Son", "Alan Shearer|Shearer", "Thierry Henry|Henry"],
    t10: ["Mohamed Salah|Salah", "Harry Kane|Kane", "Erling Haaland|Haaland"]
  },
  {
    id: "s3-premier-league-manager", core: true, text: "Name a Premier League manager (past or present)",
    miracle: "Dave Bassett|Bassett", miracleNote: "Bassett managed Sheffield United in the first Premier League season, 1992-93.",
    trap: "Zinedine Zidane|Zidane", trapNote: "Zidane has managed Real Madrid but never a Premier League club.",
    t75: ["Nuno Espirito Santo|Nuno", "Gary O'Neil", "Roberto De Zerbi|De Zerbi", "Fabian Hurzeler|Hurzeler", "Gus Poyet|Poyet", "Ron Atkinson|Big Ron", "Howard Wilkinson|Wilkinson", "Joe Kinnear"],
    t50: ["Tony Pulis|Pulis", "Steve Bruce|Bruce", "Sean Dyche|Dyche", "Eddie Howe|Howe", "Graham Potter|Potter", "Brendan Rodgers|Rodgers", "Marco Silva|Silva", "Thomas Frank|Frank", "Oliver Glasner|Glasner", "Andoni Iraola|Iraola", "Ruben Amorim|Amorim", "Enzo Maresca|Maresca", "Marcelo Bielsa|Bielsa", "Roberto Mancini|Mancini", "Gianfranco Zola|Zola", "Gerard Houllier|Houllier", "Kenny Dalglish|Dalglish", "Martin O'Neill|O'Neill", "Sven-Goran Eriksson|Eriksson", "Kevin Keegan|Keegan"],
    t25: ["Sam Allardyce|Allardyce|Big Sam", "Roy Hodgson|Hodgson", "Harry Redknapp|Redknapp", "David Moyes|Moyes", "Ange Postecoglou|Postecoglou|Ange", "Unai Emery|Emery", "Carlo Ancelotti|Ancelotti", "Claudio Ranieri|Ranieri", "Mauricio Pochettino|Pochettino", "Rafael Benitez|Benitez|Rafa Benitez", "Ole Gunnar Solskjaer|Solskjaer|Ole", "Antonio Conte|Conte", "Thomas Tuchel|Tuchel", "Mikel Arteta|Arteta", "Arne Slot|Slot", "Louis van Gaal|Van Gaal"],
    t10: ["Jose Mourinho|Mourinho|Special One", "Jurgen Klopp|Klopp", "Pep Guardiola|Guardiola|Pep", "Arsene Wenger|Wenger", "Alex Ferguson|Ferguson|Fergie|Sir Alex Ferguson"]
  },
  {
    id: "s3-world-cup-winner", core: true, broad: true, text: "Name a country that has won the men's World Cup",
    miracle: "Uruguay", miracleNote: "Uruguay won the first World Cup in 1930 and again in 1950.",
    trap: "Netherlands|Holland", trapNote: "The Netherlands lost three finals and have never won.",
    t75: [],
    t50: ["England"],
    t25: ["Spain", "France", "Italy", "Argentina", "Germany|West Germany"],
    t10: ["Brazil"]
  },
  {
    id: "s3-world-cup-host", core: true, text: "Name a country that has hosted the men's World Cup",
    miracle: "Chile", miracleNote: "Chile hosted the 1962 World Cup, won by Brazil.",
    trap: "Portugal", trapNote: "Portugal has never hosted the men's World Cup.",
    t75: ["Switzerland", "Sweden", "Uruguay", "Qatar", "South Africa", "Canada", "Japan", "South Korea|Korea"],
    t50: ["Russia", "Argentina", "Spain", "Mexico", "Italy", "West Germany|Germany", "England"],
    t25: ["France", "United States|USA|US|America"],
    t10: ["Brazil"]
  },
  {
    id: "s3-world-cup-final-scorer", core: true, text: "Name a player who has scored in a men's World Cup final",
    miracle: "Nils Liedholm|Liedholm", miracleNote: "Liedholm scored Sweden's opening goal against Brazil in the 1958 final.",
    trap: "Cristiano Ronaldo|Ronaldo", trapNote: "Ronaldo has scored at World Cups but never in a final.",
    t75: ["Max Morlock|Morlock", "Helmut Rahn|Rahn", "Zoltan Czibor|Czibor", "Paul Breitner|Breitner", "Wolfgang Weber|Weber", "Helmut Haller|Haller", "Martin Peters|Peters", "Daniel Bertoni|Bertoni", "Dick Nanninga|Nanninga", "Marco Tardelli|Tardelli", "Alessandro Altobelli|Altobelli", "Jorge Burruchaga|Burruchaga", "Jose Luis Brown|Brown", "Jorge Valdano|Valdano", "Emmanuel Petit|Petit", "Agne Simonsson|Simonsson", "Amarildo", "Zito", "Josef Masopust|Masopust", "Gerson", "Jairzinho", "Carlos Alberto", "Roberto Boninsegna|Boninsegna", "Johan Neeskens|Neeskens", "Rudi Voller|Voller|Völler", "Karl-Heinz Rummenigge|Rummenigge", "Marco Materazzi|Materazzi", "Mario Mandzukic|Mandzukic", "Ivan Perisic|Perisic"],
    t50: ["Ferenc Puskas|Puskas", "Vava|Vavá", "Mario Zagallo|Zagallo", "Gerd Muller|Muller", "Mario Kempes|Kempes", "Paolo Rossi|Rossi", "Andreas Brehme|Brehme", "Paul Pogba|Pogba", "Antoine Griezmann|Griezmann", "Ronaldo Nazario|R9|Brazilian Ronaldo"],
    t25: ["Mario Gotze|Gotze|Götze", "Andres Iniesta|Iniesta", "Angel Di Maria|Di Maria|Di María", "Zinedine Zidane|Zidane", "Geoff Hurst|Hurst", "Pele|Pelé"],
    t10: ["Kylian Mbappe|Mbappe", "Lionel Messi|Messi"]
  },
  {
    id: "s3-soccer-position", core: true, broad: true, text: "Name a position in soccer",
    miracle: "Regista", miracleNote: "An Italian term for a deep-lying playmaker who directs the team's passing.",
    trap: "Quarterback", trapNote: "Quarterback is an American football position.",
    t75: ["Libero|Sweeper", "Trequartista", "Mezzala", "Box-to-box midfielder|Box to box midfielder|Box-to-box", "Inverted winger", "Poacher", "Target man", "Second striker|Shadow striker", "Stopper", "Anchor man|Anchorman|Anchor", "Playmaker|Number 10|Number ten", "Defensive midfielder|Holding midfielder|Number 6", "Attacking midfielder", "False nine|False 9", "Wing-back|Wing back|Wingback", "Right back|Left back|Full-back|Fullback|Full back", "Central midfielder|Center midfielder", "Centre forward|Center forward", "Centre half|Center half"],
    t50: ["Centre back|Center back|Central defender|Centre-back|Center-back", "Winger|Wing", "Forward"],
    t25: ["Striker", "Midfielder|Midfield"],
    t10: ["Goalkeeper|Goalie|Keeper", "Defender"]
  },
  {
    id: "s3-soccer-skill", core: true, broad: true, text: "Name a soccer skill move or trick",
    miracle: "Trivela|Outside-of-the-foot pass|Outside of the foot", miracleNote: "A pass or shot struck with the outside of the foot so the ball curves.",
    trap: "Slam dunk", trapNote: "A slam dunk is a basketball move.",
    t75: ["Ronaldo chop|Chop", "Maradona turn|Maradona spin|360 spin", "La Croqueta|Croqueta", "Cutback|Cut back"],
    t50: ["Elastico|Flip flap", "Rainbow flick|Rainbow", "Marseille turn|Roulette|Zidane roulette", "Sombrero flick|Sombrero", "Drag back|Drag-back", "Scissors|Scissor move|Step-over scissors", "Panenka|Panenka penalty", "Scorpion kick|Scorpion", "Knuckleball|Knuckleball free kick", "Dummy|Selling a dummy", "Through ball|Through-ball", "One-two|One two|Wall pass", "Slide tackle|Sliding tackle", "Tackle", "Cruyff turn|Cruyff"],
    t25: ["Rabona", "Back-heel|Backheel|Back heel", "Chip|Lob|Chip shot", "Stepover|Step-over|Step over", "Volley", "Header|Heading", "Dribble|Dribbling", "Free kick", "Penalty kick"],
    t10: ["Bicycle kick|Overhead kick|Bicycle", "Nutmeg|Megs"]
  },
  {
    id: "s3-champions-league-winner", core: true, text: "Name a club that has won the European Cup or Champions League",
    miracle: "Steaua Bucharest|Steaua|FCSB", miracleNote: "Steaua won the 1986 European Cup on penalties against Barcelona.",
    trap: "Tottenham Hotspur|Tottenham|Spurs", trapNote: "Spurs reached the 2019 final but lost and have never won it.",
    t75: ["Red Star Belgrade|Red Star|Crvena Zvezda", "Hamburg|Hamburger SV|HSV", "PSV Eindhoven|PSV", "Feyenoord", "Aston Villa|Villa", "Nottingham Forest|Forest", "Celtic", "Marseille|Olympique de Marseille|OM", "Borussia Dortmund|Dortmund|BVB", "Benfica", "Porto|FC Porto", "Paris Saint-Germain|PSG|Paris Saint Germain"],
    t50: ["Ajax|AFC Ajax", "Chelsea", "Inter Milan|Inter|Internazionale", "Juventus|Juve", "Manchester City|Man City"],
    t25: ["Manchester United|Man United|Man Utd", "AC Milan|Milan", "Liverpool", "Bayern Munich|Bayern|Bayern Munchen"],
    t10: ["Real Madrid", "Barcelona|Barca"]
  },
  {
    id: "s3-soccer-stadium", core: true, broad: true, text: "Name a famous soccer stadium",
    miracle: "Estadio Centenario|Centenario", miracleNote: "Montevideo's Centenario hosted the first World Cup final in 1930.",
    trap: "Madison Square Garden", trapNote: "Madison Square Garden is an indoor arena used for basketball and hockey.",
    t75: ["Stade Velodrome|Velodrome|Vélodrome", "Philips Stadion", "De Kuip", "Estadio do Dragao|Dragao", "Vicente Calderon|Calderon", "San Mames", "Stade Louis II", "Juventus Stadium|Allianz Stadium|Allianz Stadium Turin", "Stadio Artemio Franchi|Artemio Franchi", "Stadio Giuseppe Meazza|Giuseppe Meazza", "Elland Road", "Selhurst Park", "Craven Cottage", "Molineux", "Bramall Lane", "Hillsborough", "Estadio Nacional", "MetLife Stadium"],
    t50: ["Stadio Olimpico|Olimpico", "Johan Cruyff Arena|Amsterdam Arena", "Estadio da Luz|Estadio da Luz|Luz", "Estadio Mestalla|Mestalla", "Wanda Metropolitano|Metropolitano|Civitas Metropolitano", "Stade de France", "Stadio Maradona|San Paolo|Stadio San Paolo", "Goodison Park", "Villa Park", "Ibrox|Ibrox Stadium", "Celtic Park|Parkhead", "Hampden Park|Hampden", "Estadio Azteca|Azteca", "Estadio Monumental|El Monumental|Monumental", "La Bombonera|Bombonera|Estadio Alberto J. Armando", "Rose Bowl", "Lusail Stadium|Lusail", "Luzhniki|Luzhniki Stadium", "Soccer City|FNB Stadium", "Olympiastadion", "Tottenham Hotspur Stadium|Spurs Stadium", "White Hart Lane", "London Stadium|Olympic Stadium London", "St James' Park|St James Park", "Parc des Princes"],
    t25: ["Stamford Bridge", "Maracana|Maracanã", "Westfalenstadion|Signal Iduna Park|Dortmund Stadium", "Emirates Stadium|Emirates", "Etihad Stadium|Etihad", "Allianz Arena", "San Siro"],
    t10: ["Wembley|Wembley Stadium", "Anfield", "Old Trafford", "Santiago Bernabeu|Bernabeu", "Camp Nou|Spotify Camp Nou"]
  },
  {
    id: "s3-mls-team", core: true, broad: true, text: "Name an MLS team",
    miracle: "St. Louis City SC|St. Louis City|St Louis City", miracleNote: "St. Louis joined MLS in 2023 as one of its newest clubs.",
    trap: "New York Cosmos|Cosmos", trapNote: "The Cosmos were a famous club of the old NASL, not MLS.",
    t75: ["Sporting Kansas City|Sporting KC|Kansas City Wizards", "Real Salt Lake|RSL", "Colorado Rapids|Rapids", "Houston Dynamo|Dynamo", "FC Dallas|Dallas", "Austin FC|Austin", "Minnesota United|Minnesota", "Nashville SC|Nashville", "FC Cincinnati|Cincinnati", "Charlotte FC|Charlotte", "San Diego FC", "San Jose Earthquakes|Earthquakes|Quakes", "Chicago Fire|Fire", "New England Revolution|Revolution|Revs", "CF Montreal|Montreal Impact|Montreal", "Vancouver Whitecaps|Whitecaps", "Columbus Crew|Crew", "D.C. United|DC United"],
    t50: ["Philadelphia Union|Union", "Orlando City|Orlando City SC", "Toronto FC|TFC", "New York Red Bulls|Red Bulls|NY Red Bulls|MetroStars", "New York City FC|NYCFC", "Atlanta United|Atlanta United FC", "Portland Timbers|Timbers"],
    t25: ["Seattle Sounders|Sounders", "Los Angeles FC|LAFC"],
    t10: ["Inter Miami|Inter Miami CF", "LA Galaxy|Galaxy|Los Angeles Galaxy"]
  },
  {
    id: "s3-mls-famous-player", core: true, broad: true, text: "Name a famous player who has played in MLS",
    miracle: "Cuauhtemoc Blanco|Blanco", miracleNote: "The Mexican star played for the Chicago Fire and was known for the Blanco bounce ball trick.",
    trap: "Cristiano Ronaldo|Ronaldo", trapNote: "Ronaldo has never played in MLS.",
    t75: ["Roberto Donadoni|Donadoni", "Jorge Campos|Campos", "Marco Etcheverry|Etcheverry", "Preki", "Kasey Keller|Keller", "Brian McBride|McBride", "Michael Bradley|Bradley", "Jozy Altidore|Altidore", "Giovanni Savarese|Savarese", "Rafael Marquez|Marquez", "Josef Martinez", "Riqui Puig", "Christian Benteke|Benteke", "Emil Forsberg|Forsberg", "Hirving Lozano|Lozano", "Kei Kamara", "Mauro Diaz", "Federico Higuain", "Gonzalo Higuain|Higuain"],
    t50: ["Carlos Valderrama|Valderrama", "Lothar Matthaus|Matthaus|Matthäus", "Hristo Stoichkov|Stoichkov", "Clint Dempsey|Dempsey", "Tim Howard|Howard", "Robbie Keane|Keane", "Didier Drogba|Drogba", "Bastian Schweinsteiger|Schweinsteiger", "Andrea Pirlo|Pirlo", "David Villa|Villa", "Kaka|Kaká", "Sebastian Giovinco|Giovinco", "Carlos Vela|Vela", "Jordi Alba|Alba", "Sergio Busquets|Busquets", "Thomas Muller|Muller|Müller", "Hugo Lloris|Lloris", "Giorgio Chiellini|Chiellini", "Lorenzo Insigne|Insigne"],
    t25: ["Landon Donovan|Donovan", "Thierry Henry|Henry", "Frank Lampard|Lampard", "Luis Suarez|Suarez", "Steven Gerrard|Gerrard", "Zlatan Ibrahimovic|Zlatan|Ibrahimovic", "Wayne Rooney|Rooney", "Son Heung-min|Son"],
    t10: ["David Beckham|Beckham", "Lionel Messi|Messi"]
  },
  {
    id: "s3-us-soccer-player", core: true, broad: true, text: "Name a US soccer player (men's or women's national team)",
    miracle: "Briana Scurry|Scurry", miracleNote: "Scurry was the goalkeeper who saved a penalty in the 1999 Women's World Cup final.",
    trap: "Lionel Messi|Messi", trapNote: "Messi plays in MLS but represents Argentina.",
    t75: ["Eric Wynalda|Wynalda", "Tab Ramos|Ramos", "Earnie Stewart", "Cobi Jones", "Alexi Lalas|Lalas", "Marcelo Balboa", "DaMarcus Beasley|Beasley", "Eddie Pope", "Carlos Bocanegra|Bocanegra", "Oguchi Onyewu|Gooch", "Jermaine Jones", "Fabian Johnson", "Geoff Cameron", "Matt Turner", "Zack Steffen", "Yunus Musah|Musah", "Antonee Robinson|Jedi Robinson", "Chris Richards", "Ricardo Pepi|Pepi", "Folarin Balogun|Balogun", "Tim Ream|Ream", "Johnny Cardoso", "Haji Wright", "Joy Fawcett", "Christie Pearce Rampone|Rampone", "Heather O'Reilly", "Lauren Holiday|Lauren Cheney", "Tobin Heath|Heath", "Becky Sauerbrunn|Sauerbrunn", "Julie Ertz|Julie Johnston|Ertz", "Crystal Dunn|Dunn", "Mallory Swanson|Mallory Pugh|Pugh", "Naomi Girma|Girma", "Emily Fox", "Alyssa Naeher|Naeher"],
    t50: ["Claudio Reyna|Reyna", "Brian McBride|McBride", "Kasey Keller|Keller", "Brad Friedel|Friedel", "Sergino Dest|Dest", "Brenden Aaronson|Aaronson", "Kristine Lilly|Lilly", "Julie Foudy|Foudy", "Michelle Akers|Akers", "Hope Solo|Solo", "Rose Lavelle|Lavelle", "Lindsey Horan|Horan", "Sophia Smith", "Trinity Rodman", "Brandi Chastain|Chastain", "Michael Bradley|Bradley", "Jozy Altidore|Altidore", "Weston McKennie|McKennie", "Tyler Adams|Adams", "Giovanni Reyna|Gio Reyna", "Timothy Weah|Tim Weah|Weah"],
    t25: ["Alex Morgan|Morgan", "Megan Rapinoe|Rapinoe", "Abby Wambach|Wambach", "Carli Lloyd|Lloyd", "Mia Hamm|Hamm", "Tim Howard|Howard", "Clint Dempsey|Dempsey", "Landon Donovan|Donovan"],
    t10: ["Christian Pulisic|Pulisic"]
  },
  {
    id: "s3-women-soccer-star", broad: true, text: "Name a famous women's soccer player",
    miracle: "Homare Sawa|Sawa", miracleNote: "Sawa captained Japan to the 2011 Women's World Cup and won the Ballon d'Or.",
    trap: "Lionel Messi|Messi", trapNote: "Messi is a men's player.",
    t75: ["Nadine Kessler|Kessler", "Nadine Angerer|Angerer", "Kelly Smith", "Steph Houghton|Houghton", "Casey Stoney|Stoney", "Kim Little|Little", "Georgia Stanway|Stanway", "Caroline Graham Hansen|Graham Hansen", "Formiga", "Ellie Carpenter", "Mary Fowler", "Lena Oberdorf|Oberdorf", "Eugenie Le Sommer|Le Sommer", "Amandine Henry", "Olga Carmona|Carmona", "Patri Guijarro|Guijarro", "Mapi Leon", "Linda Caicedo|Caicedo", "Debinha", "Hinata Miyazawa|Miyazawa", "Saki Kumagai|Kumagai", "Lieke Martens|Martens", "Lucia Garcia"],
    t50: ["Birgit Prinz|Prinz", "Millie Bright|Bright", "Beth Mead|Mead", "Chloe Kelly", "Lauren Hemp|Hemp", "Lauren James", "Ella Toone|Toone", "Leah Williamson|Williamson", "Alexandra Popp|Popp", "Wendie Renard|Renard", "Jenni Hermoso|Hermoso", "Salma Paralluelo|Paralluelo", "Vivianne Miedema|Miedema", "Hope Solo|Solo", "Michelle Akers", "Kristine Lilly", "Trinity Rodman"],
    t25: ["Lucy Bronze|Bronze", "Mary Earps|Earps", "Alessia Russo|Russo", "Ada Hegerberg|Hegerberg", "Christine Sinclair|Sinclair", "Sam Kerr|Kerr", "Aitana Bonmati|Bonmati|Bonmatí", "Alexia Putellas|Putellas", "Abby Wambach|Wambach", "Carli Lloyd|Lloyd", "Brandi Chastain|Chastain"],
    t10: ["Marta", "Mia Hamm|Hamm", "Megan Rapinoe|Rapinoe", "Alex Morgan|Morgan"]
  },
  {
    id: "s3-number-10", broad: true, text: "Name a soccer player famous for wearing the number 10 shirt",
    miracle: "Lamine Yamal|Yamal", miracleNote: "Yamal took over Barcelona's number 10 shirt after Lionel Messi.",
    trap: "Peter Schmeichel|Schmeichel", trapNote: "Schmeichel was a goalkeeper who wore number 1.",
    t75: [],
    t50: ["Zico", "Eusebio|Eusébio", "Rivaldo", "Juan Roman Riquelme|Riquelme", "Dennis Bergkamp|Bergkamp", "Ruud Gullit|Gullit", "Michael Laudrup|Laudrup", "Kaka|Kaká", "Mesut Ozil|Ozil|Özil", "Wesley Sneijder|Sneijder", "Paulo Dybala|Dybala"],
    t25: ["Michel Platini|Platini", "Roberto Baggio|Baggio", "Francesco Totti|Totti", "Luka Modric|Modric", "Jude Bellingham|Bellingham", "Kylian Mbappe|Mbappe", "Neymar|Neymar Jr.|Neymar Jr", "Ronaldinho", "Zinedine Zidane|Zidane", "Wayne Rooney|Rooney"],
    t10: ["Diego Maradona|Maradona", "Lionel Messi|Messi", "Pele|Pelé"]
  },
  {
    id: "s3-club-nickname", core: true, broad: true, text: "Name a Premier League club's nickname",
    miracle: "Hatters", miracleNote: "Luton Town are known as the Hatters because of the town's hat-making history.",
    trap: "Les Bleus", trapNote: "Les Bleus is the nickname of the France national team.",
    t75: ["Tykes", "Terriers", "Trotters", "Rams", "Latics", "Royals", "Swans", "Bluebirds", "Tigers"],
    t50: ["Owls", "Cottagers", "Potters", "Hornets", "Bees", "Eagles|Glaziers", "Clarets", "Cherries", "Black Cats|Mackems", "Baggies|Throstles", "Canaries", "Blades", "Peacocks", "Whites"],
    t25: ["Foxes", "Seagulls", "Villans", "Toon|Magpies", "Hammers|Irons", "Citizens|Cityzens|Sky Blues", "Toffees", "Saints", "Wolves", "Spurs|Lilywhites", "Blues"],
    t10: ["Gunners|Gooners", "Reds", "Red Devils"]
  },
  {
    id: "s3-national-team-nickname", broad: true, text: "Name a national soccer team's nickname",
    miracle: "Taegeuk Warriors|Taeguk Warriors|Tigers of Asia", miracleNote: "South Korea's men's team, named for the taegeuk symbol on their flag.",
    trap: "All Blacks", trapNote: "The All Blacks are New Zealand's rugby team.",
    t75: ["Teranga Lions", "Elephants", "Reggae Boyz"],
    t50: ["Atlas Lions", "Black Stars", "Pharaohs", "Bafana Bafana", "Samurai Blue", "Los Cafeteros|Cafeteros", "La Celeste|Celeste", "La Furia Roja|Furia Roja", "Vatreni|Blazers|Fiery Ones", "Dragons|Red Dragons", "Stars and Stripes", "Indomitable Lions"],
    t25: ["Super Eagles", "Socceroos", "El Tri", "Les Diables Rouges|Red Devils", "Oranje|Clockwork Orange", "Die Mannschaft|Mannschaft", "Selecao|Seleção|Canarinho", "Albiceleste|La Albiceleste"],
    t10: ["La Roja|Roja", "Three Lions", "Squadra Azzurra|Azzurri|Gli Azzurri", "Les Bleus"]
  },
  {
    id: "s3-soccer-trophy", broad: true, text: "Name a soccer trophy or award",
    miracle: "Yashin Trophy|Lev Yashin Trophy", miracleNote: "Awarded to the best goalkeeper of the year alongside the Ballon d'Or.",
    trap: "Heisman Trophy|Heisman", trapNote: "The Heisman is an American college football award.",
    t75: ["Kopa Trophy|Kopa", "Gerd Muller Trophy|Muller Trophy", "Socrates Award", "Golden Foot", "Supercoppa|Italian Super Cup", "Asian Cup|AFC Asian Cup", "Henri Delaunay Trophy|Euros Trophy"],
    t50: ["Puskas Award|Puskas", "FIFA Best|The Best FIFA", "Supporters' Shield|Supporters Shield", "MLS Cup", "Community Shield|Charity Shield", "UEFA Super Cup|Super Cup", "Club World Cup|FIFA Club World Cup", "Copa Libertadores|Libertadores", "Copa del Rey", "Coppa Italia", "DFB-Pokal|German Cup", "Gold Cup|CONCACAF Gold Cup", "Africa Cup of Nations|AFCON", "Jules Rimet Trophy|Jules Rimet", "Conference League|Europa Conference League", "Golden Glove|Golden Gloves", "Golden Ball", "PFA Player of the Year|PFA Players' Player of the Year"],
    t25: ["Europa League|UEFA Cup", "Premier League trophy|Premier League", "League Cup|Carabao Cup|EFL Cup|Milk Cup", "Golden Boot|Golden Shoe", "European Championship|Euros|Euro|Euro Cup", "Copa America"],
    t10: ["FA Cup", "Champions League|UEFA Champions League|European Cup", "World Cup|FIFA World Cup", "Ballon d'Or"]
  },
  {
    id: "s3-soccer-moment", core: true, text: "Name a famous moment or match in soccer history",
    miracle: "Maracanazo|Maracana 1950|Uruguay beat Brazil 1950", miracleNote: "Uruguay's shock 2-1 win over Brazil in the decisive 1950 World Cup match in Rio.",
    trap: "Deflategate", trapNote: "Deflategate was an American football controversy.",
    t75: ["Battle of Santiago", "Disaster at Hampden", "Brazil 1970 team goal|Carlos Alberto goal", "Battle of the Buffet"],
    t50: ["Panenka penalty|Panenka", "Miracle of Bern|Wunder von Bern", "Wembley 1966 ghost goal|Geoff Hurst second goal|Ghost goal", "Pele 1958 World Cup|Pele at 17", "Suarez handball Ghana|Suarez handball", "Iniesta goal 2010", "Roberto Baggio missed penalty|Baggio penalty miss", "Beckham Greece free kick|Beckham free kick against Greece", "Zinedine Zidane volley|Zidane volley Hampden", "Iceland thunderclap|Viking clap|Viking thunder clap", "Iceland beat England Euro 2016", "Greece win Euro 2004", "Denmark win Euro 1992|Denmark Euro 1992", "Barcelona 6-1 PSG|Remontada", "Liverpool 4-0 Barcelona|Anfield comeback", "Morocco 2022 semifinal run|Morocco 2022", "Italy Grosso 2006|Grosso goal 2006", "Totti Panenka", "Cruyff turn 1974|Cruyff turn", "Messi Copa America 2021|Argentina win Copa 2021", "Spain win Euro 2024", "Pep treble 2023|Manchester City treble"],
    t25: ["Goal of the Century|Maradona solo goal", "Hand of Henry|Henry handball", "Suarez bite", "Brazil 7-1 Germany|7-1|Mineirazo", "Leicester title 2016|Leicester City win Premier League", "Aguerooooo|Aguero goal vs QPR|Aguero 93:20", "Miracle of Istanbul|Istanbul 2005", "Manchester United 1999 Treble|Treble 1999|Camp Nou 1999", "Messi World Cup 2022|2022 World Cup final|Argentina win 2022 World Cup"],
    t10: ["Hand of God|Mano de Dios", "Zidane headbutt|Zidane's headbutt"]
  },
  {
    id: "s3-goalkeeper", core: true, broad: true, text: "Name a famous soccer goalkeeper",
    miracle: "Lev Yashin|Yashin", miracleNote: "The Black Spider is the only goalkeeper to win the Ballon d'Or.",
    trap: "Zlatan Ibrahimovic|Zlatan", trapNote: "Zlatan was a striker.",
    t75: ["Ray Clemence|Clemence", "Walter Zenga|Zenga", "Angelo Peruzzi|Peruzzi", "Sepp Maier|Maier", "Gianluca Pagliuca|Pagliuca", "Kasey Keller|Keller", "Jorge Campos|Campos"],
    t50: ["Peter Shilton|Shilton", "Pat Jennings|Jennings", "Bruce Grobbelaar|Grobbelaar", "Dino Zoff|Zoff", "Gianluigi Donnarumma|Donnarumma", "Jens Lehmann|Lehmann", "Marc-Andre ter Stegen|Ter Stegen", "Hugo Lloris|Lloris", "Fabien Barthez|Barthez", "Brad Friedel|Friedel", "Tim Howard|Howard", "Rene Higuita|Higuita", "Jan Oblak|Oblak", "Mike Maignan|Maignan", "Yassine Bounou|Bono", "Aaron Ramsdale|Ramsdale", "David Raya|Raya", "Nick Pope|Pope", "Kepa Arrizabalaga|Kepa", "Kasper Schmeichel", "Joe Hart", "Mary Earps"],
    t25: ["Gordon Banks|Banks", "Oliver Kahn|Kahn", "Edwin van der Sar|Van der Sar", "Emiliano Martinez|Dibu Martinez|Dibu", "Alisson Becker|Alisson", "Ederson", "Jordan Pickford|Pickford", "David de Gea|De Gea", "Petr Cech|Cech", "David Seaman|Seaman", "Peter Schmeichel|Schmeichel"],
    t10: ["Thibaut Courtois|Courtois", "Iker Casillas|Casillas", "Gianluigi Buffon|Buffon", "Manuel Neuer|Neuer"]
  },
  {
    id: "s3-defender", core: true, text: "Name a famous soccer defender",
    miracle: "Franco Baresi|Baresi", miracleNote: "AC Milan's captain and sweeper, a legend of Italian defending.",
    trap: "Erling Haaland|Haaland", trapNote: "Haaland is a striker.",
    t75: [],
    t50: ["Gaetano Scirea|Scirea", "Claudio Gentile|Gentile", "Alessandro Nesta|Nesta", "Leonardo Bonucci|Bonucci", "Marcel Desailly|Desailly", "Laurent Blanc|Blanc", "Ronald Koeman|Koeman", "Matthijs de Ligt|De Ligt", "Pepe", "Raphael Varane|Varane", "Mats Hummels|Hummels", "Jerome Boateng|Boateng", "Antonio Rudiger|Rudiger", "Alessandro Bastoni|Bastoni", "Joao Cancelo|Cancelo", "Ruben Dias|Dias", "John Stones|Stones", "Kyle Walker|Walker", "Josko Gvardiol|Gvardiol", "William Saliba|Saliba", "Andy Robertson|Robertson", "Ashley Cole", "Sol Campbell|Campbell", "Tony Adams|Adams", "Gary Neville|Neville", "Jamie Carragher|Carragher", "Alan Hansen|Hansen"],
    t25: ["Bobby Moore|Moore", "Fabio Cannavaro|Cannavaro", "Giorgio Chiellini|Chiellini", "Lilian Thuram|Thuram", "Jaap Stam|Stam", "Gerard Pique|Pique|Piqué", "Carles Puyol|Puyol", "Dani Carvajal|Carvajal", "Marcelo", "Cafu", "Roberto Carlos|Carlos", "Dani Alves|Alves", "Philipp Lahm|Lahm", "Achraf Hakimi|Hakimi", "Trent Alexander-Arnold|Trent", "Rio Ferdinand|Ferdinand", "John Terry|Terry", "Nemanja Vidic|Vidic", "Franz Beckenbauer|Beckenbauer"],
    t10: ["Virgil van Dijk|Van Dijk", "Sergio Ramos|Ramos", "Paolo Maldini|Maldini"]
  },
  {
    id: "s3-midfielder", core: true, text: "Name a famous soccer midfielder",
    miracle: "Xavi Hernandez|Xavi", miracleNote: "Xavi set the tempo for Barcelona and Spain's golden generation.",
    trap: "Gianluigi Buffon|Buffon", trapNote: "Buffon was a goalkeeper.",
    t75: ["Johan Neeskens|Neeskens", "Falcao"],
    t50: ["Michel Platini|Platini", "Zico", "Socrates|Sócrates", "Bryan Robson|Robson", "Graeme Souness|Souness", "Claude Makelele|Makelele", "Michael Essien|Essien", "David Silva|Silva", "Fernandinho", "Gennaro Gattuso|Gattuso", "Clarence Seedorf|Seedorf", "Edgar Davids|Davids", "Wesley Sneijder|Sneijder", "Frank Rijkaard|Rijkaard", "Bastian Schweinsteiger|Schweinsteiger", "Michael Ballack|Ballack", "Lothar Matthaus|Matthaus", "Gavi", "Federico Valverde|Valverde", "Florian Wirtz|Wirtz", "Cole Palmer|Palmer"],
    t25: ["Bobby Charlton|Charlton", "Paul Gascoigne|Gascoigne|Gazza", "Paul Scholes|Scholes", "Roy Keane|Keane", "Patrick Vieira|Vieira", "Frank Lampard|Lampard", "Steven Gerrard|Gerrard", "Yaya Toure|Yaya Touré|Toure", "Sergio Busquets|Busquets", "Xabi Alonso|Alonso", "Andrea Pirlo|Pirlo", "Toni Kroos|Kroos", "N'Golo Kante|Kante", "Casemiro", "Rodri", "Declan Rice|Rice", "Bruno Fernandes|Fernandes", "Bernardo Silva", "Martin Odegaard|Odegaard", "Pedri", "Jude Bellingham|Bellingham", "Jamal Musiala|Musiala", "Phil Foden|Foden"],
    t10: ["Andres Iniesta|Iniesta", "Zinedine Zidane|Zidane", "Luka Modric|Modric", "Kevin De Bruyne|De Bruyne|KDB", "David Beckham|Beckham"]
  },
  {
    id: "s3-striker", core: true, broad: true, text: "Name a famous soccer striker",
    miracle: "Gerd Muller|Muller|Gerd Müller", miracleNote: "Der Bomber scored 68 goals in 62 games for West Germany.",
    trap: "Manuel Neuer|Neuer", trapNote: "Neuer is a goalkeeper.",
    t75: [],
    t50: ["Ferenc Puskas|Puskas", "Just Fontaine|Fontaine", "Jairzinho", "Hernan Crespo|Crespo", "Gabriel Jesus|Jesus", "Lautaro Martinez|Lautaro", "Julian Alvarez|Alvarez", "Darwin Nunez|Nunez", "Ian Rush|Rush", "Ian Wright|Wright", "Les Ferdinand", "Michael Owen|Owen", "Jamie Vardy|Vardy", "Samuel Eto'o|Eto'o|Etoo", "David Villa|Villa", "Alvaro Morata|Morata", "Olivier Giroud|Giroud", "Edinson Cavani|Cavani", "Diego Forlan|Forlan", "Radamel Falcao|Falcao", "Gonzalo Higuain|Higuain", "Carlos Tevez|Tevez", "Victor Osimhen|Osimhen", "Alexander Isak|Isak", "Viktor Gyokeres|Gyokeres", "Paolo Rossi|Rossi", "Gianluca Vialli|Vialli", "Filippo Inzaghi|Inzaghi", "Mario Mandzukic|Mandzukic"],
    t25: ["Eusebio|Eusébio", "Gabriel Batistuta|Batistuta|Batigol", "Gary Lineker|Lineker", "Alan Shearer|Shearer", "Wayne Rooney|Rooney", "Didier Drogba|Drogba", "Raul|Raúl", "Fernando Torres|Torres", "Karim Benzema|Benzema", "Antoine Griezmann|Griezmann", "Zlatan Ibrahimovic|Zlatan|Ibrahimovic", "Luis Suarez|Suarez", "Sergio Aguero|Aguero|Kun Aguero", "Romario|Romário", "Ronaldo Nazario|R9|Brazilian Ronaldo", "Thierry Henry|Henry", "Ruud van Nistelrooy|Van Nistelrooy", "Marco van Basten|Van Basten", "Francesco Totti|Totti", "Roberto Baggio|Baggio", "Alessandro Del Piero|Del Piero", "Andriy Shevchenko|Shevchenko", "Pele|Pelé", "Lionel Messi|Messi"],
    t10: ["Cristiano Ronaldo|Ronaldo|CR7", "Erling Haaland|Haaland", "Kylian Mbappe|Mbappe", "Harry Kane|Kane", "Robert Lewandowski|Lewandowski"]
  },
  {
    id: "s3-soccer-rule-term", broad: true, text: "Name a soccer rule or term",
    miracle: "Dropped ball", miracleNote: "How play restarts when the referee stops it for a reason other than a foul.",
    trap: "Touchdown", trapNote: "A touchdown is an American football score.",
    t75: ["Dead ball", "Offside trap", "Wall", "Dive|Simulation"],
    t50: ["Indirect free kick", "Direct free kick", "Kick-off|Kickoff", "Added time|Stoppage time|Injury time", "Golden goal", "Away goals rule|Away goals", "Penalty shootout|Shootout|Penalties", "Aggregate", "Back-pass rule|Back pass rule", "Clean sheet", "Brace", "Nutmeg", "Man of the match", "Set piece|Set-piece", "Second yellow", "Advantage rule|Advantage", "VAR|Video assistant referee|Video assistant"],
    t25: ["Goal kick", "Throw-in|Throw in", "Extra time", "Handball", "Own goal", "Hat-trick|Hat trick", "Corner kick|Corner", "Free kick", "Goal"],
    t10: ["Yellow card", "Red card|Sending off", "Penalty|Penalty kick", "Offside|Offsides", "Foul"]
  }
);
