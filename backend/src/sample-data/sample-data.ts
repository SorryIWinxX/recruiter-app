/** Invented people and companies, copied from the brief. */
export const sampleData = {
  recruiters: [
    { id: 'r1', name: 'Dana' },
    { id: 'r2', name: 'Omar' },
  ],
  clients: [
    { id: 'c1', name: 'Example Dental' },
    { id: 'c2', name: 'Example Roofing' },
    { id: 'c3', name: 'Example Software' },
  ],
  openings: [
    { id: 'o1', clientId: 'c1', status: 'open', title: 'Customer Support Agent' },
    { id: 'o2', clientId: 'c1', status: 'open', title: 'Office Assistant' },
    { id: 'o3', clientId: 'c2', status: 'open', title: 'Sales Representative' },
    { id: 'o4', clientId: 'c3', status: 'open', title: 'Support Engineer' },
    { id: 'o5', clientId: 'c2', status: 'closed', title: 'Bookkeeper' },
  ],
  candidates: [
    { id: 'k1', name: 'Lucia Ferro', role: 'Customer support', summary: 'Six years in phone and chat support.' },
    { id: 'k2', name: 'Tomas Quill', role: 'Customer support', summary: 'Led a support team of eight people.' },
    { id: 'k3', name: 'Naledi Stone', role: 'Support engineer', summary: '' },
    { id: 'k4', name: 'Ivan Marsh', role: 'Sales', summary: 'Four years selling home services.' },
    { id: 'k5', name: 'Carla Nube', role: 'Support engineer', summary: 'Supports web apps and writes SQL.' },
    { id: 'k6', name: 'Peter Vale', role: 'Sales and support', summary: 'Worked in both sales and support.' },
  ],
  applications: [
    { id: 'a1', candidateId: 'k2', openingId: 'o1', status: 'presented' },
    { id: 'a2', candidateId: 'k4', openingId: 'o3', status: 'draft' },
    { id: 'a3', candidateId: 'k5', openingId: 'o4', status: 'withdrawn' },
    { id: 'a4', candidateId: 'k6', openingId: 'o1', status: 'draft' },
    { id: 'a5', candidateId: 'k6', openingId: 'o3', status: 'draft' },
  ],
} as const;
