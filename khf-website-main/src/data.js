// KHF data layer

export const competitions = [ 
  { slug: 'premier-men',   name: 'Premier League Men',   type: 'league', gender: 'men',   tier: 1 },
  { slug: 'premier-women', name: 'Premier League Women', type: 'league', gender: 'women', tier: 1 },
  { slug: 'national-men',  name: 'National League Men',  type: 'league', gender: 'men',   tier: 2 },
];

// ----------------------------------------------------------------------------
// CLUBS — 23 entries (12 men, 11 women)
// ----------------------------------------------------------------------------
export const clubs = [
  // ---------------------------------- Men ----------------------------------
  { id: 1,  slug: 'ncpb-men',         name: 'NCPB Men',             short: 'NCPB',      fullName: 'National Cereals & Produce Board',             location: 'Nairobi',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ncpb.pgn.jpg?raw=true' },// TODO: location
  { id: 2,  slug: 'equity-men',       name: 'Equity Bank',          short: 'Equity',    fullName: 'Equity Bank Handball Club',                    location: 'Nairobi',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/equity.png?raw=true' },// TODO: location
  { id: 3,  slug: 'ulinzi-men',       name: 'Ulinzi',               short: 'Ulinzi',    fullName: 'Ulinzi Handball Club (Kenya Defence Forces)',   location: 'Langata',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ulinzi.png?raw=true' },// TODO: location
  { id: 4,  slug: 'strathmore-men',   name: 'Strathmore Tornadoes', short: 'Tornadoes', fullName: 'Strathmore University Tornadoes',              location: 'Nairobi',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/strathmore.png?raw=true' },// TODO: location
  { id: 5,  slug: 'gsu-men',          name: 'GSU',                  short: 'GSU',       fullName: 'General Service Unit',                         location: 'Nairobi',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/gsu.png?raw=true' },// TODO: location
  { id: 6,  slug: 'black-mamba-men',  name: 'Black Mamba',          short: 'Mamba',     fullName: 'Black Mamba HC',                               location: 'Nairobi',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/mamba.png?raw=true' },// TODO: location
  { id: 7,  slug: 'kisiwa-men',       name: 'Kisiwa NP Men',        short: 'Kisiwa',    fullName: 'Kisiwa National Polytechnic Men',              location: 'Bungoma',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/kisiwa.png?raw=true' },// TODO: location
  { id: 9,  slug: 'lions-men',        name: 'Lions HC',             short: 'Lions',     fullName: 'Lions Handball Club',                          location: 'Thika',         category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ulinzi.png?raw=true' }, // TODO: location
  { id: 9,  slug: 'ku-men',           name: 'Kenyatta University',  short: 'KU',        fullName: 'Kenyatta University',                          location: 'Nairobi',  category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ku.png?raw=true' },// TODO: location
  { id: 10, slug: 'rangers-men',      name: 'Rangers HC',           short: 'Rangers',   fullName: 'Rangers Handball Club',                        location: 'kakamega',         category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/rangers.png?raw=true' }, // TODO: location
  { id: 11, slug: 'thika-men',        name: 'Thika Engineers',      short: 'Thika',     fullName: 'Thika Engineers',                              location: 'Thika',    category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ulinzi.png?raw=true' },// TODO: location
  { id: 12,  slug: 'Daystar-men',      name: 'Daystar HC',           short: 'Daystar',  fullName: 'Daystar falcons Club',                         location: 'Machakos', category: 'Senior Men', league: 'premier-men',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/daystar.png.png?raw=true'}, // TODO: location

  // --------------------------------- Women ---------------------------------
  { id: 14, slug: 'nairobi-water',    name: 'Nairobi Water Queens',  short: 'Nairobi Water', fullName: 'Nairobi Water',                                        location: 'Nairobi',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/water.png?raw=true' },
  { id: 15, slug: 'ncpb-women',       name: 'NCPB Women',            short: 'NCPB W',        fullName: 'National Cereals & Produce Board',                     location: 'Nairobi',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ncpb.pgn.jpg?raw=true' },// TODO: location 
  { id: 16, slug: 'ku-ladies',        name: 'KU Ladies',             short: 'KU Ladies',     fullName: 'Kenyatta University (KU Ladies)',                     location: 'Nairobi',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ku.png?raw=true' },
  { id: 17, slug: 'daystar-women',    name: 'Daystar Falcons Women', short: 'Daystar W',     fullName: 'Daystar University',                                  location: 'Machakos', category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/daystar.png.png?raw=true' },
  { id: 18, slug: 'kisiwa-women',     name: 'Kisiwa NP Women',       short: 'Kisiwa W',      fullName: 'Kisiwa National Polytechnic Women',                    location: 'Bungoma',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/kisiwa.png?raw=true' },
  { id: 19, slug: 'nys-women',        name: 'NYS',                   short: 'NYS',           fullName: 'National Youth Service',                               location: 'Nairobi',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/nys.png?raw=true' },
  { id: 20, slug: 'amazon-women',     name: 'Amazon HC',             short: 'Amazon',        fullName: 'Amazon Handball Club',                                 location: 'Nairobi',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ulinzi.png?raw=true' },
  { id: 22, slug: 'jkuat-women',      name: 'JKUAT',                 short: 'JKUAT',         fullName: 'Jomo Kenyatta University of Agriculture & Technology', location: 'Juja',     category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/jkuat.png?raw=true' },
  { id: 24, slug: 'ulinzi-sharks',    name: 'Ulinzi Sharks',         short: 'Sharks',        fullName: 'Ulinzi Sharks Handball Club',                          location: 'Langata',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/ulinzi.png?raw=true' },// TODO: location 
    { id: 24, slug: 'firehawks',    name: 'firehawks',         short: 'firehawks',        fullName: 'firehawks Handball Club',                          location: 'Langata',  category: 'Senior Women', league: 'premier-women',logo:'https://github.com/amoslibuko2-Amos/khf-website/blob/main/public/logos/fire.png?raw=true' },

];

// ----------------------------------------------------------------------------
// FIXTURES
// `comp` is a competition slug. `home` / `away` are club slugs ('TBD' = not set).
// ----------------------------------------------------------------------------
export const fixtures = [

{ id: 'KHF-019', comp: 'premier-women', round: 'First leg', home: 'KISII-UNIVERSITY-women', away: 'THIKA-COMBATQUEENS', date: '2026-10-31', time: '13:30', venue: 'NYAYO', status:'Completed', homeScore: 15, awayScore: 0 },
{ id: 'KHF-020', comp: 'premier-men', round: 'First leg', home: 'LIONS-men', away: 'BLACK-MAMBA-men', date: '2026-10-31', time: '15:00', venue: 'NYAYO', status: 'Completed', homeScore: 15, awayScore: 24 },
{ id: 'KHF-021', comp: 'premier-men', round: 'First leg', home: 'GSU-men', away: 'THIKA-COMBAT-men', date: '2026-10-31', time: '16:30', venue: 'NYAYO', status: 'Completed', homeScore: 15, awayScore: 0 },
  
{ id: 'KHF-022', comp: 'premier-women', round: 'First leg', home: 'DAYSTAR-women', away: 'KISII-UNIVERSITY-women', date: '2026-11-01', time: '13:30', venue: 'NYAYO', status: 'Completed', homeScore: 37, awayScore: 13 },
{ id: 'KHF-023', comp: 'premier-men', round: 'First leg', home: 'GSU-men', away: 'DAYSTAR-men', date: '2026-11-01', time: '15:00', venue: 'NYAYO', status: 'Completed', homeScore: 29, awayScore: 28 },
{ id: 'KHF-024', comp: 'premier-men', round: 'First leg', home: 'LIONS-men', away: 'KU-HYBRID-men', date: '2026-11-01', time: '16:30', venue: 'NYAYO', status: 'Completed', homeScore: 22, awayScore: 24 },
  
{ id: 'KHF-013', comp: 'premier-women', round: 'First leg', home: 'KISIWA-NP-women', away: 'NYS-women', date: '2026-11-14', time: '09:00', venue: 'NYAYO', status: 'Awarded Walk-over', homeScore: 44, awayScore: 20 },
{ id: 'KHF-014', comp: 'premier-men', round: 'First leg', home: 'RANGERS-men', away: 'EQUITY-men', date: '2026-11-14', time: '10:30', venue: 'NYAYO', status: 'Completed', homeScore: 17, awayScore: 36 },
{ id: 'KHF-015', comp: 'premier-women', round: 'First leg', home: 'JKUAT-women', away: 'NAIROBI-WATER-women', date: '2026-11-14', time: '12:00', venue: 'NYAYO', status: 'Completed', homeScore: 17, awayScore: 45 },
{ id: 'KHF-016', comp: 'premier-men', round: 'First leg', home: 'NCPB-men', away: 'KISIWA-NP-men', date: '2026-11-14', time: '13:30', venue: 'NYAYO', status: 'Completed', homeScore: 32, awayScore: 21 },
{ id: 'KHF-017', comp: 'premier-men', round: 'First leg', home: 'KU-men', away: 'ULINZI-men', date: '2026-11-14', time: '15:00', venue: 'NYAYO', status: 'Completed', homeScore: 19, awayScore: 27 },
{ id: 'KHF-018', comp: 'premier-men', round: 'First leg', home: 'RANGERS-men', away: 'BLACK-MAMBA-men', date: '2026-11-14', time: '16:30', venue: 'NYAYO', status: 'Completed', homeScore: 18, awayScore: 26 },
  
{ id: 'KHF-008', comp: 'premier-women', round: 'First leg', home: 'KISIWA-NP', away: 'ULINZI-SHARKS', date: '2026-11-15', time: '09:00', venue: 'NYAYO', status: 'Completed', homeScore: 15, awayScore: 0 },
{ id: 'KHF-009', comp: 'premier-men', round: 'First leg', home: 'RANGERS-men', away: 'GSU-men', date: '2026-11-15', time: '10:30', venue: 'NYAYO', status: 'Completed', homeScore: 24, awayScore: 36 },
{ id: 'KHF-010', comp: 'premier-men', round: 'First leg', home: 'KISIWA-NP-men', away: 'EQUITY-men', date: '2026-11-15', time: '12:00', venue: 'NYAYO', status: 'Completed', homeScore: 16, awayScore: 26 },
{ id: 'KHF-011', comp: 'premier-women', round: 'First leg', home: 'NCPB-women', away: 'NYS-women', date: '2026-11-15', time: '13:30', venue: 'NYAYO', status: 'Completed', homeScore: 46, awayScore: 24 },
{ id: 'KHF-012', comp: 'premier-men', round: 'First leg', home: 'RANGERS-men', away: 'ULINZI-men', date: '2026-11-15', time: '15:00', venue: 'NYAYO', status: 'Completed', homeScore: 19, awayScore: 52 },
  
  { id: 'KHF-001', comp: 'premier-women', round: 'First leg', home: 'DAYSTAR-women', away: 'JKUAT-women',    date: '2026-11-28', time: '13:30', venue: 'KALOLENI', status: 'Completed',homeScore: 37, awayScore: 21}, // TODO: confirm home team & status
  { id: 'KHF-002', comp: 'premier-men',   round: 'First leg', home: 'DAYSTAR-men',   away: 'ULINZI-men',     date: '2026-11-28', time: '15:00', venue: 'KALOLENI', status: 'Completed',homeScore: 31, awayScore: 32}, // TODO: confirm home team
  { id: 'KHF-003', comp: 'premier-men',   round: 'First leg', home: 'GSU-men',       away: 'STRATHMORE', date: '2026-11-28', time: '16:30', venue: 'KALOLENI', status: 'Completed',homeScore: 28, awayScore: 27 }, // TODO: confirm home team
  { id: 'KHF-004', comp: 'premier-women', round: 'First leg', home: 'JKUAT-women',   away: 'NYS-women',      date: '2026-11-29', time: '09:00', venue: 'KALOLENI', status: 'Completed',homeScore: 19, awayScore: 26 }, // TODO: confirm home team
  { id: 'KHF-005', comp: 'premier-women', round: 'First leg', home: 'DAYSTAR-women', away: 'KU-ladies',      date: '2026-11-29', time: '13:30', venue: 'KALOLENI', status: 'Completed',homeScore: 28, awayScore: 28 }, // TODO: confirm home team
  { id: 'KHF-006', comp: 'premier-men',   round: 'First leg', home: 'KU-men',        away: 'DAYSTAR-men',    date: '2026-11-29', time: '15:00', venue: 'KALOLENI', status: 'Completed',homeScore: 23, awayScore: 23 }, // TODO: confirm home team
  { id: 'KHF-007', comp: 'premier-men',   round: 'First leg', home: 'EQUITY-men',    away: 'STRATHMORE-men', date: '2026-11-29', time: '16:30', venue: 'KALOLENI', status: 'Completed',homeScore: 30, awayScore: 23 }, // TODO: confirm home team

{ id: 'KHF-025', comp: 'national-men', round: 'First leg', home: 'KAHAWA-men', away: 'YOUNG-CITY-men', date: '2026-10-31', time: '09:00', venue: 'NYAYO', status: 'Completed', homeScore: 25, awayScore: 16 },
{ id: 'KHF-026', comp: 'national-men', round: 'First leg', home: 'CONSTRUCTION-men', away: 'KISII-UNIVERSITY-men', date: '2026-10-31', time: '10:30', venue: 'NYAYO', status: 'Completed', homeScore: 31, awayScore: 33 },
{ id: 'KHF-027', comp: 'national-men', round: 'First leg', home: 'KENYA-NAVY-men', away: 'KCB-men', date: '2026-10-31', time: '12:00', venue: 'NYAYO', status: 'Completed', homeScore: 27, awayScore: 37 },
{ id: 'KHF-028', comp: 'national-men', round: 'First leg', home: 'PRISON-men', away: 'NANYUKI-men', date: '2026-11-01', time: '09:00', venue: 'NYAYO', status: 'Completed', homeScore: 20, awayScore: 29 },
{ id: 'KHF-029', comp: 'national-men', round: 'First leg', home: 'KISII-UNIVERSITY-men', away: 'JKUAT-men', date: '2026-11-01', time: '10:30', venue: 'NYAYO', status: 'Completed', homeScore: 24, awayScore: 14 },
{ id: 'KHF-030', comp: 'national-men', round: 'First leg', home: 'CONSTRUCTION-men', away: 'KENYA-NAVY-men', date: '2026-11-01', time: '12:00', venue: 'NYAYO', status: 'Completed', homeScore: 32, awayScore: 24 },
{ id: 'KHF-031', comp: 'national-men', round: 'First leg', home: 'CONSTRUCTION-men', away: 'NANYUKI-men', date: '2026-11-07', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 25, awayScore: 21 },
{ id: 'KHF-032', comp: 'national-men', round: 'First leg', home: 'BOOMERANG-men', away: 'KAHAWA-men', date: '2026-11-07', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 31, awayScore: 29 },
{ id: 'KHF-033', comp: 'national-men', round: 'First leg', home: 'KENYA-PRISON-men', away: 'JKUAT-men', date: '2026-11-07', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 29, awayScore: 19 },
{ id: 'KHF-034', comp: 'national-men', round: 'First leg', home: 'KCB-men', away: 'DESERT-SCORPION-men', date: '2026-11-07', time: '13:30', venue: 'KALOLENI', status: 'Completed', homeScore: 28, awayScore: 28 },
{ id: 'KHF-035', comp: 'national-men', round: 'First leg', home: 'YOUNG-CITY-men', away: 'BOOMERANG-men', date: '2026-11-07', time: '15:00', venue: 'KALOLENI', status: 'Completed', homeScore: 20, awayScore: 25 },
{ id: 'KHF-036', comp: 'national-men', round: 'First leg', home: 'BOOMERANG-men', away: 'NANYUKI-men', date: '2026-11-08', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 29, awayScore: 28 },
{ id: 'KHF-037', comp: 'national-men', round: 'First leg', home: 'KAHAWA-men', away: 'TUK-men', date: '2026-11-08', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 32, awayScore: 17 },
{ id: 'KHF-038', comp: 'national-men', round: 'First leg', home: 'KCB-men', away: 'CONSTRUCTION-men', date: '2026-11-08', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 26, awayScore: 26 },
{ id: 'KHF-039', comp: 'national-men', round: 'First leg', home: 'KENYA-PRISON-men', away: 'DESERT-SCORPION-men', date: '2026-11-08', time: '13:30', venue: 'KALOLENI', status: 'Completed', homeScore: 23, awayScore: 34 },
{ id: 'KHF-040', comp: 'national-men', round: 'First leg', home: 'KENYA-NAVY-men', away: 'YOUNG-CITY-men', date: '2026-11-08', time: '15:00', venue: 'KALOLENI', status: 'Completed', homeScore: 25, awayScore: 16 },
{ id: 'KHF-041', comp: 'national-men', round: 'First leg', home: 'TAO-men', away: 'NYS-men', date: '2026-11-21', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 25, awayScore: 20 },
{ id: 'KHF-042', comp: 'national-men', round: 'First leg', home: 'NANYUKI-men', away: 'JKUAT-men', date: '2026-11-21', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 32, awayScore: 21 },
{ id: 'KHF-043', comp: 'national-men', round: 'First leg', home: 'KISII-UNIVERSITY-men', away: 'DESERT-SCORPION-men', date: '2026-11-21', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 0, awayScore: 15 },
{ id: 'KHF-044', comp: 'national-men', round: 'First leg', home: 'KENYA-PRISONS-men', away: 'CONSTRUCTION-men', date: '2026-11-21', time: '13:30', venue: 'KALOLENI', status: 'Completed', homeScore: 25, awayScore: 45 },
{ id: 'KHF-045', comp: 'national-men', round: 'First leg', home: 'KENYA-NAVY-men', away: 'KAHAWA-men', date: '2026-11-21', time: '15:00', venue: 'KALOLENI', status: 'Completed', homeScore: 26, awayScore: 29 },
{ id: 'KHF-046', comp: 'national-men', round: 'First leg', home: 'KCB-men', away: 'TAO-men', date: '2026-11-21', time: '16:30', venue: 'KALOLENI', status: 'Completed', homeScore: 22, awayScore: 21 },
{ id: 'KHF-047', comp: 'national-men', round: 'First leg', home: 'TAO-men', away: 'KISII-UNIVERSITY-men', date: '2026-11-22', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 15, awayScore: 0 },
{ id: 'KHF-048', comp: 'national-men', round: 'First leg', home: 'NANYUKI-men', away: 'NYS-men', date: '2026-11-22', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 23, awayScore: 27 },
{ id: 'KHF-049', comp: 'national-men', round: 'First leg', home: 'KAHAWA-men', away: 'CONSTRUCTION-men', date: '2026-11-22', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 28, awayScore: 30 },
{ id: 'KHF-050', comp: 'national-men', round: 'First leg', home: 'KENYA-PRISON-men', away: 'TUK-men', date: '2026-11-22', time: '13:30', venue: 'KALOLENI', status: 'Completed', homeScore: 30, awayScore: 35 },
{ id: 'KHF-051', comp: 'national-men', round: 'First leg', home: 'KCB-men', away: 'KISII-UNIVERSITY-men', date: '2026-11-22', time: '15:00', venue: 'KALOLENI', status: 'Completed', homeScore: 15, awayScore: 0 },
{ id: 'KHF-052', comp: 'national-men', round: 'First leg', home: 'DESERT-SCORPIONS-men', away: 'TAO-men', date: '2026-11-22', time: '16:30', venue: 'KALOLENI', status: 'Completed', homeScore: 23, awayScore: 25 },
{ id: 'KHF-053', comp: 'national-men', round: 'First leg', home: 'TAO-men', away: 'JKUAT-men', date: '2026-11-28', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 27, awayScore: 16 },
{ id: 'KHF-054', comp: 'national-men', round: 'First leg', home: 'KCB-men', away: 'KAHAWA-men', date: '2026-11-28', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 27, awayScore: 20 },
{ id: 'KHF-055', comp: 'national-men', round: 'First leg', home: 'KENYA-PRISONS-men', away: 'TAO-men', date: '2026-11-28', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 24, awayScore: 41 },
{ id: 'KHF-056', comp: 'national-men', round: 'First leg', home: 'TUK-men', away: 'NYS-men', date: '2026-11-29', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 12, awayScore: 25 },
{ id: 'KHF-057', comp: 'national-men', round: 'First leg', home: 'KENYA-NAVY-men', away: 'TAO-men', date: '2026-11-29', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 25, awayScore: 28 },
{ id: 'KHF-058', comp: 'national-men', round: 'First leg', home: 'HUNTERS-men', away: 'JKUAT-men', date: '2026-12-05', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 26, awayScore: 23 },
{ id: 'KHF-059', comp: 'national-men', round: 'First leg', home: 'BOOMERANG-men', away: 'TUK-men', date: '2026-12-05', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 36, awayScore: 26 },
{ id: 'KHF-060', comp: 'national-men', round: 'First leg', home: 'HUNTERS-men', away: 'DESERT-SCORPION-men', date: '2026-12-05', time: '13:30', venue: 'KALOLENI', status: 'Completed', homeScore: 24, awayScore: 37 },
{ id: 'KHF-061', comp: 'national-men', round: 'First leg', home: 'BOOMERANG-men', away: 'KENYA-NAVY-men', date: '2026-12-05', time: '15:00', venue: 'KALOLENI', status: 'Completed', homeScore: 29, awayScore: 30 },
{ id: 'KHF-062', comp: 'national-men', round: 'First leg', home: 'BOOMERANG-men', away: 'KCB-men', date: '2026-12-06', time: '09:00', venue: 'KALOLENI', status: 'Completed', homeScore: 26, awayScore: 32 },
{ id: 'KHF-063', comp: 'national-men', round: 'First leg', home: 'TUK-men', away: 'JKUAT-men', date: '2026-12-06', time: '10:30', venue: 'KALOLENI', status: 'Completed', homeScore: 19, awayScore: 16 },
{ id: 'KHF-064', comp: 'national-men', round: 'First leg', home: 'KENYA-NAVY-men', away: 'HUNTERS-men', date: '2026-12-06', time: '12:00', venue: 'KALOLENI', status: 'Completed', homeScore: 30, awayScore: 28 },
{ id: 'KHF-065', comp: 'national-men', round: 'First leg', home: 'DESERT-SCORPION-men', away: 'YOUNG-CITY-men', date: '2026-12-06', time: '13:30', venue: 'KALOLENI', status: 'Completed', homeScore: 46, awayScore: 15 },
];

// ----------------------------------------------------------------------------
// NEWS
// ----------------------------------------------------------------------------
export const news = [
  { id: 1, title: 'Matchday 12 round-up: Top of the table tightens', category: 'Premier League Men', tag: 'tag-league', date: '2026-11-14', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5lIM7HVc7FQO8Fr5y1nbLWlDgJY0pJA9mKYGjT76-aw&s=10', excerpt: 'Four teams remain within two points at the summit after a dramatic weekend of handball.' },
  { id: 2, title: "Women's league reaches record participation", category: 'Premier League Women', tag: 'tag-women', date: '2026-11-13', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdxCp-iS3fWijEeDwnw7PFUdLbHQfqtzOXdDhAUhJtxg&s=10', excerpt: "New clubs join the fast-growing women's competition across the country." },
  { id: 3, title: 'Kenya names provisional squad for regional qualifiers', category: 'National Teams', tag: 'tag-national', date: '2026-11-12', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkJEoGw_XnCC_qZRfwYnQPi9c30g1peakDZbBQDn-KRQ&s=10', excerpt: 'Twenty-four players called up for the upcoming international window.' },
  { id: 4, title: 'School handball programme expands to 12 counties', category: 'Development', tag: 'tag-dev', date: '2026-11-11', img: '', excerpt: 'KHF and partners bring handball to thousands of new students.' },
];

// ----------------------------------------------------------------------------
// PLAYERS
// `club` is a club slug.
// ----------------------------------------------------------------------------
export const players = [
  { id: 1, name: 'Brian',          position: 'Left Back',  club: 'daystar-men', goals: 87,      stat: 'Top Scorer', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpLjSNWWwvWpeZu3I_JH7fGsgPWIywOV4oRoYn15UHggVLTeeP9rCvZSc&s=10' },
  { id: 2, name: 'Collins Barasa', position: 'Goalkeeper', club: 'daystar-men', savePct: 42, stat: 'Best GK',    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80' },
];

// ----------------------------------------------------------------------------
// STANDINGS — keyed by competition slug
// `club` is the club slug; `team` is the label shown in the table.
// Rows below are already in table order (points, goal difference, goals for);
// getStandings() re-applies that order so a stale `pos` can never leak out.
// ----------------------------------------------------------------------------
export const standings = {
  'premier-men': [
    { pos: 1,  club: 'gsu-men',         team: 'GSU',          p: 4, w: 4, d: 0, l: 0, gf: 108, ga: 94,  gd: 14,  pts: 8 },
    { pos: 2,  club: 'ulinzi-men',      team: 'ULINZI',       p: 3, w: 3, d: 0, l: 0, gf: 111, ga: 69,  gd: 42,  pts: 6 },
    { pos: 3,  club: 'equity-men',      team: 'EQUITY',       p: 3, w: 3, d: 0, l: 0, gf: 92, ga: 56,  gd: 36,  pts: 6 },
    { pos: 4,  club: 'ncpb-men',        team: 'NCPB',         p: 2, w: 2, d: 0, l: 0, gf: 57, ga: 37,  gd: 20,  pts: 4 },
    { pos: 5,  club: 'black-mamba-men', team: 'BLACK MAMBA',  p: 2, w: 2, d: 0, l: 0, gf: 50, ga: 33,  gd: 17,  pts: 4 },
    { pos: 6,  club: 'ku-men',          team: 'KU',           p: 4, w: 1, d: 1, l: 2, gf: 82, ga: 89,  gd: -7,  pts: 3 },
    { pos: 7,  club: 'daystar-men',     team: 'DAYSTAR',      p: 3, w: 0, d: 1, l: 2, gf: 82, ga: 84,  gd: -2,  pts: 1 },
    { pos: 8,  club: 'strathmore-men',  team: 'STRATHMORE',   p: 2, w: 0, d: 0, l: 2, gf: 50,  ga: 58,   gd: -8,   pts: 0 },
    { pos: 9, club: 'lions-men',       team: 'LIONS',        p: 2, w: 0, d: 0, l: 2, gf: 37, ga: 48,  gd: -11, pts: 0 },
    { pos: 10,  club: 'thika-men',       team: 'THIKA COMBAT', p: 1, w: 0, d: 0, l: 1, gf: 0,  ga: 0,   gd: -15,   pts: 0 },
    { pos: 11, club: 'kisiwa-men',      team: 'KISIWA N P',   p: 2, w: 0, d: 0, l: 2, gf: 37, ga: 58,  gd: -21, pts: 0 },
    { pos: 12, club: 'ranger-men',     team: 'RANGERS',      p: 4, w: 0, d: 0, l: 4, gf: 37, ga: 109, gd: -72, pts: 0 },
  ],
  'premier-women': [
    { pos: 1,  club: 'ncpb-women',       team: 'NCPB',             p: 3, w: 3, d: 0, l: 0, gf: 125,  ga: 79,  gd: 46,   pts: 6 },
    { pos: 2,  club: 'daystar-women',    team: 'DAYSTAR',          p: 3, w: 2, d: 1, l: 0, gf: 108, ga: 62, gd: 40,  pts: 5 },
    { pos: 3,  club: 'kisiwa-women',     team: 'KISIWA',           p: 3, w: 2, d: 0, l: 1, gf: 84, ga: 92, gd: -8,  pts: 4 },
   { pos: 4,  club: 'ku-ladies',        team: 'KU LADIES',        p: 2, w: 1, d: 1, l: 0, gf: 58,  ga: 57,  gd: 1,   pts: 3 },
    { pos: 5,  club: 'nairobi-water',    team: 'NAIROBI WATER',    p: 1, w: 1, d: 0, l: 0, gf: 45, ga: 17, gd: 28,  pts: 2 },
    { pos: 6,  club: 'firehawks-women',     team: 'FIREHAWKS',     p: 3, w: 1, d: 0, l: 2, gf: 91, ga: 95, gd: -4 ,  pts: 2 },
    { pos: 7,  club: 'kisii-women',     team: 'KISII',           p: 2, w: 1, d: 0, l: 1, gf: 28, ga: 37, gd: -9 ,  pts: 2 },
    { pos: 8,  club: 'ulinzi-sharks',    team: 'ULINZI SHARKS',    p: 1, w: 0, d: 0, l: 1, gf: 0,  ga: 0,  gd: -15,   pts: 0 },
    { pos: 9,  club: 'thika queens',     team: 'THIKA',           p: 1, w: 0, d: 0, l: 1, gf: 0,  ga: 0,  gd: -15,   pts: 0 },
    { pos: 10, club: 'jkuat-women',      team: 'JKUAT',            p: 1, w: 0, d: 0, l: 1, gf: 17, ga: 45, gd: -28, pts: 0 },
    { pos: 11,  club: 'nys-women',        team: 'NYS',              p: 2, w: 0, d: 0, l: 2, gf: 44, ga: 90, gd: -46, pts: 0 },
  ],
  'national-men': [
    { pos: 1, club: '', team: 'TAO',   p: 7, w: 6, d: 0, l: 1, gf: 182, ga: 130, gd: 52, pts: 12 },
      { pos: 2, club: '', team: 'KCB',  p: 7, w: 5, d: 2, l: 0, gf: 187, ga: 148, gd: 39, pts: 12 },
     { pos: 3, club: '', team: 'DESERT SCORPIONS', p: 6, w: 4, d: 1, l: 1, gf: 183, ga: 115, gd: 68, pts: 9 },
    { pos: 4, club: '', team: 'CONSTRACTION',   p: 6, w: 4, d: 1, l: 1, gf: 189, ga: 157, gd: 32, pts: 9 },
     { pos: 5, club: '', team: 'BOOMARANG',  p: 6, w: 4, d: 0, l: 2, gf: 176, ga: 165, gd: 11, pts: 8 },
    { pos: 6, club: '', team: 'KAHAWA', p: 5, w: 3, d: 0, l: 2, gf: 143, ga: 120, gd: 23, pts: 6 },
    { pos: 7, club: '', team: 'NAYUKI',   p: 5, w: 2, d: 0, l: 3, gf: 133, ga: 122, gd: 11, pts: 4 },
    { pos: 8, club: '', team: 'KENYA NAVY',   p: 5, w: 2, d: 0, l: 3, gf: 132, ga: 142, gd: -10, pts: 4 },
    { pos: 9, club: '', team: 'TUK',   p: 4, w: 2, d: 0, l: 2, gf: 97, ga: 114, gd: -17, pts: 4 },
    { pos: 10, club: '', team: 'KISII',  p: 5, w: 2, d: 0, l: 3, gf: 57, ga: 90, gd: -33, pts: 4 },
    { pos: 11, club: '', team: 'NYS', p: 2, w: 1, d: 0, l: 1, gf: 47, ga: 48, gd: -1, pts: 2 },
     { pos: 12, club: '', team: 'HANTERS', p: 3, w: 1, d: 0, l: 2, gf: 78, ga: 90, gd: -12, pts: 2 },
    { pos: 13, club: '', team: 'PRISONS',  p: 5, w: 1, d: 0, l: 4, gf: 127, ga: 162, gd: -35, pts: 2 },
       { pos: 14, club: '', team: 'JKUAT',  p: 5, w: 0, d: 0, l: 5, gf: 93, ga: 130, gd: -37, pts: 0 },
    { pos: 15, club: '', team: 'YOUNG CITY',   p: 4, w: 0, d: 0, l: 4, gf: 67, ga: 121, gd: -54, pts: 0 },
 
  ],
};
    
// ----------------------------------------------------------------------------
// NATIONAL TEAMS
// ----------------------------------------------------------------------------
export const nationalTeams = [
  { slug: 'senior-men',   name: 'Kenya Senior Men',   img: '', desc: "The national men's handball team representing Kenya in international competitions." }, // TODO: add image
  { slug: 'senior-women', name: 'Kenya Senior Women', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgeHYcxip_V17GjYB5k_QiJeK8mWOrLtfTTiM4GOkNkw&s=10', desc: "The national women's handball team representing Kenya in international competitions." },
  { slug: 'junior',       name: 'Junior & Youth',     img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYXEg2iMHFZ6JR-WroGnBaAuAx4DNjit-CbBIC8tUopg&s=10', desc: 'Developing the next generation of Kenyan handball talent.' },
];

export const partners = [
  { name: 'Sponsor A', tier: 'Official Partner' },
  { name: 'Sponsor B', tier: 'Corporate Sponsor' },
  { name: 'Sponsor C', tier: 'Development Partner' },
  { name: 'Sponsor D', tier: 'Media Partner' },
  { name: 'Sponsor E', tier: 'Equipment Partner' },
];

// NOTE: the third gallery entry is a news article page, not an image file.
// ----------------------------------------------------------------------------
// GALLERY — ONE ALBUM PER EVENT
// Each album below is a single event, and `photos` holds every picture from
// that event. The FIRST photo in the list is used as the album cover.
//
// To add an event: copy one album block and change the details.
//   · id     → a short unique name, no spaces (e.g. 'gsu-vs-thika')
//   · title  → the name shown on the album card
//   · date   → optional, leave '' until you can confirm it ('2026-11-28')
//   · venue  → optional, leave '' until you can confirm it ('Kaloleni')
//   · photos → image links, one per line (add as many as you like)
//
// To add more photos to an existing event, just add more links to its
// `photos` list — the photo count on the card updates by itself.
// ----------------------------------------------------------------------------
export const galleryAlbums = [
  {
    id: 'gsu-vs-thika',
    title: 'GSU vs Thika',
    date: '',
    venue: '',
    photos: [
      'https://www.michezoafrika.com/newsimages/GSU-VS-THIKA-.JPG',
    ],
  },
  {
    id: 'coach-mwathi',
    title: 'Coach Mwathi',
    date: '',
    venue: '',
    photos: [
      'https://www.michezoafrika.com/newsimages/COACH-MWATHI-2.JPG',
    ],
  },
  {
    // NOTE: the link below is a news article page, not an image file.
    // Replace it with a real photo link (or delete this whole album).
    id: 'news-media',
    title: 'News & Media',
    date: '',
    venue: '',
    photos: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jpH1W08OMM4ce08BmR3IWlRLd9PeidfsdsPcSgrhaw&s=10',
    ],
  },
];

// Flat list of every photo (the old `gallery` export still works exactly as
// before for any page that only wants plain image links).
export const gallery = galleryAlbums.flatMap((album) => album.photos);

// ============================================================================
// HELPERS — use these in components instead of comparing names
// ============================================================================
export const clubBySlug = Object.fromEntries(clubs.map((c) => [c.slug, c]));
export const competitionBySlug = Object.fromEntries(competitions.map((c) => [c.slug, c]));

export const getClub = (slug) => clubBySlug[slug] ?? null;
export const getCompetition = (slug) => competitionBySlug[slug] ?? null;
export const getClubsByLeague = (slug) => clubs.filter((c) => c.league === slug);

const compareRows = (a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf;

// Always returns rows in table order with a fresh 1..n `pos`.
export const getStandings = (slug) =>
  [...(standings[slug] ?? [])]
    .sort(compareRows)
    .map((row, i) => ({ ...row, pos: i + 1 }));

export const getFixturesByComp = (slug) => fixtures.filter((f) => f.comp === slug);
