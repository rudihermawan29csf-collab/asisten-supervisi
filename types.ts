export enum DocType {
  PROGRAM = 'PROGRAM',
  LAPORAN = 'LAPORAN',
  TINDAK_LANJUT = 'TINDAK_LANJUT'
}

export enum SupervisionType {
  AKADEMIK = 'Akademik Guru',
  TENDIK = 'Tenaga Kependidikan',
  EKSTRAKURIKULER = 'Ekstrakurikuler'
}

export interface SchoolConfig {
  schoolName: string;
  principalName: string;
  nip: string;
  year: string;
  semester: string;
}

export interface UploadedFile {
  id: string;
  label: string;
  name: string;
  base64: string;
  mimeType: string;
}

export interface GenerationRequest {
  config: SchoolConfig;
  docType: DocType;
  supervisionType: SupervisionType;
  contextText: string;
  files: UploadedFile[];
}

export interface GenerationResponse {
  content: string; // HTML content
}