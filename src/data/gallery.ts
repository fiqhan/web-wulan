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
  { id: "m1", src: "/memory-1.jpg", alt: "Memori 1" },
  { id: "m2", src: "/memory-2.jpg", alt: "Memori 2" },
  { id: "m3", src: "/memory-3.jpg", alt: "Memori 3" },
  { id: "m4", src: "/memory-4.jpg", alt: "Memori 4" },
  { id: "m5", src: "/memory-5.jpg", alt: "Memori 5" },
  { id: "m6", src: "/memory-6.jpg", alt: "Memori 6" },
];
