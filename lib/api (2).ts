// lib/api.ts
import { Mahasiswa } from "@/types/mahasiswa";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export async function getMahasiswas(): Promise<Mahasiswa[]> {
  const res = await fetch(`${BASE_URL}/mahasiswas`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Gagal mengambil data, status: ${res.status}`);
  }

  const data = await res.json();
  console.log("RESPON /mahasiswas =>", data);

  if (Array.isArray(data)) return data as Mahasiswa[];
  if (Array.isArray((data as any).data)) return (data as any).data as Mahasiswa[];
  if (Array.isArray((data as any).mahasiswas))
    return (data as any).mahasiswas as Mahasiswa[];

  throw new Error("Format respons API /mahasiswas tidak sesuai (bukan array).");
}

export interface CreateMahasiswaPayload {
  nim: string;
  nama: string;
  program_studi: string;
  angkatan: number;
}

export async function createMahasiswa(
  payload: CreateMahasiswaPayload
): Promise<Mahasiswa> {
  const res = await fetch(`${BASE_URL}/mahasiswas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gagal menambah mahasiswa: ${res.status} – ${text}`);
  }

  const data = await res.json();
  return data as Mahasiswa;
}

export async function updateMahasiswa(
  id: number,
  payload: CreateMahasiswaPayload
): Promise<void> {
  const res = await fetch(`${BASE_URL}/mahasiswas/${id}`, {
    method: "PUT", // ganti ke "PATCH" kalau di Go kamu pakai PATCH
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gagal mengubah mahasiswa: ${res.status} – ${text}`);
  }
}

export async function deleteMahasiswa(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/mahasiswas/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gagal menghapus mahasiswa: ${res.status} – ${text}`);
  }
}
