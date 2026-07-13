import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export interface HeroContent {
  badge: string;
  title1: string;
  title2: string;
  description: string;
  bgImage: string;
  logoUrl: string;
}

export interface NavContent {
  home: string;
  about: string;
  services: string;
  whyUs: string;
  contact: string;
}

export interface AboutValue {
  title: string;
  description: string;
}

export interface AboutContent {
  badge: string;
  title: string;
  image: string;
  p1: string;
  p2: string;
  visi: string;
  misi: string[];
  values: AboutValue[];
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface ServicesContent {
  badge: string;
  title: string;
  description: string;
  items: ServiceItem[];
}

export interface WhyUsItem {
  title: string;
  description: string;
}

export interface WhyUsContent {
  badge: string;
  title: string;
  items: WhyUsItem[];
}

export interface StatItemContent {
  label: string;
  target: number;
}

export interface StatsContent {
  badge: string;
  title: string;
  items: StatItemContent[];
}

export interface ContactContent {
  description: string;
  address: string;
  phone: string;
  email: string;
}

export interface WebsiteContent {
  nav: NavContent;
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  whyUs: WhyUsContent;
  stats: StatsContent;
  contact: ContactContent;
}

const defaultContent: WebsiteContent = {
  nav: {
    home: "Beranda",
    about: "Tentang Kami",
    services: "Layanan",
    whyUs: "Mengapa Kami",
    contact: "Kontak"
  },
  hero: {
    badge: "Penyedia Tenaga Kerja Industri Tambang Nikel Morowali",
    title1: "Penyedia Tenaga Kerja Strategis",
    title2: "Industri Tambang Nikel Morowali",
    description: "PT ADS adalah mitra terpercaya bagi perusahaan tambang nikel di Morowali, Sulawesi Tengah — menyediakan tenaga kerja terampil mulai dari operator alat berat hingga staf administrasi tambang yang kompeten dan siap kerja.",
    bgImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80",
    logoUrl: "" 
  },
  about: {
    badge: "Tentang Kami",
    title: "Profil Perusahaan",
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1920&q=80",
    p1: "PT ADS adalah perusahaan penyedia jasa tenaga kerja (manpower supply) yang bergerak khusus di bidang industri pertambangan nikel, berlokasi strategis di Morowali, Sulawesi Tengah — pusat aktivitas smelter dan pertambangan nikel terbesar di Indonesia.",
    p2: "Kami berkomitmen untuk merekrut, melatih, dan menempatkan tenaga kerja terampil yang berkualitas — mulai dari operator alat berat bersertifikat SIMO, tenaga administrasi tambang, hingga posisi pendukung operasional lainnya — guna mendukung kelangsungan dan produktivitas proyek tambang mitra kami.",
    visi: "Menjadi penyedia tenaga kerja terdepan dan terpercaya di kawasan industri tambang nikel Morowali, yang menghadirkan sumber daya manusia kompeten, bersertifikat, dan berstandar keselamatan tertinggi.",
    misi: [
      "Menyediakan tenaga kerja tambang terampil dan bersertifikat sesuai kebutuhan proyek nikel.",
      "Memastikan seluruh tenaga kerja memiliki kompetensi K3 dan sertifikasi SIMO yang valid.",
      "Membangun kemitraan jangka panjang dengan perusahaan smelter dan tambang nikel di Morowali.",
      "Mengutamakan perekrutan tenaga kerja lokal Sulawesi Tengah untuk mendukung perekonomian daerah."
    ],
    values: [
      { title: "Profesionalisme", description: "Standar keselamatan kerja (K3) tertinggi dengan tenaga kerja terlatih dan bersertifikat untuk lingkungan tambang yang menuntut." },
      { title: "Integritas", description: "Transparansi dan akuntabilitas dalam setiap pengelolaan tenaga kerja, memastikan kepatuhan terhadap regulasi ketenagakerjaan dan keselamatan tambang." },
      { title: "Inovasi", description: "Penerapan sistem rekrutmen dan pelatihan berbasis teknologi untuk menghasilkan tenaga kerja tambang yang kompeten dan siap tempat dengan cepat." }
    ]
  },
  services: {
    badge: "Layanan Perusahaan",
    title: "Solusi Tenaga Kerja Tambang Nikel",
    description: "Layanan penyediaan tenaga kerja terintegrasi untuk mendukung operasional pertambangan dan smelter nikel di kawasan Morowali, Sulawesi Tengah.",
    items: [
      { title: "Penyediaan Operator Alat Berat", description: "Rekrutmen dan penempatan operator alat berat bersertifikat SIMO untuk berbagai unit pertambangan nikel, termasuk Excavator, Dump Truck, Bulldozer, Crane, Wheel Loader, dan Motor Grader — dengan jaminan kompetensi teknis dan kepatuhan standar keselamatan kerja (K3) tambang." },
      { title: "Tenaga Kerja Administrasi & Staf Kantor Tambang", description: "Penyediaan tenaga kerja profesional untuk posisi administrasi dan pendukung operasional di lokasi tambang dan smelter nikel, meliputi staf HR, admin logistik, finance, procurement, dokumen, serta koordinator lapangan yang terlatih dan berpengalaman." },
      { title: "Manajemen Alih Daya (Outsourcing) Tambang", description: "Layanan alih daya tenaga kerja menyeluruh untuk kebutuhan operasional tambang nikel — mencakup rekrutmen, penggajian, administrasi kepegawaian, asuransi, sertifikasi K3 berkala, serta pengelolaan hubungan industrial sesuai regulasi ketenagakerjaan Indonesia dan standar SMKP tambang." }
    ]
  },
  whyUs: {
    badge: "Keunggulan Kompetitif",
    title: "Mengapa Memilih PT ADS?",
    items: [
      { title: "Keahlian Spesifik Industri", description: "Fokus eksklusif pada industri tambang nikel memberikan kami pemahaman mendalam tentang standar, regulasi, dan kebutuhan spesifik operasional tambang." },
      { title: "Database Kandidat Luas", description: "Akses cepat ke ribuan kandidat potensial di Sulawesi Tengah dan sekitarnya, siap diterjunkan untuk memenuhi kebutuhan mendesak proyek." },
      { title: "Kepatuhan Regulasi", description: "Jaminan kepatuhan 100% terhadap UU Ketenagakerjaan dan regulasi keselamatan tambang yang berlaku di Indonesia." },
      { title: "Dukungan 24/7", description: "Tim operasional dan koordinator lapangan yang siap membantu dan merespon kebutuhan mitra tambang setiap saat." }
    ]
  },
  stats: {
    badge: "Rekam Jejak di Tambang Nikel",
    title: "Dipercaya oleh Perusahaan Tambang Nikel Terkemuka",
    items: [
      { label: "Tenaga Kerja Ditempatkan di Tambang", target: 12500 },
      { label: "Perusahaan Tambang & Smelter Mitra", target: 50 },
      { label: "Operator Alat Berat Bersertifikat", target: 3000 },
      { label: "Kepuasan Klien Tambang", target: 98 }
    ]
  },
  contact: {
    description: "PT ADS adalah perusahaan penyedia jasa tenaga kerja dan solusi pengelolaan sumber daya manusia terpercaya di Indonesia, melayani berbagai sektor industri sejak tahun 2010.",
    address: "Jakarta, Indonesia",
    phone: "+62 21 5555 0123",
    email: "info@ptads.co.id"
  }
};

export function useWebsiteContent() {
  const [content, setContent] = useState<WebsiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, "website_data", "home_page");
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const firestoreData = docSnap.data() as Partial<WebsiteContent>;
        
        setContent({
          nav: { ...defaultContent.nav, ...(firestoreData.nav || {}) },
          hero: { ...defaultContent.hero, ...(firestoreData.hero || {}) },
          about: { ...defaultContent.about, ...(firestoreData.about || {}) },
          services: { ...defaultContent.services, ...(firestoreData.services || {}) },
          whyUs: { ...defaultContent.whyUs, ...(firestoreData.whyUs || {}) },
          stats: { ...defaultContent.stats, ...(firestoreData.stats || {}) },
          contact: { ...defaultContent.contact, ...(firestoreData.contact || {}) }
        });
      } else {
        setContent(defaultContent);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching content:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { content, loading };
}
