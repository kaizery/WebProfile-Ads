import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { LogOut, Save, LayoutDashboard, UploadCloud } from "lucide-react";
import { useWebsiteContent, type WebsiteContent } from "../hooks/useWebsiteContent";

export default function AdminDashboard() {
  const { content, loading: contentLoading } = useWebsiteContent();
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Local state for the form
  const [formData, setFormData] = useState<WebsiteContent | null>(null);

  const [activeTab, setActiveTab] = useState("hero");

  useEffect(() => {
    if (content) {
      setFormData(content);
    }
  }, [content]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Gagal logout:", error);
    }
  };

  const handleHeroChange = (field: keyof WebsiteContent["hero"], value: string) => {
    if (!formData) return;
    setFormData({ ...formData, hero: { ...formData.hero, [field]: value } });
  };

  const handleNavChange = (field: keyof WebsiteContent["nav"], value: string) => {
    if (!formData) return;
    setFormData({ ...formData, nav: { ...formData.nav, [field]: value } });
  };

  const handleAboutChange = (field: keyof WebsiteContent["about"], value: string) => {
    if (!formData) return;
    setFormData({ ...formData, about: { ...formData.about, [field]: value } });
  };

  const handleAboutValueChange = (index: number, field: "title" | "description", value: string) => {
    if (!formData) return;
    const newValues = [...formData.about.values];
    newValues[index] = { ...newValues[index], [field]: value };
    setFormData({ ...formData, about: { ...formData.about, values: newValues } });
  };

  const handleServicesChange = (field: "badge" | "title" | "description", value: string) => {
    if (!formData) return;
    setFormData({ ...formData, services: { ...formData.services, [field]: value } });
  };

  const handleServiceItemChange = (index: number, field: "title" | "description", value: string) => {
    if (!formData) return;
    const newItems = [...formData.services.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, services: { ...formData.services, items: newItems } });
  };

  const handleWhyUsChange = (field: "badge" | "title", value: string) => {
    if (!formData) return;
    setFormData({ ...formData, whyUs: { ...formData.whyUs, [field]: value } });
  };

  const handleWhyUsItemChange = (index: number, field: "title" | "description", value: string) => {
    if (!formData) return;
    const newItems = [...formData.whyUs.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, whyUs: { ...formData.whyUs, items: newItems } });
  };

  const handleStatsChange = (field: "badge" | "title", value: string) => {
    if (!formData) return;
    setFormData({ ...formData, stats: { ...formData.stats, [field]: value } });
  };

  const handleStatItemChange = (index: number, field: "label" | "target", value: string | number) => {
    if (!formData) return;
    const newItems = [...formData.stats.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, stats: { ...formData.stats, items: newItems } });
  };

  const handleContactChange = (field: keyof WebsiteContent["contact"], value: string) => {
    if (!formData) return;
    setFormData({ ...formData, contact: { ...formData.contact, [field]: value } });
  };

  const handleBase64Upload = (e: React.ChangeEvent<HTMLInputElement>, section: "hero" | "about", field: string) => {
    const file = e.target.files?.[0];
    if (!file || !formData) return;

    if (file.size > 700 * 1024) {
      alert("Ukuran gambar terlalu besar! Maksimal 700kb. Silakan kompres gambar Anda terlebih dahulu.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      if (section === "hero") {
        handleHeroChange(field as any, base64String);
      } else if (section === "about") {
        handleAboutChange(field as any, base64String);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    
    setLoading(true);
    try {
      await setDoc(doc(db, "website_data", "home_page"), formData);
      setSuccessMsg("Perubahan berhasil disimpan!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (error) {
      console.error("Gagal menyimpan:", error);
      alert("Gagal menyimpan data. Pastikan Security Rules Firestore sudah dikonfigurasi.");
    } finally {
      setLoading(false);
    }
  };

  if (contentLoading || !formData) {
    return <div className="p-8 font-medium">Memuat data editor...</div>;
  }

  const tabs = [
    { id: "hero", label: "Hero & Logo" },
    { id: "about", label: "Tentang Kami" },
    { id: "services", label: "Layanan" },
    { id: "whyUs", label: "Keunggulan" },
    { id: "stats", label: "Statistik" },
    { id: "contact", label: "Kontak & Navigasi" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white shadow-sm border-r flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-ink">Admin CMS</h1>
          <p className="text-xs text-gray-500 mt-1">Pengaturan Halaman Utama</p>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-colors text-left ${
                activeTab === tab.id
                  ? "bg-electric text-white shadow-md shadow-electric/20"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <LayoutDashboard className={`w-4 h-4 ${activeTab === tab.id ? "text-white" : "text-gray-400"}`} />
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full p-2.5 text-red-600 hover:bg-red-50 rounded-lg font-medium text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 h-screen overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              {tabs.find(t => t.id === activeTab)?.label}
            </h2>
          </header>

          {successMsg && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2">
              <span className="text-xl">✓</span>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSave} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 space-y-8">
            
            {/* --- HERO TAB --- */}
            {activeTab === "hero" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="grid gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Teks Lencana (Badge)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.hero.badge} onChange={(e) => handleHeroChange("badge", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Utama 1 (Warna Gelap)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.hero.title1} onChange={(e) => handleHeroChange("title1", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Utama 2 (Warna Gradasi)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.hero.title2} onChange={(e) => handleHeroChange("title2", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Deskripsi Singkat</label>
                    <textarea className="w-full border rounded-lg p-2.5" rows={3} value={formData.hero.description} onChange={(e) => handleHeroChange("description", e.target.value)} />
                  </div>
                </div>
                <div className="border-t pt-6 grid gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Unggah Logo Website</label>
                    <div className="flex items-center gap-4">
                      {formData.hero.logoUrl && <img src={formData.hero.logoUrl} alt="Logo" className="h-12 bg-gray-100 p-1 rounded" />}
                      <label className="flex items-center gap-2 px-4 py-2 bg-white border cursor-pointer hover:bg-gray-50 rounded">
                        <UploadCloud className="w-4 h-4 text-gray-600" />
                        <span className="text-sm">Pilih Gambar</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleBase64Upload(e, "hero", "logoUrl")} />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Gambar Latar Belakang (Hero)</label>
                    <div className="flex flex-col gap-3">
                      {formData.hero.bgImage && <img src={formData.hero.bgImage} alt="Background" className="h-32 w-full object-cover rounded-lg border" />}
                      <label className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-dashed cursor-pointer hover:bg-gray-50 rounded-lg">
                        <UploadCloud className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium">Pilih Gambar Background</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleBase64Upload(e, "hero", "bgImage")} />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- ABOUT TAB --- */}
            {activeTab === "about" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="grid gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Lencana (Badge)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.about.badge} onChange={(e) => handleAboutChange("badge", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Utama</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.about.title} onChange={(e) => handleAboutChange("title", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Paragraf 1</label>
                    <textarea className="w-full border rounded-lg p-2.5" rows={3} value={formData.about.p1} onChange={(e) => handleAboutChange("p1", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Paragraf 2</label>
                    <textarea className="w-full border rounded-lg p-2.5" rows={3} value={formData.about.p2} onChange={(e) => handleAboutChange("p2", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Gambar Tentang Kami</label>
                    <div className="flex flex-col gap-3">
                      {formData.about.image && <img src={formData.about.image} alt="About" className="h-32 w-full object-cover rounded-lg border" />}
                      <label className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-dashed cursor-pointer hover:bg-gray-50 rounded-lg">
                        <UploadCloud className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium">Pilih Gambar</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleBase64Upload(e, "about", "image")} />
                      </label>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Visi</label>
                    <textarea className="w-full border rounded-lg p-2.5" rows={2} value={formData.about.visi} onChange={(e) => handleAboutChange("visi", e.target.value)} />
                  </div>
                  <div className="border-t pt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Nilai Inti (Core Values)</label>
                    <div className="space-y-4">
                      {formData.about.values.map((v, i) => (
                        <div key={i} className="p-4 bg-gray-50 border rounded-lg">
                          <input type="text" className="w-full border rounded-lg p-2 mb-2 font-semibold" value={v.title} onChange={(e) => handleAboutValueChange(i, "title", e.target.value)} />
                          <textarea className="w-full border rounded-lg p-2 text-sm" rows={2} value={v.description} onChange={(e) => handleAboutValueChange(i, "description", e.target.value)} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- SERVICES TAB --- */}
            {activeTab === "services" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="grid gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Lencana (Badge)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.services.badge} onChange={(e) => handleServicesChange("badge", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Utama</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.services.title} onChange={(e) => handleServicesChange("title", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Deskripsi Singkat</label>
                    <textarea className="w-full border rounded-lg p-2.5" rows={2} value={formData.services.description} onChange={(e) => handleServicesChange("description", e.target.value)} />
                  </div>
                  <div className="border-t pt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Daftar Layanan</label>
                    <div className="space-y-4">
                      {formData.services.items.map((svc, i) => (
                        <div key={i} className="p-4 bg-gray-50 border rounded-lg">
                          <input type="text" className="w-full border rounded-lg p-2 mb-2 font-semibold" value={svc.title} onChange={(e) => handleServiceItemChange(i, "title", e.target.value)} />
                          <textarea className="w-full border rounded-lg p-2 text-sm" rows={3} value={svc.description} onChange={(e) => handleServiceItemChange(i, "description", e.target.value)} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- WHY US TAB --- */}
            {activeTab === "whyUs" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="grid gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Lencana (Badge)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.whyUs.badge} onChange={(e) => handleWhyUsChange("badge", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Utama</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.whyUs.title} onChange={(e) => handleWhyUsChange("title", e.target.value)} />
                  </div>
                  <div className="border-t pt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Daftar Keunggulan</label>
                    <div className="space-y-4">
                      {formData.whyUs.items.map((item, i) => (
                        <div key={i} className="p-4 bg-gray-50 border rounded-lg">
                          <input type="text" className="w-full border rounded-lg p-2 mb-2 font-semibold" value={item.title} onChange={(e) => handleWhyUsItemChange(i, "title", e.target.value)} />
                          <textarea className="w-full border rounded-lg p-2 text-sm" rows={2} value={item.description} onChange={(e) => handleWhyUsItemChange(i, "description", e.target.value)} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- STATS TAB --- */}
            {activeTab === "stats" && (
              <div className="space-y-6 animate-in fade-in">
                <div className="grid gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Lencana (Badge)</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.stats.badge} onChange={(e) => handleStatsChange("badge", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Judul Utama</label>
                    <input type="text" className="w-full border rounded-lg p-2.5" value={formData.stats.title} onChange={(e) => handleStatsChange("title", e.target.value)} />
                  </div>
                  <div className="border-t pt-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Data Statistik</label>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {formData.stats.items.map((item, i) => (
                        <div key={i} className="p-4 bg-gray-50 border rounded-lg">
                          <label className="text-xs font-semibold text-gray-500 uppercase">Angka (Hanya Angka)</label>
                          <input type="number" className="w-full border rounded-lg p-2 mb-3 mt-1 text-lg font-bold" value={item.target} onChange={(e) => handleStatItemChange(i, "target", Number(e.target.value))} />
                          <label className="text-xs font-semibold text-gray-500 uppercase">Keterangan Label</label>
                          <input type="text" className="w-full border rounded-lg p-2 mt-1 text-sm" value={item.label} onChange={(e) => handleStatItemChange(i, "label", e.target.value)} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- CONTACT & NAV TAB --- */}
            {activeTab === "contact" && (
              <div className="space-y-8 animate-in fade-in">
                <div>
                  <h3 className="text-lg font-semibold border-b pb-2 mb-4 text-gray-800">Informasi Kontak (Footer)</h3>
                  <div className="grid gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Alamat Kantor</label>
                      <input type="text" className="w-full border rounded-lg p-2.5" value={formData.contact.address} onChange={(e) => handleContactChange("address", e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Nomor Telepon / WA</label>
                        <input type="text" className="w-full border rounded-lg p-2.5" value={formData.contact.phone} onChange={(e) => handleContactChange("phone", e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Alamat Email</label>
                        <input type="text" className="w-full border rounded-lg p-2.5" value={formData.contact.email} onChange={(e) => handleContactChange("email", e.target.value)} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Deskripsi Pendek Footer</label>
                      <textarea className="w-full border rounded-lg p-2.5" rows={2} value={formData.contact.description} onChange={(e) => handleContactChange("description", e.target.value)} />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold border-b pb-2 mb-4 text-gray-800">Label Navigasi Utama</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Nav: Beranda</label>
                      <input type="text" className="w-full border rounded-lg p-2.5" value={formData.nav.home} onChange={(e) => handleNavChange("home", e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Nav: Tentang Kami</label>
                      <input type="text" className="w-full border rounded-lg p-2.5" value={formData.nav.about} onChange={(e) => handleNavChange("about", e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Nav: Layanan</label>
                      <input type="text" className="w-full border rounded-lg p-2.5" value={formData.nav.services} onChange={(e) => handleNavChange("services", e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Nav: Mengapa Kami</label>
                      <input type="text" className="w-full border rounded-lg p-2.5" value={formData.nav.whyUs} onChange={(e) => handleNavChange("whyUs", e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Nav: Kontak</label>
                      <input type="text" className="w-full border rounded-lg p-2.5" value={formData.nav.contact} onChange={(e) => handleNavChange("contact", e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tombol Simpan Global */}
            <div className="pt-6 border-t mt-8 flex justify-end sticky bottom-0 bg-white/80 backdrop-blur-sm py-4">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 bg-electric text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-electric/20 hover:bg-electric-light transition-all disabled:opacity-70 hover:-translate-y-0.5"
              >
                <Save className="w-5 h-5" />
                {loading ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
