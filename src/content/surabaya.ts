// Halaman lokal "Konsultan Lingkungan Surabaya" (/[locale]/konsultan-lingkungan-surabaya/).
// Teks Indonesia mengikuti brief digital marketing (2026-12-27); versi Inggris terjemahannya.
// Aturan brief: tanpa harga, TIDAK mengklaim kantor/proyek di Surabaya (kantor di Waru, Sidoarjo).
import type { Locale } from './site';
import type { ICONS } from './services';

export const SURABAYA_PATH = '/konsultan-lingkungan-surabaya';

type Row = { t: string; href: string; d: string };
type QA = { q: string; a: string };
type Step = { t: string; d: string };
type Sector = { t: string; d: string; icon: keyof typeof ICONS };

export type SurabayaContent = {
  metaTitle: string;
  metaDesc: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  intro: string;
  btnWa: string;
  btnQuote: string;
  waText: string;
  office: { title: string; p1: string; p2: string; badge: string; badgeSub: string; photoAlt: string };
  services: { eyebrow: string; title: string; colService: string; colFor: string; rows: Row[]; note: string };
  sectors: { eyebrow: string; title: string; list: Sector[] };
  steps: { eyebrow: string; title: string; list: Step[]; note: string };
  team: { eyebrow: string; title: string; p1: string; p2a: string; portfolio: string; p2b: string; legal: string; p2c: string; photoAlt: string };
  faq: { title: string; sub: string; cta: string; list: QA[] };
  closing: { eyebrow: string; title: string; text: string; btnWa: string; btnQuote: string };
};

const S = '/services';

const id: SurabayaContent = {
  metaTitle: 'Konsultan Lingkungan Surabaya: AMDAL, UKL-UPL, Pertek – ERI',
  metaDesc:
    'Konsultan lingkungan untuk usaha di Surabaya: AMDAL, UKL-UPL, SPPL, Pertek air limbah, SLO, dan Rintek limbah B3. Kantor di Waru, perbatasan Surabaya.',
  crumb: 'Konsultan Lingkungan Surabaya',
  eyebrow: 'KONSULTAN LINGKUNGAN · SURABAYA & SEKITARNYA',
  h1: 'Konsultan Lingkungan Surabaya',
  intro:
    'PT Enviro Resources Indonesia mendampingi pelaku usaha di Surabaya menyusun dokumen lingkungan dan mengurus persetujuannya, dari penapisan kewajiban sampai persetujuan terbit. Layanan kami mencakup AMDAL, UKL-UPL, SPPL, DELH dan DPLH, Persetujuan Teknis air limbah dan emisi, Surat Laik Operasi, serta Rincian Teknis limbah B3.',
  btnWa: 'Konsultasi via WhatsApp',
  btnQuote: 'Minta Penawaran',
  waText: 'Halo ERI, saya ingin konsultasi izin lingkungan untuk usaha di Surabaya.',
  office: {
    title: 'Kantor di Waru, di perbatasan selatan Surabaya',
    p1: 'Kantor kami berada di Jl. Tropodo Indah J-19, Waru, Sidoarjo, di perbatasan selatan Surabaya. Lokasi ini memudahkan survei lapangan, pengambilan data, dan pertemuan dengan tim Anda di Surabaya tanpa jadwal perjalanan yang panjang.',
    p2: 'Kami menangani kegiatan usaha di seluruh wilayah Surabaya, termasuk kawasan industri dan pergudangan di Rungkut, Margomulyo, Tandes, dan Benowo, serta kawasan komersial di pusat dan barat kota. Wilayah penyangga seperti Sidoarjo dan Gresik juga kami layani.',
    badge: 'Waru, Sidoarjo',
    badgeSub: 'Kantor kami',
    photoAlt: 'Tim lapangan berdiskusi saat survei lokasi',
  },
  services: {
    eyebrow: 'Layanan',
    title: 'Layanan konsultan lingkungan untuk usaha di Surabaya',
    colService: 'Layanan',
    colFor: 'Untuk kegiatan seperti apa',
    rows: [
      { t: 'AMDAL', href: `${S}/amdal-delh-dplh`, d: 'Kegiatan yang berdampak penting terhadap lingkungan' },
      { t: 'UKL-UPL dan SPPL', href: `${S}/ukl-upl-sppl`, d: 'Kegiatan yang tidak berdampak penting, atau berdampak ringan' },
      { t: 'DELH dan DPLH', href: `${S}/amdal-delh-dplh`, d: 'Usaha yang sudah berjalan tetapi belum memiliki dokumen lingkungan' },
      { t: 'Persetujuan Teknis air limbah dan emisi', href: `${S}/persetujuan-teknis-slo`, d: 'Usaha yang membuang air limbah atau emisi' },
      { t: 'Surat Laik Operasi (SLO)', href: `${S}/persetujuan-teknis-slo`, d: 'IPAL atau alat pengendali yang sudah terbangun' },
      { t: 'Rincian Teknis limbah B3', href: `${S}/rincian-teknis-limbah-b3`, d: 'Usaha yang menyimpan limbah B3' },
      { t: 'Pelaporan RKL-RPL atau UKL-UPL', href: S, d: 'Usaha yang wajib melapor berkala' },
    ],
    note: 'Jenis dokumen yang wajib dipenuhi ditetapkan melalui penapisan berdasarkan KBLI, kapasitas, luas lahan atau bangunan, dan lokasi kegiatan. Instansi penerbit persetujuan mengikuti kewenangannya: dinas lingkungan hidup kota, Dinas Lingkungan Hidup Provinsi Jawa Timur, atau kementerian.',
  },
  sectors: {
    eyebrow: 'Sektor',
    title: 'Usaha di Surabaya yang biasa membutuhkan konsultan lingkungan',
    list: [
      { t: 'Industri manufaktur dan pergudangan', d: 'Usaha baru, perluasan kapasitas, atau perubahan proses yang mengubah kewajiban dokumen.', icon: 'build' },
      { t: 'Hotel, restoran, dan usaha pangan', d: 'Bangunan komersial dengan air limbah domestik dan dapur skala besar.', icon: 'droplet' },
      { t: 'Rumah sakit dan layanan kesehatan', d: 'Fasilitas dengan air limbah medis dan limbah B3.', icon: 'shield' },
      { t: 'Perumahan, perkantoran, dan kawasan', d: 'Pengembang yang membutuhkan persetujuan lingkungan sebagai prasyarat perizinan berusaha.', icon: 'layers' },
      { t: 'Usaha kecil dan menengah', d: 'Usaha yang perlu memastikan apakah cukup dengan SPPL atau wajib UKL-UPL.', icon: 'clipboard' },
    ],
  },
  steps: {
    eyebrow: 'Alur kerja',
    title: 'Lima tahap pendampingan, dari penapisan sampai persetujuan terbit',
    list: [
      { t: 'Penapisan', d: 'Menentukan jenis dokumen yang wajib, instansi yang berwenang, data yang dibutuhkan, dan ruang lingkup pekerjaan.' },
      { t: 'Survei dan pengumpulan data', d: 'Memeriksa kondisi lokasi di Surabaya serta dokumen pendukung yang sudah ada.' },
      { t: 'Penyusunan dan kajian teknis', d: 'Mengolah data menjadi dokumen dan rekomendasi pengelolaan.' },
      { t: 'Pembahasan dan perbaikan', d: 'Mendampingi verifikasi, rapat pembahasan, dan revisi dari instansi.' },
      { t: 'Persetujuan dan tindak lanjut', d: 'Menyerahkan persetujuan yang terbit beserta rencana pemenuhan kewajiban setelahnya.' },
    ],
    note: 'Lama setiap tahap mengikuti kelengkapan data dan jadwal instansi berwenang. Perkiraan waktu kami sampaikan setelah penapisan.',
  },
  team: {
    eyebrow: 'Dokumen sampai IPAL',
    title: 'Satu tim untuk dokumen, persetujuan teknis, dan prasarana IPAL',
    p1: 'Banyak pengajuan tertahan karena hasil uji air limbah belum memenuhi baku mutu. ERI menangani dokumen lingkungan sekaligus perencanaan dan konstruksi prasarana IPAL, sehingga rekomendasi di dokumen dan kondisi di lapangan dikerjakan oleh tim yang sama.',
    p2a: 'Kami telah mendampingi perusahaan manufaktur di Jawa Timur, Jawa Tengah, dan Bali. Contoh pekerjaan dapat dilihat di halaman ',
    portfolio: 'portofolio',
    p2b: ', dan legalitas perusahaan di halaman ',
    legal: 'legalitas',
    p2c: '.',
    photoAlt: 'Foto udara instalasi pengolahan air limbah',
  },
  faq: {
    title: 'Pertanyaan seputar konsultan lingkungan di Surabaya',
    sub: 'Belum terjawab? Tanyakan langsung ke tim kami.',
    cta: 'Tanya via WhatsApp',
    list: [
      { q: 'Apakah ERI punya kantor di Surabaya?', a: 'Kantor kami berada di Waru, Sidoarjo, di perbatasan selatan Surabaya. Survei dan pertemuan di lokasi usaha Anda di Surabaya kami jadwalkan langsung dari kantor ini.' },
      { q: 'Usaha saya di Surabaya wajib AMDAL, UKL-UPL, atau SPPL?', a: 'Jawabannya ditentukan lewat penapisan berdasarkan KBLI, kapasitas, luas lahan atau bangunan, dan lokasi kegiatan. Kirim data dasar usaha Anda, dan kami sampaikan jenis dokumen yang wajib beserta alasannya.' },
      { q: 'Ke instansi mana dokumen lingkungan di Surabaya diajukan?', a: 'Bergantung pada kewenangannya: dinas lingkungan hidup kota, Dinas Lingkungan Hidup Provinsi Jawa Timur, atau kementerian. Kewenangan itu kami pastikan pada tahap penapisan agar pengajuan tidak salah alamat.' },
      { q: 'Usaha saya sudah beroperasi tetapi belum punya dokumen lingkungan. Apa yang harus dilakukan?', a: 'Usaha yang sudah berjalan umumnya dipenuhi melalui DELH atau DPLH. Kami memeriksa kondisi eksisting, menentukan dokumen yang sesuai, dan mendampingi prosesnya sampai selesai.' },
      { q: 'Apakah ERI juga menangani IPAL jika hasil uji air limbah belum memenuhi baku mutu?', a: 'Ya. Selain dokumen dan Persetujuan Teknis, kami merencanakan dan membangun prasarana IPAL domestik maupun industri, lalu mendampingi pengurusan Surat Laik Operasinya.' },
    ],
  },
  closing: {
    eyebrow: 'Kontak',
    title: 'Diskusikan kebutuhan izin lingkungan usaha Anda di Surabaya',
    text: 'Kirim nama usaha, lokasi, dan gambaran kegiatan melalui WhatsApp. Tim kami melakukan penapisan awal, lalu menyampaikan lingkup pekerjaan dan penawaran.',
    btnWa: 'Tanya via WhatsApp',
    btnQuote: 'Minta Penawaran',
  },
};

const en: SurabayaContent = {
  metaTitle: 'Environmental Consultant Surabaya: AMDAL, UKL-UPL, Pertek – ERI',
  metaDesc:
    'Environmental consultant for businesses in Surabaya: AMDAL, UKL-UPL, SPPL, wastewater technical approval, SLO, and B3 waste technical details. Office in Waru, on the Surabaya border.',
  crumb: 'Environmental Consultant Surabaya',
  eyebrow: 'ENVIRONMENTAL CONSULTANT · SURABAYA & SURROUNDINGS',
  h1: 'Environmental Consultant in Surabaya',
  intro:
    'PT Enviro Resources Indonesia helps businesses in Surabaya prepare environmental documents and obtain their approvals, from screening the obligations to the approval being issued. Our services cover AMDAL, UKL-UPL, SPPL, DELH and DPLH, technical approvals for wastewater and emissions, the Operational Worthiness Certificate (SLO), and technical details for B3 (hazardous) waste.',
  btnWa: 'Consult via WhatsApp',
  btnQuote: 'Request a Quote',
  waText: 'Hello ERI, I would like to consult about environmental permits for a business in Surabaya.',
  office: {
    title: 'Office in Waru, on the southern border of Surabaya',
    p1: 'Our office is at Jl. Tropodo Indah J-19, Waru, Sidoarjo, on the southern border of Surabaya. This location makes site surveys, data collection, and meetings with your team in Surabaya easy, without long travel schedules.',
    p2: 'We handle business activities throughout Surabaya, including the industrial and warehousing areas of Rungkut, Margomulyo, Tandes, and Benowo, as well as commercial areas in the city centre and west. We also serve the neighbouring areas of Sidoarjo and Gresik.',
    badge: 'Waru, Sidoarjo',
    badgeSub: 'Our office',
    photoAlt: 'Field team discussing during a site survey',
  },
  services: {
    eyebrow: 'Services',
    title: 'Environmental consulting services for businesses in Surabaya',
    colService: 'Service',
    colFor: 'For which activities',
    rows: [
      { t: 'AMDAL', href: `${S}/amdal-delh-dplh`, d: 'Activities with a significant environmental impact' },
      { t: 'UKL-UPL and SPPL', href: `${S}/ukl-upl-sppl`, d: 'Activities without a significant impact, or with a minor impact' },
      { t: 'DELH and DPLH', href: `${S}/amdal-delh-dplh`, d: 'Businesses already operating without an environmental document' },
      { t: 'Technical approval for wastewater and emissions', href: `${S}/persetujuan-teknis-slo`, d: 'Businesses that discharge wastewater or emissions' },
      { t: 'Operational Worthiness Certificate (SLO)', href: `${S}/persetujuan-teknis-slo`, d: 'WWTPs or control equipment that are already built' },
      { t: 'B3 waste technical details (Rintek)', href: `${S}/rincian-teknis-limbah-b3`, d: 'Businesses that store B3 (hazardous) waste' },
      { t: 'RKL-RPL or UKL-UPL reporting', href: S, d: 'Businesses required to report periodically' },
    ],
    note: 'The required document is determined through screening based on the KBLI business classification, capacity, land or building area, and location of the activity. The approving authority depends on jurisdiction: the city environmental agency, the East Java Provincial Environmental Agency, or the ministry.',
  },
  sectors: {
    eyebrow: 'Sectors',
    title: 'Businesses in Surabaya that commonly need an environmental consultant',
    list: [
      { t: 'Manufacturing and warehousing', d: 'New businesses, capacity expansions, or process changes that alter document obligations.', icon: 'build' },
      { t: 'Hotels, restaurants, and food businesses', d: 'Commercial buildings with domestic wastewater and large-scale kitchens.', icon: 'droplet' },
      { t: 'Hospitals and healthcare', d: 'Facilities with medical wastewater and B3 waste.', icon: 'shield' },
      { t: 'Housing, offices, and estates', d: 'Developers who need an environmental approval as a prerequisite for business licensing.', icon: 'layers' },
      { t: 'Small and medium businesses', d: 'Businesses that need to confirm whether an SPPL is enough or a UKL-UPL is required.', icon: 'clipboard' },
    ],
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Five stages of support, from screening to approval',
    list: [
      { t: 'Screening', d: 'Determining the required document, the competent authority, the data needed, and the scope of work.' },
      { t: 'Survey and data collection', d: 'Checking site conditions in Surabaya and any existing supporting documents.' },
      { t: 'Preparation and technical study', d: 'Turning the data into documents and management recommendations.' },
      { t: 'Review and revision', d: 'Supporting verification, review meetings, and revisions requested by the authority.' },
      { t: 'Approval and follow-up', d: 'Handing over the issued approval together with a plan to meet the obligations that follow.' },
    ],
    note: 'The length of each stage depends on how complete the data is and on the authority’s schedule. We give a time estimate after screening.',
  },
  team: {
    eyebrow: 'From documents to WWTP',
    title: 'One team for documents, technical approvals, and WWTP infrastructure',
    p1: 'Many applications stall because wastewater test results do not yet meet the quality standard. ERI handles environmental documents as well as the planning and construction of WWTP infrastructure, so the recommendations in the document and the conditions on site are handled by the same team.',
    p2a: 'We have supported manufacturers in East Java, Central Java, and Bali. Examples of our work are on the ',
    portfolio: 'portfolio',
    p2b: ' page, and the company’s legal documents are on the ',
    legal: 'legal',
    p2c: ' page.',
    photoAlt: 'Aerial view of a wastewater treatment plant',
  },
  faq: {
    title: 'Questions about environmental consultants in Surabaya',
    sub: 'Still have questions? Ask our team directly.',
    cta: 'Ask via WhatsApp',
    list: [
      { q: 'Does ERI have an office in Surabaya?', a: 'Our office is in Waru, Sidoarjo, on the southern border of Surabaya. Surveys and meetings at your business location in Surabaya are scheduled directly from this office.' },
      { q: 'Does my business in Surabaya need an AMDAL, UKL-UPL, or SPPL?', a: 'This is determined through screening based on the KBLI classification, capacity, land or building area, and location of the activity. Send us your basic business data and we will tell you which document is required and why.' },
      { q: 'Which authority are environmental documents in Surabaya submitted to?', a: 'It depends on jurisdiction: the city environmental agency, the East Java Provincial Environmental Agency, or the ministry. We confirm the jurisdiction during screening so the application goes to the right place.' },
      { q: 'My business is already operating but has no environmental document. What should I do?', a: 'Businesses that are already running generally comply through a DELH or DPLH. We check existing conditions, determine the right document, and support the process until it is complete.' },
      { q: 'Does ERI also handle the WWTP if wastewater test results do not meet the quality standard?', a: 'Yes. Besides documents and technical approvals, we plan and build domestic and industrial WWTP infrastructure, then support the SLO application.' },
    ],
  },
  closing: {
    eyebrow: 'Contact',
    title: 'Discuss your business’s environmental permit needs in Surabaya',
    text: 'Send your business name, location, and an outline of the activity via WhatsApp. Our team will do an initial screening, then share the scope of work and a quote.',
    btnWa: 'Ask via WhatsApp',
    btnQuote: 'Request a Quote',
  },
};

export function getSurabaya(locale: Locale): SurabayaContent {
  return locale === 'en' ? en : id;
}
