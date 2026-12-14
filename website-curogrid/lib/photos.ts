/**
 * What each hero and band photograph shows, copied from
 * public/photos/CREDITS.md ("What it shows"). The photos are atmosphere,
 * but a screen reader and image search still read them, so each has its
 * description as alt text. Add a row when a photo is added there.
 */
const ALT: Readonly<Record<string, string>> = {
  "/photos/heroes/home.jpg": "A doctor going over a report with an older patient",
  "/photos/heroes/general.jpg": "A doctor with an older patient in the consulting room",
  "/photos/heroes/paeds.jpg": "A paediatrician listening to a baby's chest, with the mother",
  "/photos/heroes/gynae.jpg": "A doctor examining a pregnant woman with a stethoscope",
  "/photos/heroes/derma.jpg": "A dermatologist examining a man's face",
  "/photos/heroes/ent.jpg": "An ENT doctor looking into a man's ear with an otoscope",
  "/photos/heroes/physio.jpg": "A physiotherapist guiding an exercise with dumbbells, gym balls behind",
  "/photos/heroes/eye.jpg": "An eye examination at a slit lamp",
  "/photos/heroes/ortho.jpg": "A doctor fitting a knee brace on an older man",
  "/photos/heroes/surgery.jpg": "A doctor and a patient in a surgical OPD",
  "/photos/heroes/diabetes.jpg": "A doctor checking a patient's blood sugar with a glucometer",
  "/photos/heroes/trust.jpg": "A doctor going over a report with a couple",
  "/photos/heroes/general-2.jpg": "A doctor and a patient talking across the desk",
  "/photos/heroes/paeds-2.jpg": "Parents with a newborn and the paediatrician",
  "/photos/heroes/gynae-2.jpg": "A doctor with a pregnant woman in the clinic",
  "/photos/heroes/derma-2.jpg": "A dermatologist examining a man's face",
  "/photos/heroes/ent-2.jpg": "An ENT doctor checking a girl's ear",
  "/photos/heroes/physio-2.jpg": "A physiotherapist exercising an older man's arm with a dumbbell",
  "/photos/heroes/eye-2.jpg": "A child's eye test with trial frames",
  "/photos/heroes/ortho-2.jpg": "A doctor examining an older man's knee",
  "/photos/heroes/surgery-2.jpg": "Two surgeons reading scans",
  "/photos/heroes/diabetes-2.jpg": "A doctor going over glucometer readings with a patient",
};

/** The photo's description, or "" for one not listed. */
export function photoAlt(src: string) {
  return ALT[src] ?? "";
}
