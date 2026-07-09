export interface GalleryItem {
  id: string;
  /**
   * Path gambar. Ganti nanti dengan gambar milikmu.
   * Contoh: "/memory-1.jpg" di folder /public.
   */
  src: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "m1", src: "/data/images/wulan-banyak.jpeg", alt: "Memori 1" },
  { id: "m2", src: "/data/images/wulan-carousel.jpeg", alt: "Memori 2" },
  { id: "m3", src: "/data/images/wulan-candi.jpeg", alt: "Memori 3" },
  { id: "m4", src: "/data/images/wulan-teman.jpeg", alt: "Memori 4" },
  { id: "m5", src: "/data/images/wulan-fiqhan.jpeg", alt: "Memori 5" },
  { id: "m6", src: "/data/images/wulan.jpg", alt: "Memori 6" },
];
