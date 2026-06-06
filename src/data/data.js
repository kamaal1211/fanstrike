export const FLAG = (iso) => `https://flagcdn.com/w40/${iso}.png`

export const MATCHES = [
  { id:1,  group:'Group A', homeName:'Mexico',       homeIso:'mx', homeCode:'MEX', awayName:'Poland',       awayIso:'pl', awayCode:'POL', date:'Jun 12, 15:00', venue:'AT&T Stadium, Dallas',      done:false },
  { id:2,  group:'Group A', homeName:'Saudi Arabia', homeIso:'sa', homeCode:'KSA', awayName:'Argentina',    awayIso:'ar', awayCode:'ARG', date:'Jun 12, 18:00', venue:'SoFi Stadium, LA',           done:false },
  { id:3,  group:'Group B', homeName:'England',      homeIso:'gb-eng', homeCode:'ENG', awayName:'Iran',     awayIso:'ir', awayCode:'IRN', date:'Jun 13, 15:00', venue:'MetLife Stadium, NY',        done:false },
  { id:4,  group:'Group B', homeName:'USA',          homeIso:'us', homeCode:'USA', awayName:'Wales',        awayIso:'gb-wls', awayCode:'WAL', date:'Jun 13, 21:00', venue:'AT&T Stadium, Dallas', done:false },
  { id:5,  group:'Group C', homeName:'France',       homeIso:'fr', homeCode:'FRA', awayName:'Australia',   awayIso:'au', awayCode:'AUS', date:'Jun 14, 12:00', venue:'SoFi Stadium, LA',           done:true, result:'home' },
  { id:6,  group:'Group C', homeName:'Denmark',      homeIso:'dk', homeCode:'DEN', awayName:'Tunisia',     awayIso:'tn', awayCode:'TUN', date:'Jun 14, 15:00', venue:'Lumen Field, Seattle',       done:true, result:'draw' },
  { id:7,  group:'Group D', homeName:'Brazil',       homeIso:'br', homeCode:'BRA', awayName:'Serbia',      awayIso:'rs', awayCode:'SRB', date:'Jun 15, 12:00', venue:'MetLife Stadium, NY',        done:false },
  { id:8,  group:'Group D', homeName:'Cameroon',     homeIso:'cm', homeCode:'CMR', awayName:'Switzerland', awayIso:'ch', awayCode:'SUI', date:'Jun 15, 18:00', venue:'Rose Bowl, LA',              done:false },
  { id:9,  group:'Group E', homeName:'Germany',      homeIso:'de', homeCode:'GER', awayName:'Japan',       awayIso:'jp', awayCode:'JPN', date:'Jun 16, 15:00', venue:"Levi's Stadium, SF",         done:false },
  { id:10, group:'Group E', homeName:'Spain',        homeIso:'es', homeCode:'ESP', awayName:'Costa Rica',  awayIso:'cr', awayCode:'CRC', date:'Jun 16, 18:00', venue:'Hard Rock Stadium, Miami',   done:false },
]

export const LEADERBOARD = [
  { name:'Ahmed Al-Rashid', iso:'sa', pts:580, initials:'AA', correct:6, wrong:1 },
  { name:'Fatima Hassan',   iso:'sa', pts:530, initials:'FH', correct:5, wrong:0 },
  { name:'Mohammed Saleh',  iso:'ae', pts:480, initials:'MS', correct:5, wrong:2 },
  { name:'Sara Al-Otaibi',  iso:'sa', pts:430, initials:'SA', correct:4, wrong:1 },
  { name:'Omar Khalid',     iso:'qa', pts:380, initials:'OK', correct:4, wrong:2 },
  { name:'Khaja',           iso:'in', pts:330, initials:'KJ', correct:3, wrong:1, isMe:true },
  { name:'Nora Almutairi',  iso:'sa', pts:280, initials:'NA', correct:3, wrong:3 },
  { name:'Ali Al-Ghamdi',   iso:'sa', pts:230, initials:'AG', correct:2, wrong:2 },
]
