// Every word on the page, in English (en) and Indonesian (id).
// Facts come from the CV (Dec 2026) and the project READMEs on GitHub.

export const profile = {
  name: 'Nicodemus Benaya Tobing',
  short: 'Nicodemus Tobing',
  github: 'https://github.com/nicodemusbenaya',
  linkedin: 'https://linkedin.com/in/nicodemustobing',
  email: 'mailto:tobingnicodemus@gmail.com',
  cv: '/nicodemus-benaya-tobing-cv.pdf',
}

export const t = {
  en: {
    nav: { pln: 'PLN', projects: 'Projects', experience: 'Experience', tools: 'Tools' },
    title: 'Data and AI engineer in Jakarta',
    cv: 'Download CV',
    skip: 'Skip to content',
    langLabel: 'Language',
    hero: {
      notice: 'Data and AI engineer in Jakarta, intern at PT PLN (Persero) UPS',
      hi: 'Hi, I’m Nicodemus.',
      h1: 'I turn messy data into tools people use.',
      mascot: 'A cheerful 3D robot made of database discs, with a plug for a tail, holding a small bar chart',
      lead: 'I build pipelines, models and web apps from operational data. At PLN UPS my tools run facility inspections and match staff competencies to 72 SKKNI and SKTTK units.',
      secondary: 'See the projects',
    },
    app: {
      title: 'Competency matching',
      search: 'Competency',
      query: 'Maintain medium-voltage distribution substations',
      cols: ['SKKNI / SKTTK unit', 'Score', 'Result'],
      strong: 'Strong',
      partial: 'Review',
      none: 'No match',
      dims: ['Elements', 'Performance criteria', 'Scope'],
      reviewer: 'Sent to the assessor',
      model: 'multilingual E5 + Qwen 2.5 on Ollama',
      sample: 'Sample rows for illustration, not PLN data.',
    },
    pln: {
      h2: 'Two tools in daily use at PLN UPS.',
      muted: 'Built during my internship.',
      hygiene: {
        h3: 'QR inspections for facility cleaning',
        body: 'Officers scan a room, tick 62 checklist items and attach photo evidence. Supervisors and admins get dashboards, Excel exports and a NAS backup.',
        facts: ['62 checklist items', '4 facility templates', '3 roles'],
        live: 'Open the live app',
      },
      matching: {
        h3: 'AI matching for certification planning',
        body: 'Ranks PLN competencies against SKKNI and SKTTK units with embeddings and a local LLM, then hands borderline scores to a human reviewer.',
        facts: ['72 standard units', 'Score 0 to 100', 'Runs offline'],
        note: 'The division manager used its matching output.',
      },
      code: 'Read the code',
    },
    projects: {
      h2: 'Data and machine learning projects.',
      muted: 'Built at Telkom University and COMPFEST.',
      live: 'Open the demo',
      code: 'Read the code',
    },
    experience: {
      h2: 'Experience and certifications',
    },
    tools: {
      h2: 'Tools I work with',
      more: 'Smaller projects',
    },
    close: {
      thanks: 'Thanks for stopping by!',
      line: 'Open to data and AI internships and junior roles.',
      email: 'Email me',
      legal: 'Product names and logos are trademarks of their owners.',
    },
  },
  id: {
    nav: { pln: 'PLN', projects: 'Proyek', experience: 'Pengalaman', tools: 'Perkakas' },
    title: 'Data dan AI engineer di Jakarta',
    cv: 'Unduh CV',
    skip: 'Langsung ke isi',
    langLabel: 'Bahasa',
    hero: {
      notice: 'Data dan AI engineer di Jakarta, magang di PT PLN (Persero) UPS',
      hi: 'Halo, saya Nicodemus.',
      h1: 'Saya mengubah data berantakan jadi alat yang dipakai orang.',
      mascot: 'Robot 3D ceria dari tumpukan cakram database, berekor colokan listrik, membawa diagram batang kecil',
      lead: 'Saya membangun pipeline, model, dan aplikasi web dari data operasional. Di PLN UPS, alat buatan saya menjalankan inspeksi fasilitas dan mencocokkan kompetensi pegawai dengan 72 unit SKKNI dan SKTTK.',
      secondary: 'Lihat proyeknya',
    },
    app: {
      title: 'Pencocokan kompetensi',
      search: 'Kompetensi',
      query: 'Memelihara gardu distribusi tegangan menengah',
      cols: ['Unit SKKNI / SKTTK', 'Skor', 'Hasil'],
      strong: 'Kuat',
      partial: 'Review',
      none: 'Tidak cocok',
      dims: ['Elemen', 'KUK', 'Batasan variabel'],
      reviewer: 'Dikirim ke asesor',
      model: 'multilingual E5 + Qwen 2.5 di Ollama',
      sample: 'Baris contoh untuk ilustrasi, bukan data PLN.',
    },
    pln: {
      h2: 'Dua alat yang dipakai setiap hari di PLN UPS.',
      muted: 'Dibangun selama magang.',
      hygiene: {
        h3: 'Inspeksi kebersihan fasilitas lewat QR',
        body: 'Petugas memindai ruangan, mengisi 62 butir checklist, dan melampirkan foto bukti. Supervisor dan admin mendapat dashboard, ekspor Excel, dan cadangan ke NAS.',
        facts: ['62 butir checklist', '4 templat fasilitas', '3 peran'],
        live: 'Buka aplikasinya',
      },
      matching: {
        h3: 'Pencocokan AI untuk rencana sertifikasi',
        body: 'Memeringkat kompetensi PLN terhadap unit SKKNI dan SKTTK dengan embedding dan LLM lokal, lalu menyerahkan skor tanggung ke reviewer manusia.',
        facts: ['72 unit standar', 'Skor 0 sampai 100', 'Berjalan offline'],
        note: 'Manajer divisi memakai hasil pencocokannya.',
      },
      code: 'Baca kodenya',
    },
    projects: {
      h2: 'Proyek data dan machine learning.',
      muted: 'Dikerjakan di Telkom University dan COMPFEST.',
      live: 'Buka demonya',
      code: 'Baca kodenya',
    },
    experience: {
      h2: 'Pengalaman dan sertifikasi',
    },
    tools: {
      h2: 'Perkakas yang saya pakai',
      more: 'Proyek kecil lainnya',
    },
    close: {
      thanks: 'Makasih sudah mampir!',
      line: 'Terbuka untuk magang dan posisi junior di bidang data dan AI.',
      email: 'Kirim email',
      legal: 'Nama produk dan logo adalah merek dagang pemiliknya.',
    },
  },
}

export const plnLinks = {
  hygieneLive: 'https://monitoring-kebersihan-pln-ups.vercel.app',
  hygieneRepo: 'https://github.com/nicodemusbenaya/monitoring-kebersihan-pln-ups',
  matchingRepo: 'https://github.com/nicodemusbenaya/mvp-ai-kompetensi-pln',
}

export const projects = [
  {
    id: 'infratrack',
    scene: 'infratrack',
    color: '#bcd9ff',
    live: 'https://infra-track-iota.vercel.app',
    repo: 'https://github.com/nicodemusbenaya/InfraTrack-CC',
    stack: 'React · Supabase · Roboflow',
    en: { title: 'Road damage reports with severity grading', body: 'Citizens pin damaged roads on a map and a vision model grades each photo at 99.1% mAP. I built the Supabase backend and the PDF and Excel exports.' },
    id: { title: 'Laporan jalan rusak dengan penilaian tingkat kerusakan', body: 'Warga menandai jalan rusak di peta dan model visi menilai tiap foto dengan mAP 99,1%. Saya membangun backend Supabase serta ekspor PDF dan Excel.' },
  },
  {
    id: 'karhutla',
    scene: 'karhutla',
    color: '#ffc4b8',
    live: 'https://sentimen-karhutla.streamlit.app',
    repo: 'https://github.com/nicodemusbenaya/karhutla-sentiment',
    stack: 'PyTorch · IndoBERT · Streamlit',
    en: { title: 'Sentiment on forest fire comments', body: 'A 0.47M-parameter BiLSTM reached 0.82 F1 against IndoBERT’s 0.80, so the web app runs on a laptop CPU. I led the five-person team.' },
    id: { title: 'Sentimen komentar tentang karhutla', body: 'BiLSTM dengan 0,47 juta parameter mencapai F1 0,82, di atas IndoBERT 0,80, sehingga aplikasinya cukup berjalan di CPU laptop. Saya memimpin tim lima orang.' },
  },
  {
    id: 'nyc',
    scene: 'taxi',
    color: '#17276b',
    dark: true,
    repo: 'https://github.com/nicodemusbenaya/Tugas-Big-Data-2',
    stack: 'Databricks · PySpark · MLflow',
    en: { title: 'Lakehouse for NYC taxi trips', body: 'Bronze, silver and gold tables on Databricks feed an hourly pickup dashboard and a trip duration model tracked in MLflow.' },
    id: { title: 'Lakehouse untuk perjalanan taksi NYC', body: 'Tabel bronze, silver, dan gold di Databricks menjadi sumber dashboard penjemputan per jam dan model durasi perjalanan yang dicatat di MLflow.' },
  },
  {
    id: 'compfest',
    scene: 'power',
    color: '#ffdc73',
    repo: 'https://github.com/nicodemusbenaya/Electricity-Consumption-Prediction-Dashboard-COMPFEST-17',
    stack: 'XGBoost · FastAPI · React',
    en: { title: 'Electricity demand forecast for Jakarta', body: 'Six regression models compared with five-fold cross-validation; the best one serves 15-day predictions from Open-Meteo weather.' },
    id: { title: 'Prakiraan konsumsi listrik Jakarta', body: 'Enam model regresi dibandingkan dengan validasi silang lima lipatan; model terbaik menyajikan prediksi 15 hari dari cuaca Open-Meteo.' },
  },
]

export const smallProjects = [
  {
    repo: 'https://github.com/nicodemusbenaya/Tubes-Datmin',
    en: 'Spotify popularity: 1,556 tracks, 71% accuracy, AUC 0.79',
    id: 'Popularitas Spotify: 1.556 lagu, akurasi 71%, AUC 0,79',
  },
  {
    repo: 'https://github.com/nicodemusbenaya/Tubes-UI-Lanjut',
    en: 'GroupMatch: team matchmaking in Vue 3 with live chat',
    id: 'GroupMatch: pencarian tim di Vue 3 dengan chat langsung',
  },
  {
    repo: 'https://github.com/nicodemusbenaya/tubes-DWBI',
    en: 'Data warehouse and BI course project',
    id: 'Proyek mata kuliah data warehouse dan BI',
  },
]

export const roles = {
  en: [
    { title: 'Intern, Quality, Performance, Finance & General Affairs', org: 'PT PLN (Persero) UPS', period: 'Jul 2026 to now', text: 'Validated certificate records across the HXMS and CERMAT databases and built the two tools above.' },
    { title: 'Database & Data Warehouse Teaching Assistant', org: 'Telkom University Jakarta', period: 'Feb to Nov 2025', text: 'Taught SQL, Pentaho ETL and star schemas to classes of 35 to 40 and graded their projects.' },
    { title: 'Bachelor of Information Systems, GPA 3.87', org: 'Telkom University Jakarta', period: 'Expected 2027', text: '' },
  ],
  id: [
    { title: 'Magang, Mutu, Kinerja, Keuangan & Umum', org: 'PT PLN (Persero) UPS', period: 'Jul 2026 sampai sekarang', text: 'Memvalidasi data sertifikat di basis data HXMS dan CERMAT dan membangun dua alat di atas.' },
    { title: 'Asisten Praktikum Basis Data & Data Warehouse', org: 'Telkom University Jakarta', period: 'Feb sampai Nov 2025', text: 'Mengajar SQL, ETL Pentaho, dan star schema di kelas berisi 35 sampai 40 mahasiswa serta menilai proyek mereka.' },
    { title: 'S1 Sistem Informasi, IPK 3,87', org: 'Telkom University Jakarta', period: 'Lulus 2027', text: '' },
  ],
}

export const certs = [
  ['BNSP Data Analyst', 'BNSP'],
  ['TOEIC Listening & Reading', '930 / 990'],
  ['SAP01', '85.71%'],
  ['SAP SCM500', '90%'],
]

// Real brand icons from Simple Icons, in their own colours.
export const tools = [
  ['Python', 'python', '#3776AB'],
  ['pandas', 'pandas', '#150458'],
  ['scikit-learn', 'scikitlearn', '#F7931E'],
  ['PyTorch', 'pytorch', '#EE4C2C'],
  ['Ollama', 'ollama', '#000000'],
  ['MLflow', 'mlflow', '#0194E2'],
  ['Databricks', 'databricks', '#FF3621'],
  ['Apache Spark', 'apachespark', '#E25A1C'],
  ['PostgreSQL', 'postgresql', '#4169E1'],
  ['Supabase', 'supabase', '#3FCF8E'],
  ['FastAPI', 'fastapi', '#009688'],
  ['React', 'react', '#149ECA'],
  ['Next.js', 'nextdotjs', '#000000'],
  ['Vue.js', 'vuedotjs', '#4FC08D'],
  ['TypeScript', 'typescript', '#3178C6'],
  ['Apps Script', 'googleappsscript', '#4285F4'],
  ['Docker', 'docker', '#1D63ED'],
  ['Google Cloud', 'googlecloud', '#4285F4'],
]
