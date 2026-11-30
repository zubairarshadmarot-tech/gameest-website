export const games = [
  {
    "slug": "real-world-cricket",
    "name": "Real World Cricket Games",
    "genre": "cricket",
    "platform": "android",
    "url": "https://play.google.com/store/apps/details?id=com.aqua.real.world.cricket.league.games",
    "summary": "Explore mobile cricket gaming."
  },
  {
    "slug": "world-champions-cricket",
    "name": "World Champions Cricket Games",
    "genre": "cricket",
    "platform": "android",
    "url": "https://play.google.com/store/apps/details?id=com.gameest.world.champions.real.cricket.league",
    "summary": "Discover another cricket title from GAMEEST."
  },
  {
    "slug": "escape-rings",
    "name": "Escape Rings: Mind Puzzle",
    "genre": "puzzle",
    "platform": "android",
    "url": "https://play.google.com/store/apps/details?id=com.gameest.rotaterings",
    "summary": "Explore a ring-based puzzle game."
  },
  {
    "slug": "shooting-zombie",
    "name": "Shooting Zombie Games Offline",
    "genre": "action",
    "platform": "android",
    "url": "https://play.google.com/store/apps/details?id=com.fps.zombie.games.gun.games",
    "summary": "Discover zombie shooting action."
  },
  {
    "slug": "euro-bus-simulator",
    "name": "Euro Bus Simulator Game",
    "genre": "simulation",
    "platform": "android",
    "url": "https://play.google.com/store/apps/details?id=com.simulator.bus.coach.ultimate",
    "summary": "Explore bus driving simulation."
  },
  {
    "slug": "asmr-cleaning",
    "name": "ASMR Cleaning Makeover Game",
    "genre": "simulation",
    "platform": "palm-store",
    "url": "https://www.palmplaystore.com/detail/com.gf.asmr.cleaning.makeover",
    "summary": "Discover ASMR cleaning and makeover gameplay."
  },
  {
    "slug": "blade-slash-vr",
    "name": "Blade Slash VR",
    "genre": "vr",
    "platform": "meta-quest",
    "url": "https://www.meta.com/experiences/25276412038686326/",
    "summary": "Explore virtual reality action."
  },
  {
    "slug": "vr-graveyard",
    "name": "VR Graveyard Zombie Army",
    "genre": "vr",
    "platform": "meta-quest",
    "url": "https://www.meta.com/experiences/23970288332653442/",
    "summary": "Discover zombie-themed virtual reality gaming."
  },
  {
    "slug": "vr-football",
    "name": "VR Football Soccer Goalkeeper",
    "genre": "vr",
    "platform": "meta-quest",
    "url": "https://www.meta.com/experiences/23906023399099988/",
    "summary": "Explore virtual reality football goalkeeping."
  },
  {
    "slug": "infected-reality",
    "name": "Infected Reality: Zombie Shooting",
    "genre": "vr",
    "platform": "meta-quest",
    "url": "https://www.meta.com/experiences/10086979934745920/",
    "summary": "Discover zombie shooting in virtual reality."
  }
] as const;
export const genres = ['cricket','simulation','puzzle','action','vr'] as const;
export const platformNames: Record<string,string> = {'android':'Google Play','palm-store':'Palm Store','meta-quest':'Meta Quest','ios':'Apple App Store','amazon':'Amazon Appstore'};
export type Game = typeof games[number];

export type StoreListing={platform:string;url:string};
const additionalListings:Partial<Record<Game['slug'],readonly StoreListing[]>>={};
export function storeListings(game:Game):StoreListing[]{return [{platform:game.platform,url:game.url},...(additionalListings[game.slug]??[])];}
export function gamesOnPlatform(platform:string){return games.filter(game=>storeListings(game).some(listing=>listing.platform===platform));}
