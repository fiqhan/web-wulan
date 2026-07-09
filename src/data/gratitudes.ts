export interface GratitudeItem {
  id: string;
  title: string;
  description: string;
}

export const GRATITUDES: GratitudeItem[] = [
  {
    id: "g1",
    title: "Ketenangan yang datang pelan-pelan",
    description:
      "Saat kamu akhirnya bisa bernapas tanpa terburu-buru, itu adalah hal baik yang pantas dihargai.",
  },
  {
    id: "g2",
    title: "Orang-orang yang hadir dengan cara masing-masing",
    description:
      "Bahkan perhatian kecil pun bisa jadi penanda: kamu tidak sendirian.",
  },
  {
    id: "g3",
    title: "Hal sederhana yang membuat hari terasa lebih ringan",
    description:
      "Mandi hangat, secangkir minuman favorit, atau jalan singkat tanpa beban.",
  },
  {
    id: "g4",
    title: "Kesempatan untuk memulai lagi",
    description:
      "Bukan soal mengulang, tapi tentang memberi ruang pada diri untuk tumbuh.",
  },
  {
    id: "g5",
    title: "Kekuatan yang tidak selalu terlihat",
    description: "Kadang bertahan itu sunyi, tapi tetap nyata.",
  },
];
