// Boje kategorija (svetla/tamna tema se rešava u CSS-u preko --kat).
// Nova kategorija: dodaj red ovde. Nepoznate kategorije dobijaju neutralnu boju.
export const KATEGORIJE = {
  "Modeli odlučivanja": "#3b6ea8",
  Politika: "#a8453b",
  Obrazovanje: "#2f8a5f",
  Društvo: "#8a5fb0",
  Sport: "#c27c1a",
  Muzika: "#b03b7a",
  Nauka: "#1f8a8a",
  Kultura: "#6b7a2f",
  Ekonomija: "#7a5a3b",
};

export function bojaKategorije(naziv) {
  return KATEGORIJE[naziv] || "#6b6b66";
}

export function slugKategorije(naziv) {
  return naziv
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "dj")
    .replace(/\s+/g, "-");
}
