import { GoogleGenAI } from "@google/genai";
import { GenerationRequest, DocType, SupervisionType } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDocument = async (request: GenerationRequest): Promise<string> => {
  const { config, docType, supervisionType, contextText, files } = request;

  const modelName = 'gemini-3-flash-preview';

  // Construct the prompt
  const systemInstruction = `
    Anda adalah Asisten Digital Supervisi Sekolah SMP yang profesional dan formal.
    Tugas anda adalah membuat dokumen resmi sekolah SMPN.
    
    Profil Sekolah:
    - Nama Sekolah: ${config.schoolName}
    - Kepala Sekolah: ${config.principalName}
    - NIP: ${config.nip}
    - Tahun Pelajaran: ${config.year}
    - Semester: ${config.semester}

    Aturan Penulisan:
    1. Gunakan Bahasa Indonesia baku dan formal (gaya kedinasan).
    2. Output harus berupa HTML raw (tanpa markdown code blocks seperti \`\`\`html).
    3. Struktur dokumen harus lengkap:
       - KOP (Judul Besar)
       - Pendahuluan (Latar Belakang, Tujuan, Manfaat)
       - Isi Utama (Sesuai jenis dokumen)
       - Penutup
       - Tempat Tanda Tangan (Kepala Sekolah)
    4. Gunakan elemen HTML: <h1> (Judul), <h2> (Bab), <p> (Paragraf), <table> (Tabel data), <ul>/<ol> (List).
    5. Jangan buat data fiktif jika data tidak tersedia. Gunakan placeholder [DATA_TIDAK_TERSEDIA] jika data pendukung kosong, namun usahakan menarasikan secara umum jika konteks terbatas.
  `;

  let promptSpecifics = "";

  if (docType === DocType.PROGRAM) {
    promptSpecifics = `Buatlah "PROGRAM SUPERVISI ${supervisionType.toUpperCase()}". 
    Isi harus mencakup: Jadwal rencana, Aspek yang disupervisi, Instrumen yang digunakan, dan Tim Supervisor.
    PENTING: Gunakan data dari file yang diupload (khususnya file Jadwal) untuk menyusun tabel jadwal rencana kegiatan.`;
  } else if (docType === DocType.LAPORAN) {
    promptSpecifics = `Buatlah "LAPORAN HASIL SUPERVISI ${supervisionType.toUpperCase()}".
    Isi harus mencakup: Pelaksanaan supervisi, Hasil temuan (Kuantitatif/Kualitatif), Analisis hasil, dan Kesimpulan.
    Analisis data yang diberikan untuk mengisi tabel hasil.`;
  } else if (docType === DocType.TINDAK_LANJUT) {
    promptSpecifics = `Buatlah "PROGRAM TINDAK LANJUT SUPERVISI ${supervisionType.toUpperCase()}".
    Isi harus mencakup: Rekapitulasi masalah yang ditemukan, Rencana aksi tindak lanjut (Workshop/IHT/Pendampingan), Jadwal tindak lanjut, dan Target keberhasilan.`;
  }

  const fileDescriptions = files && files.length > 0 
    ? files.map(f => `- [${f.label}] (Nama File: ${f.name})`).join('\n')
    : 'Tidak ada file diupload.';

  const prompt = `
    ${promptSpecifics}
    
    Berikut adalah dokumen pendukung yang diupload user:
    ${fileDescriptions}
    
    Catatan Tambahan User:
    "${contextText}"
    
    Instruksi: Analisis konten file yang disertakan (jika ada) untuk mengekstrak informasi detail seperti nama, jadwal, dan data lain yang relevan untuk dimasukkan ke dalam dokumen sesuai label filenya.
    
    Hasilkan dokumen lengkap sekarang dalam format HTML saja.
  `;

  try {
    const parts: any[] = [{ text: prompt }];

    // Add all uploaded files to parts
    if (files && files.length > 0) {
      files.forEach(file => {
        parts.push({
          inlineData: {
            mimeType: file.mimeType,
            data: file.base64
          }
        });
      });
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: parts
      },
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, // Low temperature for more deterministic/formal output
      }
    });

    return response.text || "<p>Gagal menghasilkan dokumen. Silakan coba lagi.</p>";

  } catch (error) {
    console.error("Error generating document:", error);
    throw new Error("Terjadi kesalahan saat menghubungi layanan AI. Pastikan file tidak terlalu besar atau format didukung.");
  }
};