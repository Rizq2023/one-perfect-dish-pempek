// One Perfect Dish: The Indonesian Recipe Bounty — entry writer.
// Writes one concrete Indonesian recipe (max 1000 chars) to /output/entry.txt.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const RECIPE =
  "Pempek Kapal Selam Palembang. Bahan: 500 g ikan tenggiri giling, 250 g sagu tani, 200 ml air es, 2 butir telur ayam, 4 siung bawang putih halus, 1 sdt garam, 1 sdt gula. Cuko: 250 g gula merah, 500 ml air, 5 cabai rawit, 3 siung bawang putih, 1 sdm cuka, 1 sdt ebi sangrai. Cara: campur ikan, bawang putih, garam, gula, dan air es; uleni, masukkan sagu sedikit demi sedikit sampai kalis. Ambil segenggam adonan, pipihkan, isi dengan telur kocok, rapatkan jadi kapal selam. Rebus dalam air mendidih sampai mengapung, angkat. Goreng dalam minyak panas sampai kuning keemasan dan kulitnya bergelembung. Cuko: rebus gula merah dan air, masukkan cabai dan bawang putih halus, tambah cuka dan ebi; saring. Potong pempek selagi panas, siram cuko mendidih, taburi irisan timun dan ebi. Makan dengan tangan, selagi asap cuko masih naik.";

// Reject blank recipes and stray leading/trailing whitespace — a padded
// entry would fail the gate's "not only white space" check and waste the run.
if (!RECIPE.trim() || RECIPE !== RECIPE.trim()) {
  throw new Error("recipe must be non-empty with no leading/trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read back what we wrote and confirm it is byte-identical to the recipe we
// intended — if the file differs (encoding, truncation, stray newline), fail
// loudly instead of submitting a corrupted entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== RECIPE) {
  throw new Error(
    `read-back mismatch: wrote ${RECIPE.length} chars, file holds ${back.length} chars`
  );
}
console.log(`wrote ${RECIPE.length} chars to /output/entry.txt (read-back verified)`);
