// Openingstijden en contactgegevens op één plek; homepage en footer
// lezen allebei hieruit.

export const openingstijden = [
  ["Maandag", "Gesloten"],
  ["Dinsdag t/m donderdag", "09:00 – 17:00"],
  ["Vrijdag & zaterdag", "09:00 – 19:00"],
  ["Zondag", "10:00 – 16:00"],
] as const;

export const telefoon = {
  weergave: "+31 6 33011418",
  link: "tel:+31633011418",
};

/* Aangepaste openingstijden rond de feestdagen. Verdwijnt vanzelf van de
   site na de laatste datum; volgend jaar alleen de datums aanpassen. */
export const feestdagen = {
  kop: "Aangepaste openingstijden",
  tekst: "25, 26 en 27 december en 1, 2 en 3 januari zijn wij dicht.",
  kort: "Gesloten op 25, 26, 27 december en 1, 2, 3 januari",
  geslotenOp: ["2026-12-25", "2026-12-26", "2026-12-27", "2027-01-01", "2027-01-02", "2027-01-03"],
  tonenTot: "2027-01-03",
};

export function feestdagenActief(vandaag = new Date()) {
  const laatste = new Date(`${feestdagen.tonenTot}T23:59:59`);
  return vandaag <= laatste;
}
