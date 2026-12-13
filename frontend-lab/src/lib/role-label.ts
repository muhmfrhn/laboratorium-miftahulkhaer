import type { Role } from '../types/auth'

// Nama role "teknisi" tetap dipakai di API/otorisasi; label ini hanya untuk tampilan.
const LABELS: Record<Role, string> = {
  teknisi: 'Admin',
  guru: 'Guru',
  siswa: 'Siswa',
}

export function roleLabel(role: Role): string {
  return LABELS[role] ?? role
}
