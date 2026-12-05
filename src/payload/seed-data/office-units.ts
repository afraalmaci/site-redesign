/**
 * The 25 units behind the 19 office cities, from dekimo.com's location pages
 * (Contact → Locations, captured 2026-12-05). `office` = Offices slug.
 * Darmstadt and Stuttgart have no address on dekimo.com yet.
 */
export type UnitType = "development" | "consultancy" | "lab" | "partner";
export type UnitSeed = {
  office: string;
  type: UnitType;
  name: string;
  address?: string;
  phone?: string;
  person?: string;
  source: string;
};

export const officeUnits: UnitSeed[] = [
  // Product development & PCB Assembly
  { office: "aachen", type: "development", name: "Dekimo Aachen", address: "Charlottenburger Allee 61\n52068 Aachen", phone: "+49 (0)170 63 77 392", person: "Dieter Dalle", source: "https://www.dekimo.com/dekimo-aachen/" },
  { office: "cambridge", type: "development", name: "Dekimo Cambridge", address: "St John's Innovation Centre, Unit 2.45\nMilton, Cambridge CB4 0WS\nUnited Kingdom", phone: "+44 (0)7795 385900", person: "Mark Patmore", source: "https://www.dekimo.com/location-dekimo-cambridge/" },
  { office: "erpe-mere", type: "development", name: "Dekimo Erpe-Mere", address: "Joseph Cardijnstraat 31\nB-9420 Erpe-Mere", phone: "+32 (0)53 70 78 98", source: "https://www.dekimo.com/dekimo-erpe-mere/" },
  { office: "essen", type: "development", name: "Dekimo Essen", address: "Schnabelstr. 11\n45134 Essen", phone: "+49 155 10 212 433", person: "Thomas Tillmann", source: "https://www.dekimo.com/location-dekimo-essen/" },
  { office: "gent", type: "development", name: "Dekimo Gent", address: "Brusselsesteenweg 708\nB-9050 Gentbrugge", phone: "+32 (0)9 231 07 90", source: "https://www.dekimo.com/dekimo-gent/" },
  { office: "goes", type: "development", name: "Dekimo Goes", address: "Nijverheidsstraat 14\nNL-4458 AV Eindewege", phone: "+31 (0)113 344 880", source: "https://www.dekimo.com/dekimo-goes/" },
  { office: "leuven", type: "development", name: "Dekimo Leuven", address: "Engels Plein 35 bus 0108\nB-3000 Leuven", phone: "+32 (0)16 44 14 14", source: "https://www.dekimo.com/dekimo-leuven/" },
  { office: "louvain-la-neuve", type: "development", name: "Dekimo Louvain-la-Neuve", address: "Rue Laid Burniat 6\nB-1348 Louvain-la-Neuve", phone: "+32 (0)10 39 20 90", source: "https://www.dekimo.com/dekimo-louvain-la-neuve/" },
  { office: "turnhout", type: "development", name: "Dekimo Turnhout", address: "Slachthuisstraat 112 Bus 4\nB-2300 Turnhout", phone: "+32 (0)14 63 89 08", source: "https://www.dekimo.com/dekimo-turnhout/" },
  { office: "paris", type: "development", name: "Dekimo Paris", address: "12 Avenue des Prés\nF-78180 Montigny-le-Bretonneux", source: "https://www.dekimo.com/location-dekimo-paris/" },
  // Partner
  { office: "gent", type: "partner", name: "Pars Pro Toto", address: "Snepkaai 5\nB-9000 Gent", phone: "+32 (0)9 244 62 20", source: "https://www.dekimo.com/location-pars-pro-toto/" },
  // On-site Consultancy
  { office: "cologne", type: "consultancy", name: "Dekimo Experts Cologne", address: "Butzweilerhofallee 3\n50829 Cologne", phone: "+49 (0)151 18 18 9699", source: "https://www.dekimo.com/location-dekimo-experts-cologne/" },
  { office: "darmstadt", type: "consultancy", name: "Dekimo Experts Darmstadt", source: "https://www.dekimo.com/location-dekimo-experts-darmstadt/" },
  { office: "delft", type: "consultancy", name: "Dekimo Experts Delft", address: "Rotterdamseweg 183c\nNL-2629 HD Delft", phone: "+31 (0)6 23 64 65 64", person: "Sander Bisschop", source: "https://www.dekimo.com/dekimo-experts-delft/" },
  { office: "eindhoven", type: "consultancy", name: "Dekimo Experts Eindhoven", address: "High Tech Campus 83\nNL-5656 AG Eindhoven", phone: "+31 (0)6 15 50 40 81", source: "https://www.dekimo.com/dekimo-experts-eindhoven/" },
  { office: "enschede", type: "consultancy", name: "Dekimo Experts Enschede", address: "Hengelosestraat 500\nNL-7521 AN Enschede", phone: "+31 (0)6 15 50 40 81", source: "https://www.dekimo.com/dekimo-experts-enschede/" },
  { office: "gent", type: "consultancy", name: "Dekimo Experts Gent", address: "Padoekstraat 6 bus 105\nB-9000 Gent", phone: "+32 (0)9 329 90 60", source: "https://www.dekimo.com/dekimo-experts-gent/" },
  { office: "leuven", type: "consultancy", name: "Dekimo Experts Leuven", address: "Grauwmeer 1 bus 45\nB-3001 Leuven", phone: "+32 (0)16 66 14 49", source: "https://www.dekimo.com/dekimo-experts-leuven/" },
  { office: "lille", type: "consultancy", name: "Dekimo Experts Lille", address: "14 Rue du Vieux Faubourg\nF-59800 Lille", phone: "+33 (0)7 89 29 29 54", source: "https://www.dekimo.com/location-dekimo-experts-lille/" },
  { office: "louvain-la-neuve", type: "consultancy", name: "Dekimo Experts Louvain-la-Neuve", address: "Einstein Business Center\nRue du Bosquet 15A\nB-1348 Louvain-la-Neuve", phone: "+32 (0)10 39 01 11", source: "https://www.dekimo.com/dekimo-experts-louvain-la-neuve-qspin/" },
  { office: "paris", type: "consultancy", name: "Dekimo Experts Paris", address: "80 rue Gallieni\nF-92100 Boulogne-Billancourt", phone: "+33 (0)6 25 61 39 03", source: "https://www.dekimo.com/location-dekimo-experts-paris/" },
  { office: "stuttgart", type: "consultancy", name: "Dekimo Experts Stuttgart", source: "https://www.dekimo.com/location-dekimo-experts-stuttgart/" },
  { office: "utrecht", type: "consultancy", name: "Dekimo Experts Utrecht", address: "Papendorpseweg 97\n3528 BJ Utrecht", phone: "+31 (0)6 34 50 05 29", source: "https://www.dekimo.com/location-dekimo-experts-utrecht/" },
  { office: "zwolle", type: "consultancy", name: "Dekimo Experts Zwolle", address: "Dokter van Deenweg 162\nNL-8025 BM Zwolle", phone: "+31 (0)6 28 49 80 24", source: "https://www.dekimo.com/location-dekimo-experts-zwolle/" },
  // Test & Certification Lab
  { office: "erpe-mere", type: "lab", name: "Blue Guide EMC Lab", address: "Joseph Cardijnstraat 21\nB-9420 Erpe-Mere", phone: "+32 (0)53 43 23 04", source: "https://www.dekimo.com/blue-guide-emc-lab/" },
];
