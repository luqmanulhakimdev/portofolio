/**
 * PROTOTYPE UNIT LH-H2 "MARSS" — BIOMECHATRONIC FELINE QUADRUPED
 * Procedural 3D Sculpted Robotic Cat, Digitigrade Quadruped Kinematics,
 * X-Ray / Exploded CAD Layers, and Component Engineering Datasheet.
 */

(() => {
  'use strict';

  const PART_ORDER = [
    'full',
    'fhead',
    'fneck',
    'ftorso',
    'fbattery',
    'fforeleg',
    'fhindleg',
    'fpaw',
    'ftail'
  ];

  const PART_REGISTRY = {
    full: {
      code: 'LH-H12 // FULL FELINE ASSEMBLY',
      shortLabel: 'LH-H12 "MARSS"',
      name: 'Prototipe Robot Kucing Quadruped "MARSS"',
      category: 'BIOMECHATRONIC FELINE · 24 ACTIVE DOF · DIGITIGRADE',
      desc: 'Prototipe robot berkaki empat (quadruped) berarsitektur anatomi felidae yang dioptimalkan untuk kelincahan tinggi, senyap, dan navigasi medan sempit. Dilengkapi tulang belakang artikulasi fleksibel, empat tungkai digitigrade torsi tinggi, telapak 4-jari bersensor tekanan, serta ekor giroskopik aktif.',
      schematic: 'feline',
      camDist: 1.82,
      camAngle: { azim: 0.85, elev: 0.18 },
      dimensions: [
        { k: 'PANJANG × LEBAR × TINGGI', v: '940 × 300 × 620 mm' },
        { k: 'MASSA TOTAL UNIT', v: '26.80 kg (Siap Operasi)' },
        { k: 'DERAJAT KEBEBASAN', v: '24 Active DOF (Quadruped)' },
        { k: 'KECEPATAN & LOMPATAN', v: '4.8 m/s · Vertikal 1.1 m' }
      ],
      materials: [
        { k: 'RANGKA UTAMA', v: 'Ti-6Al-4V Grade 5 Titanium & 7075-T6 Billet' },
        { k: 'CANGKANG ARMOR', v: 'Pearl Ceramic-PEEK & Champagne-Bronze Anodized Alloy' },
        { k: 'SISTEM PENGGERAK', v: 'Low-Noise Outrunner QDD + Tendon Ball-Screw' },
        { k: 'SUMBER ENERGI', v: '48V 1.8 kWh Solid-State Li-Si Dorsal Pack (IP67)' }
      ],
      subcomponents: [
        { n: '01', title: 'FELINE CRANIUM & OPTICS', sub: 'Dual Slit-Pupil Stereo RGB-D + Whisker Tactile', spec: '2.10 kg' },
        { n: '02', title: 'FLEXIBLE SPINE & 48V PACK', sub: 'Articulated Lumbar Truss + 1.8 kWh Solid-State', spec: '9.40 kg' },
        { n: '03', title: '4× DIGITIGRADE LIMBS', sub: '12-DOF High-Speed QDD Forelegs & Hindlegs', spec: '12.60 kg' },
        { n: '04', title: '4× TACTILE PAWS & GYRO TAIL', sub: 'Silent Elastomer 4-Toe Paws + 5-Link Active Tail', spec: '2.70 kg' }
      ]
    },

    fhead: {
      code: 'FH-01 // FELINE CRANIAL OPTICS',
      shortLabel: 'FH-01 FELINE HEAD',
      name: 'Kepala Felidae, Telinga Akustik & Kumis Taktil',
      category: 'VISI STEREOSKOPIK 270° & LOKALISASI SUARA 3D',
      desc: 'Kepala aerodinamis berproporsi kucing yang memadukan sepasang kamera stereo global-shutter ber-aperture celah vertikal (slit-pupil) untuk adaptasi cahaya ekstrem, dua daun telinga bermotor 2-DOF untuk pelacakan arah suara ultrasonik, serta 6 kumis serat optik taktil pendeteksi rintangan jarak dekat.',
      schematic: 'optics',
      camDist: 0.62,
      camAngle: { azim: 0.52, elev: 0.14 },
      dimensions: [
        { k: 'DIMENSI (P × L × T)', v: '188 × 146 × 175 mm' },
        { k: 'MASSA KOMPONEN', v: '2.10 kg (7.8% Total)' },
        { k: 'TEBAL CANGKANG', v: '2.0 mm (±0.015 mm CNC)' },
        { k: 'GERAK TELINGA', v: '2 DOF / Telinga (±65° Pan/Tilt)' }
      ],
      materials: [
        { k: 'KRANIUM & MONCONG', v: 'Al-Li 2099 Matte Pearl Ceramic-Coated Shell' },
        { k: 'POD TEMPORAL & TELINGA', v: 'Champagne-Bronze Anodized 7075-T6 Aluminum' },
        { k: 'LENSA MATA & HIDUNG', v: 'Sapphire AR Optical Lens + Silicone Thermal Nose' },
        { k: 'KUMIS SENSOR (WHISKERS)', v: '6× Flexible Carbon-Nitinol Piezo Micro-Filaments' }
      ],
      subcomponents: [
        { n: '01', title: 'DUAL SLIT-PUPIL CAMERAS', sub: 'Low-Light HDR RGB-D + Active IR Night Vision', spec: 'Ø34 × 42 mm' },
        { n: '02', title: '2× ARTICULATED ACOUSTIC EARS', sub: 'Ultrasonic 40 kHz Directional Mic Pinnae', spec: '68 × 46 × 18 mm' },
        { n: '03', title: 'TACTILE WHISKER ARRAY', sub: '6× Piezoelectric Proximity & Airflow Feelers', spec: 'Ø0.8 × 95 mm' },
        { n: '04', title: 'TEMPORAL LIDAR PODS', sub: 'Bronze-Shielded Side Depth & IMU Modules', spec: '54 × 48 × 24 mm' }
      ]
    },

    fneck: {
      code: 'FN-02 // CERVICAL TENDON NECK',
      shortLabel: 'FN-02 CERVICAL NECK',
      name: 'Leher Artikulasi 3-DOF & Tendon Hidrolik',
      category: 'STABILISASI KEPALA KECEPATAN TINGGI (3 DOF)',
      desc: 'Leher melengkung berbentuk S yang menggabungkan poros tulang leher titanium dengan tendon kabel mikro berpelindung, menjaga kamera kepala tetap stabil tanpa guncangan bahkan saat MARSS berlari sprint 4.8 m/s atau melompat.',
      schematic: 'gimbal',
      camDist: 0.58,
      camAngle: { azim: 0.85, elev: 0.14 },
      dimensions: [
        { k: 'DIMENSI (Ø × PANJANG)', v: 'Ø92 × 135 mm' },
        { k: 'MASSA KOMPONEN', v: '1.10 kg (4.1% Total)' },
        { k: 'RENTANG GERAK', v: 'Pitch ±55° · Yaw ±85° · Roll ±30°' },
        { k: 'TORSI STABILISASI', v: '22 Nm · Latensi < 1 ms' }
      ],
      materials: [
        { k: 'POROS SERVIKAL', v: 'Ti-6Al-4V Grade 5 Machined Spine Links' },
        { k: 'TENDON LEHER', v: 'PTFE-Coated Braided Stainless Steel Micro-Cables' },
        { k: 'KERAH PELINDUNG', v: 'Bronze-Anodized Aluminum Collar + Carbon Bellows' },
        { k: 'BEARING UTAMA', v: 'Hybrid Ceramic Thin-Section Crossed-Roller' }
      ],
      subcomponents: [
        { n: '01', title: 'S-CURVE TITANIUM VERTEBRAE', sub: '3-Link Articulated Cervical Column', spec: 'Ø44 × 125 mm' },
        { n: '02', title: '6× BRAIDED NECK TENDONS', sub: 'Push-Pull High-Speed Pitch/Roll Stabilization', spec: 'Ø6 × 130 mm' },
        { n: '03', title: 'BRONZE COLLAR RING', sub: 'Structural Coupling to Thoracic Carapace', spec: 'Ø96 × 24 mm' },
        { n: '04', title: 'OPTICAL COAX UMBILICAL', sub: 'High-Bandwidth Camera & LiDAR Data Bus', spec: 'Ø12 × 160 mm' }
      ]
    },

    ftorso: {
      code: 'FT-03 // ARTICULATED FELINE SPINE',
      shortLabel: 'FT-03 THORAX & SPINE',
      name: 'Torso Komputasi & Tulang Belakang Fleksibel',
      category: 'FLEKSI LUMBAR 2-DOF & KOMPUTASI AI 275 TOPS',
      desc: 'Berbeda dari quadruped kaku biasa, MARSS memiliki sendi tulang belakang lumbar aktif 2-DOF (Pitch & Yaw) yang memungkinkan punggung melengkung saat bersiap melompat dan memanjang saat berlari. Bagian dada depan memuat matriks LED telemetri dan sensor LiDAR depan.',
      schematic: 'compute',
      camDist: 0.95,
      camAngle: { azim: 0.78, elev: 0.22 },
      dimensions: [
        { k: 'DIMENSI (P × L × T)', v: '560 × 225 × 205 mm' },
        { k: 'MASSA KOMPONEN', v: '5.50 kg (20.5% Total)' },
        { k: 'FLEKSI PUNGGUNG', v: 'Pitch -22° s/d +30° · Yaw ±25°' },
        { k: 'KOMPUTASI ON-BOARD', v: '275 TOPS Edge AI + 1 kHz MPC' }
      ],
      materials: [
        { k: 'CHASSIS RIBS', v: '7075-T6 CNC Isogrid Monocoque + Carbon Truss' },
        { k: 'CARAPACE PUNGGUNG', v: 'Autoclave Pearl-White CFRP & Bronze Accent Trim' },
        { k: 'VERTEBRAE LUMBAR', v: 'Segmented Ti-6Al-4V Interlocking Dorsal Plates' },
        { k: 'PANEL DADA DEPAN', v: 'Micro-LED Matrix Telemetry + Wide-FoV Depth Sensor' }
      ],
      subcomponents: [
        { n: '01', title: 'SCAPULAR THORACIC ARMOR', sub: 'Aerodynamic Curved Front-Back Shell', spec: '310 × 225 × 2.6 mm' },
        { n: '02', title: '2-DOF LUMBAR SPINE JOINT', sub: '110 Nm Active Arching & Twisting Mechanism', spec: 'Ø118 × 145 mm' },
        { n: '03', title: 'CHEST TELEMETRY MATRIX', sub: 'Status Micro-LED Grille + Front ToF Array', spec: '76 × 58 × 14 mm' },
        { n: '04', title: 'AI COMPUTE & ETHERCAT HUB', sub: '275 TOPS NPU + 24-Channel Real-Time Bus', spec: '180 × 120 × 32 mm' }
      ]
    },

    fbattery: {
      code: 'FB-04 // DORSAL 48V SOLID-STATE PACK',
      shortLabel: 'FB-04 48V BATTERY',
      name: 'Modul Baterai Punggung Solid-State 48V',
      category: 'DAYA ARUS TINGGI HOT-SWAPPABLE · 1.8 kWh',
      desc: 'Terintegrasi rata di rongga punggung atas agar pusat massa (CoM) berada tepat di atas sumbu tumpu depan-belakang. Mampu menyuplai lonjakan arus 140A untuk manuver lompatan eksplosif dengan proteksi termal aerogel.',
      schematic: 'battery',
      camDist: 0.78,
      camAngle: { azim: 1.15, elev: 0.45 },
      dimensions: [
        { k: 'DIMENSI (P × L × T)', v: '235 × 142 × 74 mm' },
        { k: 'MASSA KOMPONEN', v: '3.90 kg (14.5% Total)' },
        { k: 'KAPASITAS & TEGANGAN', v: '1,820 Wh · 48.0 V Nominal' },
        { k: 'DURASI OPERASI', v: '02 Jam 50 Menit Trot Aktif' }
      ],
      materials: [
        { k: 'ENCLOSURE BATERAI', v: 'Magnesium AZ91D Fireproof Quick-Latch Housing' },
        { k: 'SEL ENERGI', v: '4× High-Rate Solid-State Lithium-Silicon Banks' },
        { k: 'ISOLASI TERMAL', v: 'Silica Aerogel Sheet + Aluminum Heat Spreader' },
        { k: 'BMS & KEAMANAN', v: 'Active Balancing + Instant 140A Overcurrent Cutoff' }
      ],
      subcomponents: [
        { n: '01', title: 'DORSAL QUICK-SWAP HATCH', sub: 'Flush Pearl-White Carbon Access Panel', spec: '235 × 142 × 3.0 mm' },
        { n: '02', title: '4× LI-SI SOLID-STATE CELLS', sub: '455 Wh / Bank · 335 Wh/kg Density', spec: '4× (195 × 28 × 54 mm)' },
        { n: '03', title: 'ACTIVE BMS BOARD', sub: 'Real-Time Cell Temp & SOC Telemetry', spec: '150 × 52 × 12 mm' },
        { n: '04', title: 'BLIND-MATE HV CONNECTOR', sub: 'Self-Aligning 150A Silver-Copper Dock', spec: '64 × 32 × 18 mm' }
      ]
    },

    fforeleg: {
      code: 'FL-05 // DIGITIGRADE FORELEG (×2)',
      shortLabel: 'FL-05 FORELEG DRIVE',
      name: 'Tungkai Depan 3-DOF QDD & Peredam Benturan',
      category: 'AKTUATOR BAHU & SIKU PENYERAP LANDING (6 DOF)',
      desc: 'Tungkai depan dirancang untuk menyerap gaya pendaratan hingga 4× bobot tubuh berkat motor Quasi-Direct-Drive (QDD) yang backdrivable tanpa backlash, lengkap dengan cincin indikator torsi cyan di sendi bahu, siku, dan pergelangan.',
      schematic: 'actuator',
      camDist: 0.82,
      camAngle: { azim: 0.72, elev: 0.14 },
      dimensions: [
        { k: 'PANJANG TOTAL / SISI', v: '455 mm (Humerus 220 + Radius 235)' },
        { k: 'MASSA KOMPONEN', v: '2.95 kg / sisi (Total 5.90 kg)' },
        { k: 'TORSI PUNCAK', v: '118 Nm Bahu · 95 Nm Siku' },
        { k: 'DERAJAT KEBEBASAN', v: '3 DOF / Kaki (Abduct, Pitch, Knee)' }
      ],
      materials: [
        { k: 'RANGKA TUNGKAI', v: '7075-T6 CNC Pocketed Strut + Carbon Tube' },
        { k: 'CANGKANG PELINDUNG', v: 'Sculpted Pearl-White CFRP Fairing (2.4 mm)' },
        { k: 'ROTOR SENDI', v: 'Bronze-Anodized Stator + Cyan LED Status Ring' },
        { k: 'TRANSMISI SIKU', v: 'Belt-Driven Planetary Stage + Dual Tie-Rods' }
      ],
      subcomponents: [
        { n: '01', title: 'SHOULDER QDD POD (3-DOF)', sub: '118 Nm Backdrivable Outrunner Actuator', spec: 'Ø94 × 56 mm' },
        { n: '02', title: 'HUMERAL ARMOR FAIRING', sub: 'Swept Composite Impact Guard', spec: '215 × 68 × 2.4 mm' },
        { n: '03', title: 'ELBOW ROTARY JOINT', sub: '95 Nm Crossed-Roller Bearing Pivot', spec: 'Ø64 × 46 mm' },
        { n: '04', title: 'TAPERED FOREARM STRUT', sub: 'Lightweight Titanium-Carbon Lower Shaft', spec: '235 × 46 × 42 mm' }
      ]
    },

    fhindleg: {
      code: 'RL-06 // DIGITIGRADE HINDLEG (×2)',
      shortLabel: 'RL-06 HINDLEG PROPULSOR',
      name: 'Tungkai Belakang Propulsi Digitigrade (×2)',
      category: 'MESIN LOMPAT & SPRINT TORSI TINGGI (6 DOF)',
      desc: 'Sumber daya dorong utama MARSS dengan geometri digitigrade (tumit terangkat) khas kucing besar. Menggabungkan cangkang paha berotot, sendi lutut torsi 145 Nm, serta batang pegas-damper krom paralel di bagian hock (tarsal) untuk mengembalikan energi elastis setiap langkah.',
      schematic: 'limb',
      camDist: 0.85,
      camAngle: { azim: 1.35, elev: 0.14 },
      dimensions: [
        { k: 'PANJANG TOTAL / SISI', v: '495 mm (3-Segmen Digitigrade)' },
        { k: 'MASSA KOMPONEN', v: '3.35 kg / sisi (Total 6.70 kg)' },
        { k: 'TORSI PUNCAK', v: '145 Nm Hip · 132 Nm Lutut' },
        { k: 'GAYA TOLAK LOMPAT', v: '1,650 N Peak Impulse / Kaki' }
      ],
      materials: [
        { k: 'PAHA & TIBIA', v: 'Forged Ti-6Al-4V Links + Pearl CFRP Shroud' },
        { k: 'AKTUATOR PINGGUL', v: 'Dual Coaxial Axial-Flux 145 Nm QDD' },
        { k: 'TENDON ACHILLES', v: 'SCM440 Chrome Spring-Damper Parallel Pushrod' },
        { k: 'BEARING SENDI', v: 'Angular-Contact Ceramic Bearings (IP67)' }
      ],
      subcomponents: [
        { n: '01', title: 'HIP PROPULSION DRUM', sub: '145 Nm High-Impulse Axial-Flux Motor', spec: 'Ø102 × 62 mm' },
        { n: '02', title: 'MUSCULAR THIGH CARAPACE', sub: 'Swept Pearl-White & Bronze Composite Shell', spec: '230 × 104 × 2.8 mm' },
        { n: '03', title: 'REVERSE-HOCK TIBIAL LINK', sub: 'Digitigrade Spring-Assisted Energy Return', spec: '210 × 52 × 48 mm' },
        { n: '04', title: 'CHROME ACHILLES DAMPER', sub: 'High-Speed Hydraulic/Spring Tendon Rod', spec: 'Ø12 × 185 mm' }
      ]
    },

    fpaw: {
      code: 'FP-07 // 4-TOE TACTILE BIONIC PAW',
      shortLabel: 'FP-07 BIONIC PAWS',
      name: 'Telapak Kaki 4-Jari Senyap & Sensor Gaya',
      category: 'KONTAK TANAH MULTI-TITIK & PEREDAM SUARA',
      desc: 'Empat telapak kaki berjari 4 terpisah (split-digit) yang menyesuaikan kontur batu, tangga, dan lantai licin secara pasif. Dilapisi bantalan silikon peredam bising (< 32 dB saat mengendap) dan matriks sensor tekanan 3-aksis di setiap bantalan jari.',
      schematic: 'foot',
      camDist: 0.56,
      camAngle: { azim: 0.65, elev: 0.24 },
      dimensions: [
        { k: 'DIMENSI PER TELAPAK', v: '108 × 88 × 54 mm' },
        { k: 'MASSA KOMPONEN', v: '0.35 kg / kaki (Total 1.40 kg)' },
        { k: 'TINGKAT KEBISINGAN', v: '31 dB Silent Prowl Elastomer' },
        { k: 'KOEFISIEN GESEK', v: 'μ = 0.94 (Kering) / 0.78 (Basah)' }
      ],
      materials: [
        { k: 'RUAS 4 JARI PAW', v: 'Pearl-White PA12-CF + Bronze Knuckle Caps' },
        { k: 'BANTALAN TAPAK', v: 'Sorbothane + Shore 40A Vulcanized Micro-Grip' },
        { k: 'PERGELANGAN BOLA', v: 'Ti-6Al-4V Compliant Passive-Roll Ankle' },
        { k: 'SENSOR TEKANAN', v: '4× Piezoresistive 3-Axis Ground Force Pads' }
      ],
      subcomponents: [
        { n: '01', title: '4× ARTICULATED TOES', sub: 'Independent Terrain-Conforming Digits', spec: '4× (42 × 18 × 22 mm)' },
        { n: '02', title: 'SILENT METACARPAL PAD', sub: 'Shock-Absorbing Acoustic Isolation Cushion', spec: '64 × 56 × 14 mm' },
        { n: '03', title: '3-AXIS FORCE MATRIX', sub: '2 kHz Slip & Contact Detection Array', spec: 'Ø48 × 9 mm' },
        { n: '04', title: 'RETRACTABLE MICRO-GRIPS', sub: 'Titanium Traction Tips for Steep Slopes', spec: '4× (Ø4 × 10 mm)' }
      ]
    },

    ftail: {
      code: 'TL-08 // 5-LINK ACTIVE GYRO TAIL',
      shortLabel: 'TL-08 GYRO TAIL',
      name: 'Ekor Penyeimbang Giroskopik Aktif 5-Segmen',
      category: 'KONTROL MOMENTUM SUDUT & REFLEKS UDARA (5 DOF)',
      desc: 'Ekor fleksibel bersegmen 5 yang digerakkan kabel tendon cepat, berfungsi sebagai penyeimbang inersia aktif (righting reflex) saat MARSS bermanuver tajam pada kecepatan tinggi atau menyeimbangkan tubuh di udara ketika melompat.',
      schematic: 'gimbal',
      camDist: 0.78,
      camAngle: { azim: 2.35, elev: 0.24 },
      dimensions: [
        { k: 'DIMENSI (PANJANG × Ø)', v: '465 mm × Ø46 (Taper Ø20 mm)' },
        { k: 'MASSA KOMPONEN', v: '1.30 kg (4.9% Total)' },
        { k: 'KECEPATAN AYUNAN', v: '420°/detik Respons Penyeimbang' },
        { k: 'DERAJAT KEBEBASAN', v: '5 Segmen Terkopel (Pitch + Yaw)' }
      ],
      materials: [
        { k: 'VERTEBRAE EKOR', v: '5× Tapered Pearl CFRP + Bronze Accent Rings' },
        { k: 'SENDI BOLA', v: 'Ti-6Al-4V Universal Ball-Sockets' },
        { k: 'TENDON PENGGERAK', v: '4× High-Modulus Dyneema / Steel Cables' },
        { k: 'UJUNG PEMBERAT', v: 'Tungsten-Core Balance Tip + Rear Beacon LED' }
      ],
      subcomponents: [
        { n: '01', title: 'BASE 2-AXIS TAIL SERVO', sub: 'High-Speed Coreless Gimbal at Rump', spec: 'Ø58 × 48 mm' },
        { n: '02', title: '5× TAPERED VERTEBRAE RINGS', sub: 'Segmented Lightweight Carbon Shell', spec: '5× (82 mm Pitch)' },
        { n: '03', title: '4× TENDON DRIVE CABLES', sub: 'Bidirectional Whip & Counter-Torque', spec: 'Ø2.5 × 450 mm' },
        { n: '04', title: 'TUNGSTEN INERTIA TIP', sub: 'Compact High-Density Balance Counterweight', spec: 'Ø26 × 42 mm' }
      ]
    }
  };

  const CALLOUT_PARTS = [
    { id: 'fhead', side: 'left' },
    { id: 'fneck', side: 'left' },
    { id: 'fforeleg', side: 'left' },
    { id: 'fpaw', side: 'left' },
    { id: 'fbattery', side: 'right' },
    { id: 'ftorso', side: 'right' },
    { id: 'fhindleg', side: 'right' },
    { id: 'ftail', side: 'right' }
  ];

  const SUBSYSTEM_PILLS = [
    { id: 'full', label: 'FULL ASSEMBLY' },
    { id: 'fhead', label: 'FELINE HEAD' },
    { id: 'fneck', label: 'CERVICAL NECK' },
    { id: 'ftorso', label: 'THORAX & SPINE' },
    { id: 'fbattery', label: 'BATTERY 48V' },
    { id: 'fforeleg', label: 'FORELEGS' },
    { id: 'fhindleg', label: 'HINDLEGS' },
    { id: 'fpaw', label: 'TACTILE PAWS' },
    { id: 'ftail', label: 'GYRO TAIL' }
  ];

  const MOTION_LABELS = {
    walk: 'FELINE DIAGONAL TROT / PROWL',
    dex: 'PREDATOR SCAN & PAW CHECK',
    squat: 'CROUCH & POUNCE COMPRESSION',
    pose: 'CALIBRATION STANDING POSE'
  };

  const MOTION_BUTTONS = [
    { id: 'walk', label: 'TROT / PROWL' },
    { id: 'dex', label: 'SCAN & PAW' },
    { id: 'squat', label: 'CROUCH' },
    { id: 'pose', label: 'REF POSE' }
  ];

  const CAM_PRESETS = {
    iso: { azim: 0.85, elev: 0.18, dist: 1.82 },
    front: { azim: 0.0, elev: 0.14, dist: 1.75 },
    side: { azim: Math.PI / 2, elev: 0.10, dist: 1.85 },
    back: { azim: Math.PI, elev: 0.18, dist: 1.85 },
    top: { azim: 0.0, elev: 1.32, dist: 2.05 }
  };

  const UNIT_META = {
    title: 'FELINE ROBOTICS SIMULATOR',
    rev: 'REV 12.0',
    subtitle: 'BIOMECHATRONIC QUADRUPED PLATFORM · SERIES LH-H12 "MARSS"',
    unitId: 'LH-H12-01',
    modelTag: 'MODEL LH-H12 "MARSS"',
    heightText: '620 mm',
    massText: '26.80 kg',
    dofText: '24 JOINTS',
    peakTorqueText: '145 Nm',
    defaultTarget: [0, 0.36, 0.02],
    dimHeightText: '620 mm',
    dimSpanText: '940 mm LEN',
    baseZoomDist: 1.95
  };

  /**
   * Builds the sculpted 3D Feline Quadruped LH-H12 "MARSS"
   */
  function buildModel(ctx) {
    const {
      THREE,
      addCadPart,
      registerAnchor,
      createAnatomicalLoft,
      createCurvedPlateGeo,
      createTendonGeo,
      addRotaryServoDisc,
      build3DDimensionLine
    } = ctx;

    const root = new THREE.Group();
    const bodyRoot = new THREE.Group();
    // Shoulder/spine center height at y = 0.44 m so all 4 paws touch y = 0.000 m!
    bodyRoot.position.set(0, 0.44, 0.0);
    root.add(bodyRoot);

    const rig = {
      bodyRoot,
      frontThorax: new THREE.Group(),
      rearLumbar: new THREE.Group(),
      neck: new THREE.Group(),
      head: new THREE.Group(),
      earL: new THREE.Group(),
      earR: new THREE.Group(),
      tailSegs: [],
      legs: {}
    };

    bodyRoot.add(rig.frontThorax);
    rig.rearLumbar.position.set(0, 0, -0.04);
    bodyRoot.add(rig.rearLumbar);

    // Helper: Circular feline glowing cyan/bronze servo ring (Signature detail in Image 4!)
    function addFelineJointDisc(parent, partId, radius, width, pos, rot = [0, 0, Math.PI / 2], explode = [0, 0, 0], sideHint = 1) {
      addRotaryServoDisc(parent, partId, radius, width, pos, rot, explode);
      const dir = pos[0] !== 0 ? Math.sign(pos[0]) : sideHint;
      addCadPart(parent, new THREE.TorusGeometry(radius * 0.66, radius * 0.10, 10, 24), 'glowLed', partId, {
        layer: 'shell',
        pos: [pos[0] + dir * (width * 0.56), pos[1], pos[2]],
        rot: [0, Math.PI / 2, 0],
        explode,
        edges: false,
        castShadow: false
      });
    }

    // ------------------------------------------------------------------------
    // 1. FRONT THORAX & COMPUTE CHEST (FT-03)
    // ------------------------------------------------------------------------
    {
      const ft = rig.frontThorax;
      // Internal dark gunmetal feline ribcage & copper compute core
      const thoraxCore = createAnatomicalLoft([
        { y: 0.24, rx: 0.088, rzFront: 0.082, rzBack: 0.082, square: 0.25 },
        { y: 0.14, rx: 0.106, rzFront: 0.102, rzBack: 0.094, square: 0.30 },
        { y: 0.04, rx: 0.095, rzFront: 0.088, rzBack: 0.084, square: 0.28 },
        { y: -0.06, rx: 0.072, rzFront: 0.066, rzBack: 0.064, square: 0.25 }
      ], 24);
      addCadPart(ft, thoraxCore, 'darkCarbon', 'ftorso', {
        layer: 'internal', pos: [0, 0.0, 0.04], rot: [Math.PI / 2, 0, 0], edges: false
      });

      // Internal 275 TOPS NPU Compute Blade & Copper Heatsink
      addCadPart(ft, new THREE.BoxGeometry(0.11, 0.075, 0.18), 'copperCoil', 'ftorso', {
        layer: 'internal', pos: [0, 0.015, 0.10]
      });

      // Sculpted Pearl-White Scapular / Dorsal Thoracic Carapace (Image 3 & 4 arched back!)
      const dorsalChestArmor = createAnatomicalLoft([
        { y: 0.27, rx: 0.082, rzFront: 0.068, rzBack: 0.094, square: 0.25 },
        { y: 0.18, rx: 0.118, rzFront: 0.092, rzBack: 0.112, square: 0.30 },
        { y: 0.06, rx: 0.112, rzFront: 0.082, rzBack: 0.104, square: 0.28 },
        { y: -0.04, rx: 0.086, rzFront: 0.062, rzBack: 0.082, square: 0.22 }
      ], 26);
      addCadPart(ft, dorsalChestArmor, 'shellArmor', 'ftorso', {
        layer: 'shell',
        pos: [0, 0.015, 0.04],
        rot: [Math.PI / 2, 0, 0],
        explode: [0, 0.085, 0.03],
        edges: false
      });

      // Glowing Chest Telemetry Display Matrix (Signature detail from Image 4!)
      addCadPart(ft, new THREE.BoxGeometry(0.068, 0.056, 0.018), 'visorGlass', 'ftorso', {
        layer: 'shell', pos: [0, -0.018, 0.295], rot: [0.28, 0, 0], explode: [0, 0, 0.09]
      });
      addCadPart(ft, new THREE.BoxGeometry(0.052, 0.038, 0.008), 'glowLed', 'ftorso', {
        layer: 'shell', pos: [0, -0.018, 0.304], rot: [0.28, 0, 0], explode: [0, 0, 0.11], edges: false, castShadow: false
      });

      // Exposed Bronze Structural Collar Ribs under chest (Image 3!)
      [-1, 1].forEach((s) => {
        const rib = createTendonGeo([
          [s * 0.072, -0.065, 0.22],
          [s * 0.095, -0.075, 0.11],
          [s * 0.078, -0.055, -0.02]
        ], 0.009);
        addCadPart(ft, rib, 'copperCoil', 'ftorso', {
          layer: 'internal', edges: false
        });
      });

      registerAnchor('ftorso', ft, [0.11, 0.06, 0.14]);
    }

    // ------------------------------------------------------------------------
    // 2. DORSAL 48V SOLID-STATE BATTERY PACK (FB-04)
    // ------------------------------------------------------------------------
    {
      const ft = rig.frontThorax;
      for (let i = 0; i < 4; i++) {
        const xCell = (i - 1.5) * 0.028;
        addCadPart(ft, new THREE.BoxGeometry(0.022, 0.042, 0.16), 'copperCoil', 'fbattery', {
          layer: 'internal',
          pos: [xCell, 0.065, 0.07],
          explode: [xCell * 0.5, 0.09, 0]
        });
      }
      // Flush Pearl-White Dorsal Battery Hatch Cover
      const hatchGeo = createCurvedPlateGeo([
        [-0.064, 0.095], [0.064, 0.095], [0.054, -0.095], [-0.054, -0.095]
      ], 0.014, 0.004, 0.16);
      addCadPart(ft, hatchGeo, 'shellSecondary', 'fbattery', {
        layer: 'shell',
        pos: [0, 0.118, 0.08],
        rot: [-Math.PI / 2, 0, 0],
        explode: [0, 0.145, 0]
      });
      registerAnchor('fbattery', ft, [-0.06, 0.12, 0.08]);
    }

    // ------------------------------------------------------------------------
    // 3. FLEXIBLE LUMBAR SPINE & REAR PELVIC HAUNCH (FT-03)
    // ------------------------------------------------------------------------
    {
      const rl = rig.rearLumbar;
      // Slender athletic feline lumbar waist core
      const lumbarCore = createAnatomicalLoft([
        { y: 0.02, rx: 0.066, rzFront: 0.060, rzBack: 0.064 },
        { y: -0.10, rx: 0.062, rzFront: 0.054, rzBack: 0.060 },
        { y: -0.22, rx: 0.088, rzFront: 0.072, rzBack: 0.082 },
        { y: -0.32, rx: 0.074, rzFront: 0.062, rzBack: 0.068 }
      ], 22);
      addCadPart(rl, lumbarCore, 'darkCarbon', 'ftorso', {
        layer: 'internal', pos: [0, 0.005, 0.0], rot: [Math.PI / 2, 0, 0], edges: false
      });

      // Segmented Interlocking Dorsal Vertebrae Plates along back (Signature Image 4 detail!)
      [-0.03, -0.075, -0.12, -0.165].forEach((zPos, idx) => {
        addCadPart(rl, new THREE.BoxGeometry(0.088 - idx * 0.004, 0.024, 0.034), 'shellArmor', 'ftorso', {
          layer: 'shell',
          pos: [0, 0.072 - idx * 0.002, zPos],
          explode: [0, 0.09, zPos * 0.15]
        });
      });

      // Sculpted Pearl-White Rear Pelvic Haunch Carapace
      const rearHaunchGeo = createAnatomicalLoft([
        { y: -0.16, rx: 0.086, rzFront: 0.068, rzBack: 0.082 },
        { y: -0.24, rx: 0.104, rzFront: 0.078, rzBack: 0.094 },
        { y: -0.32, rx: 0.078, rzFront: 0.060, rzBack: 0.066 }
      ], 24);
      addCadPart(rl, rearHaunchGeo, 'shellArmor', 'ftorso', {
        layer: 'shell',
        pos: [0, 0.008, 0],
        rot: [Math.PI / 2, 0, 0],
        explode: [0, 0.07, -0.06],
        edges: false
      });
    }

    // ------------------------------------------------------------------------
    // 4. ARCHED FELINE CERVICAL NECK & TENDONS (FN-02)
    // ------------------------------------------------------------------------
    rig.neck.position.set(0, 0.056, 0.242);
    rig.frontThorax.add(rig.neck);
    {
      const n = rig.neck;
      // Sleek muscular feline neck column blending smoothly from thorax to skull
      const neckCore = createAnatomicalLoft([
        { y: 0.098, rx: 0.044, rzFront: 0.046, rzBack: 0.048, cz: 0.044 },
        { y: 0.048, rx: 0.052, rzFront: 0.054, rzBack: 0.056, cz: 0.022 },
        { y: -0.012, rx: 0.068, rzFront: 0.068, rzBack: 0.068, cz: -0.008 }
      ], 20);
      addCadPart(n, neckCore, 'darkCarbon', 'fneck', {
        layer: 'internal', edges: false
      });

      // Sculpted Pearl-White Neck Collar Mantle (Image 4!)
      addCadPart(n, new THREE.CylinderGeometry(0.068, 0.078, 0.032, 22), 'shellArmor', 'fneck', {
        layer: 'shell', pos: [0, 0.012, 0.004], rot: [0.38, 0, 0], explode: [0, 0, 0.06], edges: false
      });
      addCadPart(n, new THREE.CylinderGeometry(0.054, 0.060, 0.018, 20), 'copperCoil', 'fneck', {
        layer: 'internal', pos: [0, 0.052, 0.024], rot: [0.38, 0, 0], edges: false
      });

      // Exposed Hydraulic Cervical Tendons (Image 1 & 2!)
      [-1, 1].forEach((s) => {
        const tendon = createTendonGeo([
          [s * 0.042, 0.096, 0.042],
          [s * 0.052, 0.048, 0.034],
          [s * 0.060, -0.012, 0.010]
        ], 0.0068);
        addCadPart(n, tendon, 'titaniumFrame', 'fneck', {
          layer: 'shell', explode: [s * 0.045, 0, 0.02], edges: false
        });
        // Glowing cyan neck pivot status node (Image 4!)
        addCadPart(n, new THREE.CylinderGeometry(0.013, 0.013, 0.014, 16), 'glowLed', 'fneck', {
          layer: 'shell', pos: [s * 0.054, 0.072, 0.032], rot: [0, 0, Math.PI / 2], edges: false, castShadow: false
        });
      });

      registerAnchor('fneck', n, [0.06, 0.045, 0.04]);
    }

    // ------------------------------------------------------------------------
    // 5. SCULPTED FELINE HEAD, ARTICULATED EARS, EYES & WHISKERS (FH-01)
    // ------------------------------------------------------------------------
    rig.head.position.set(0, 0.098, 0.048);
    rig.neck.add(rig.head);
    {
      const h = rig.head;

      // Internal Neural Core & Stereo Optical Bar
      addCadPart(h, new THREE.SphereGeometry(0.048, 16, 12), 'copperCoil', 'fhead', {
        layer: 'internal', pos: [0, 0.035, 0.01]
      });

      // Sculpted Pearl-White Feline Cranium Dome (Wider panther/cat cheekbones, sleek forehead!)
      const skullGeo = createAnatomicalLoft([
        { y: 0.096, rx: 0.036, rzFront: 0.042, rzBack: 0.044 },
        { y: 0.070, rx: 0.072, rzFront: 0.080, rzBack: 0.078 },
        { y: 0.032, rx: 0.082, rzFront: 0.090, rzBack: 0.072, cz: 0.006 },
        { y: -0.006, rx: 0.066, rzFront: 0.082, rzBack: 0.048, cz: 0.010 },
        { y: -0.034, rx: 0.036, rzFront: 0.062, rzBack: 0.026, cz: 0.014 }
      ], 28);
      addCadPart(h, skullGeo, 'shellArmor', 'fhead', {
        layer: 'shell', explode: [0, 0.07, -0.02], edges: false
      });

      // Rounded Feline Muzzle Bridge + Plump Bilateral Whisker Pads (Signature cat face in Image 2 & 4!)
      const snoutBridge = createAnatomicalLoft([
        { y: 0.042, rx: 0.028, rzFront: 0.048, rzBack: 0.018 },
        { y: 0.010, rx: 0.034, rzFront: 0.056, rzBack: 0.018 },
        { y: -0.016, rx: 0.026, rzFront: 0.044, rzBack: 0.014 }
      ], 20);
      addCadPart(h, snoutBridge, 'shellArmor', 'fhead', {
        layer: 'shell', pos: [0, -0.002, 0.068], rot: [0.18, 0, 0], explode: [0, -0.01, 0.09], edges: false
      });

      // Bilateral curved feline whisker pads + chin
      [-1, 1].forEach((s) => {
        addCadPart(h, new THREE.SphereGeometry(0.024, 16, 12), 'shellArmor', 'fhead', {
          layer: 'shell', pos: [s * 0.021, -0.012, 0.096], scale: [1.05, 0.82, 1.15], explode: [s * 0.02, -0.01, 0.10], edges: false
        });
      });

      // Sculpted Forehead Center Ridge Plate (Matches Image 2 & 4!)
      const browCrest = createCurvedPlateGeo([
        [-0.015, 0.054], [0.015, 0.054], [0.010, -0.048], [-0.010, -0.048]
      ], 0.009, 0.003, 0.095);
      addCadPart(h, browCrest, 'shellSecondary', 'fhead', {
        layer: 'shell', pos: [0, 0.044, 0.076], rot: [-0.40, 0, 0], explode: [0, 0.06, 0.08]
      });

      // Tactile Dark Feline Nose Triangle + Rounded Lower Chin Jaw
      addCadPart(h, new THREE.ConeGeometry(0.014, 0.018, 4), 'darkCarbon', 'fhead', {
        layer: 'shell', pos: [0, 0.002, 0.122], rot: [Math.PI / 2, Math.PI / 4, 0], explode: [0, 0, 0.11]
      });
      addCadPart(h, new THREE.SphereGeometry(0.024, 14, 10), 'shellSecondary', 'fhead', {
        layer: 'shell', pos: [0, -0.030, 0.088], scale: [1.15, 0.52, 1.15], explode: [0, -0.04, 0.07], edges: false
      });

      // Almond-Angled Dark Eye Sockets + Glowing Slit-Pupil Stereo Cat Eyes (Image 2 & 4!)
      [-1, 1].forEach((s) => {
        // Dark almond eyeliner orbital socket
        addCadPart(h, new THREE.SphereGeometry(0.024, 16, 12), 'visorGlass', 'fhead', {
          layer: 'visor', pos: [s * 0.039, 0.032, 0.074], rot: [0, s * 0.24, -s * 0.18], scale: [1.18, 0.72, 0.68], explode: [s * 0.02, 0, 0.08], edges: false
        });
        // Glowing cyan cat iris
        addCadPart(h, new THREE.SphereGeometry(0.016, 14, 10), 'glowLed', 'fhead', {
          layer: 'visor', pos: [s * 0.040, 0.032, 0.083], rot: [0, s * 0.24, -s * 0.18], scale: [1.05, 0.74, 0.42], explode: [s * 0.02, 0, 0.09], edges: false, castShadow: false
        });
        // Sharp vertical feline slit pupil
        addCadPart(h, new THREE.BoxGeometry(0.0042, 0.019, 0.006), 'darkCarbon', 'fhead', {
          layer: 'visor', pos: [s * 0.041, 0.032, 0.089], rot: [0, s * 0.24, 0], explode: [s * 0.02, 0, 0.095], edges: false, castShadow: false
        });

        // Sleek Sculpted Cheekbone Armor Blade + Circular Bronze Temporal Sensor Disc (Image 2!)
        addRotaryServoDisc(h, 'fhead', 0.024, 0.016, [s * 0.078, 0.024, 0.002], [0, 0, Math.PI / 2], [s * 0.08, 0, 0]);
        addCadPart(h, new THREE.CylinderGeometry(0.018, 0.018, 0.020, 18), 'copperCoil', 'fhead', {
          layer: 'shell', pos: [s * 0.082, 0.024, 0.002], rot: [0, 0, Math.PI / 2], explode: [s * 0.09, 0, 0], edges: false
        });

        // 3 Delicate Curved Tactile Whisker Filaments per cheek!
        [-0.007, 0.0, 0.007].forEach((dy, wIdx) => {
          const wCurve = createTendonGeo([
            [s * 0.036, -0.012 + dy, 0.104],
            [s * 0.082, -0.014 + dy * 1.4, 0.096 - wIdx * 0.005],
            [s * 0.124, -0.020 + dy * 1.8, 0.078 - wIdx * 0.010]
          ], 0.0014);
          addCadPart(h, wCurve, 'titaniumFrame', 'fhead', {
            layer: 'shell', explode: [s * 0.05, 0, 0.06], edges: false, castShadow: false
          });
        });
      });

      // 2 Sculpted Pointed Acoustic Feline Ears (Wider, cat-like pinna angled outward!)
      [
        { grp: rig.earL, s: 1 },
        { grp: rig.earR, s: -1 }
      ].forEach(({ grp, s }) => {
        grp.position.set(s * 0.054, 0.076, -0.004);
        grp.rotation.set(0.12, s * 0.28, -s * 0.30);
        h.add(grp);

        // Outer pointed pearl-white pinna
        const earOuter = new THREE.ConeGeometry(0.034, 0.084, 4);
        addCadPart(grp, earOuter, 'shellArmor', 'fhead', {
          layer: 'shell', pos: [0, 0.038, 0], scale: [1.05, 1.0, 0.56], explode: [s * 0.03, 0.08, 0]
        });
        // Inner dark acoustic sensor dish
        const earInner = new THREE.ConeGeometry(0.024, 0.064, 4);
        addCadPart(grp, earInner, 'darkCarbon', 'fhead', {
          layer: 'internal', pos: [0, 0.034, 0.009], scale: [0.88, 1.0, 0.32], edges: false
        });
      });

      registerAnchor('fhead', h, [0.075, 0.055, 0.08]);
    }

    // ------------------------------------------------------------------------
    // 6. FORELEG BUILDER (FL-05 + FP-07) — Grounded at y = 0.000 m!
    // ------------------------------------------------------------------------
    function buildForeleg(sideSign, key) {
      // Shoulder pivot at y = -0.01 from bodyRoot (world y = 0.430 m), z = +0.185 m
      const shoulder = new THREE.Group();
      shoulder.position.set(sideSign * 0.118, -0.010, 0.185);
      rig.frontThorax.add(shoulder);

      // Circular QDD Shoulder Rotor Disc with Prominent Glowing Cyan Ring (Image 4!)
      addFelineJointDisc(shoulder, 'fforeleg', 0.048, 0.048, [sideSign * 0.022, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.06, 0, 0], sideSign);

      // Upper Humerus (Angled slightly backward to elbow, length = 0.205 m)
      const upperGeo = createAnatomicalLoft([
        { y: 0.02, rx: 0.036, rzFront: 0.048, rzBack: 0.046 },
        { y: -0.09, rx: 0.038, rzFront: 0.046, rzBack: 0.044 },
        { y: -0.195, rx: 0.028, rzFront: 0.032, rzBack: 0.032 }
      ], 20);
      addCadPart(shoulder, upperGeo, 'shellArmor', 'fforeleg', {
        layer: 'shell', pos: [sideSign * 0.012, 0, 0], rot: [0.18, 0, 0], explode: [sideSign * 0.07, 0, 0.03], edges: false
      });
      addCadPart(shoulder, new THREE.CylinderGeometry(0.020, 0.018, 0.19, 14), 'darkCarbon', 'fforeleg', {
        layer: 'internal', pos: [sideSign * 0.010, -0.095, -0.016], rot: [0.18, 0, 0], edges: false
      });

      // Elbow Pivot (at y = -0.198, z = -0.035 -> world y = 0.232 m)
      const elbow = new THREE.Group();
      elbow.position.set(sideSign * 0.010, -0.198, -0.035);
      shoulder.add(elbow);

      addFelineJointDisc(elbow, 'fforeleg', 0.032, 0.044, [sideSign * 0.008, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0], sideSign);

      // Slender Tapered Forearm Radius/Ulna (length = 0.195 m down to wrist at world y = 0.037 m)
      const foreGeo = createAnatomicalLoft([
        { y: -0.01, rx: 0.028, rzFront: 0.034, rzBack: 0.034 },
        { y: -0.095, rx: 0.025, rzFront: 0.030, rzBack: 0.028 },
        { y: -0.188, rx: 0.020, rzFront: 0.024, rzBack: 0.024 }
      ], 18);
      addCadPart(elbow, foreGeo, 'shellArmor', 'fforeleg', {
        layer: 'shell', pos: [0, 0, 0.012], rot: [-0.12, 0, 0], explode: [sideSign * 0.07, 0, 0.04], edges: false
      });
      // Chrome front/rear tendon strut
      addCadPart(elbow, new THREE.CylinderGeometry(0.0055, 0.0055, 0.18, 10), 'chromeRod', 'fforeleg', {
        layer: 'internal', pos: [0, -0.095, -0.008], rot: [-0.12, 0, 0], edges: false
      });

      // Wrist & 4-Toe Articulated Bionic Paw (World y = 0.037 m -> paw bottom sits at y = 0.000 m!)
      const paw = new THREE.Group();
      paw.position.set(0, -0.195, 0.024);
      elbow.add(paw);
      buildFelinePaw(paw, sideSign, key === 'fl');

      if (sideSign === 1) {
        registerAnchor('fforeleg', elbow, [0.04, -0.08, 0.02]);
      }

      return { shoulder, elbow, paw };
    }

    // ------------------------------------------------------------------------
    // 7. DIGITIGRADE HINDLEG BUILDER (RL-06 + FP-07) — Grounded at y = 0.000 m!
    // ------------------------------------------------------------------------
    function buildHindleg(sideSign) {
      // Hip pivot at y = -0.005 from rearLumbar (world y = 0.435 m), z = -0.245 m
      const hip = new THREE.Group();
      hip.position.set(sideSign * 0.114, -0.005, -0.245);
      rig.rearLumbar.add(hip);

      // Circular Hip Propulsion Drum with Prominent Glowing Cyan Ring (Image 4!)
      addFelineJointDisc(hip, 'fhindleg', 0.050, 0.050, [sideSign * 0.024, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.07, 0, 0], sideSign);

      // Muscular Swept Feline Thigh Carapace (Angled forward-downward to knee)
      const thighGeo = createAnatomicalLoft([
        { y: 0.032, rx: 0.042, rzFront: 0.062, rzBack: 0.058 },
        { y: -0.075, rx: 0.048, rzFront: 0.068, rzBack: 0.062 },
        { y: -0.185, rx: 0.034, rzFront: 0.040, rzBack: 0.040 }
      ], 22);
      addCadPart(hip, thighGeo, 'shellArmor', 'fhindleg', {
        layer: 'shell', pos: [sideSign * 0.012, 0, 0.015], rot: [-0.26, 0, 0], explode: [sideSign * 0.08, 0.02, 0], edges: false
      });
      addCadPart(hip, new THREE.CylinderGeometry(0.024, 0.020, 0.18, 14), 'darkCarbon', 'fhindleg', {
        layer: 'internal', pos: [sideSign * 0.008, -0.085, 0.025], rot: [-0.26, 0, 0], edges: false
      });

      // Knee Pivot (at y = -0.175, z = +0.050 -> world y = 0.260 m)
      const knee = new THREE.Group();
      knee.position.set(sideSign * 0.010, -0.175, 0.050);
      hip.add(knee);

      addFelineJointDisc(knee, 'fhindleg', 0.034, 0.044, [sideSign * 0.008, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0], sideSign);

      // Reverse-Angled Tibia down to Hock (Angled backward-downward, length = 0.145 m)
      const tibiaGeo = createAnatomicalLoft([
        { y: -0.008, rx: 0.030, rzFront: 0.036, rzBack: 0.038 },
        { y: -0.075, rx: 0.026, rzFront: 0.030, rzBack: 0.034 },
        { y: -0.142, rx: 0.022, rzFront: 0.024, rzBack: 0.026 }
      ], 18);
      addCadPart(knee, tibiaGeo, 'shellArmor', 'fhindleg', {
        layer: 'shell', pos: [0, 0, -0.018], rot: [0.46, 0, 0], explode: [sideSign * 0.07, 0, -0.04], edges: false
      });
      // Exposed Chrome Achilles Spring-Damper Strut!
      addCadPart(knee, new THREE.CylinderGeometry(0.006, 0.006, 0.15, 10), 'chromeRod', 'fhindleg', {
        layer: 'internal', pos: [0, -0.072, -0.052], rot: [0.46, 0, 0], edges: false
      });

      // Hock (Ankle/Tarsal) Joint (at y = -0.128, z = -0.064 -> world y = 0.132 m)
      const hock = new THREE.Group();
      hock.position.set(0, -0.128, -0.064);
      knee.add(hock);

      addRotaryServoDisc(hock, 'fhindleg', 0.022, 0.030, [0, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.04, 0, 0]);

      // Vertical Metatarsal Shaft down to Hind Paw (length = 0.095 m -> world y = 0.037 m)
      addCadPart(hock, new THREE.CylinderGeometry(0.018, 0.016, 0.095, 14), 'darkCarbon', 'fhindleg', {
        layer: 'internal', pos: [0, -0.048, 0.008], rot: [-0.14, 0, 0], edges: false
      });
      addCadPart(hock, new THREE.BoxGeometry(0.030, 0.076, 0.022), 'shellSecondary', 'fhindleg', {
        layer: 'shell', pos: [0, -0.045, 0.016], rot: [-0.14, 0, 0], explode: [0, 0, 0.05]
      });

      // Hind 4-Toe Articulated Paw (Bottom sits cleanly at y = 0.000 m!)
      const paw = new THREE.Group();
      paw.position.set(0, -0.095, 0.014);
      hock.add(paw);
      buildFelinePaw(paw, sideSign, false);

      if (sideSign === -1) {
        registerAnchor('fhindleg', knee, [-0.045, -0.06, -0.02]);
      }

      return { hip, knee, hock, paw };
    }

    // Helper: 4-Toe Articulated Feline Bionic Paw (Bottom at local y = -0.037 -> world y = 0.000 m!)
    function buildFelinePaw(pawGrp, sideSign, register) {
      // Wrist/ankle collar + metacarpal dome
      addFelineJointDisc(pawGrp, 'fpaw', 0.022, 0.032, [sideSign * 0.004, 0.002, 0], [0, 0, Math.PI / 2], [0, 0, 0], sideSign);
      addCadPart(pawGrp, new THREE.BoxGeometry(0.054, 0.024, 0.048), 'shellArmor', 'fpaw', {
        layer: 'shell', pos: [0, -0.016, 0.012], explode: [0, 0.03, 0]
      });
      // Silent dark elastomer central metacarpal pad (bottom at -0.037 m)
      addCadPart(pawGrp, new THREE.CylinderGeometry(0.026, 0.028, 0.012, 14), 'darkCarbon', 'fpaw', {
        layer: 'shell', pos: [0, -0.031, 0.012], explode: [0, -0.025, 0], edges: false
      });
      // 4 Distinct Articulated Feline Toes (Image 3 & Image 4!)
      [-0.024, -0.008, 0.008, 0.024].forEach((tx, idx) => {
        const zFwd = (idx === 1 || idx === 2) ? 0.048 : 0.038;
        addCadPart(pawGrp, new THREE.SphereGeometry(0.012, 12, 10), 'shellArmor', 'fpaw', {
          layer: 'shell', pos: [tx, -0.024, zFwd], scale: [0.88, 0.95, 1.35], explode: [tx * 0.6, 0, 0.04], edges: false
        });
        // Bronze/titanium knuckle cap & dark grip toe pad
        addCadPart(pawGrp, new THREE.SphereGeometry(0.007, 10, 8), 'copperCoil', 'fpaw', {
          layer: 'internal', pos: [tx, -0.022, zFwd + 0.012], edges: false
        });
        addCadPart(pawGrp, new THREE.BoxGeometry(0.012, 0.007, 0.018), 'darkCarbon', 'fpaw', {
          layer: 'shell', pos: [tx, -0.0335, zFwd], edges: false
        });
      });

      if (register) {
        registerAnchor('fpaw', pawGrp, [0.035, -0.02, 0.045]);
      }
    }

    rig.legs.fl = buildForeleg(1, 'fl');
    rig.legs.fr = buildForeleg(-1, 'fr');
    rig.legs.rl = buildHindleg(1);
    rig.legs.rr = buildHindleg(-1);

    // ------------------------------------------------------------------------
    // 8. 5-SEGMENT ACTIVE COUNTER-BALANCE GYRO TAIL (TL-08)
    // ------------------------------------------------------------------------
    {
      let parentTail = rig.rearLumbar;
      for (let i = 0; i < 5; i++) {
        const seg = new THREE.Group();
        if (i === 0) {
          seg.position.set(0, 0.042, -0.325);
        } else {
          seg.position.set(0, 0, -0.088);
        }
        parentTail.add(seg);

        const rTop = 0.022 - i * 0.0025;
        const rBot = 0.019 - i * 0.0025;

        // Articulated dark ball socket
        addCadPart(seg, new THREE.SphereGeometry(rTop * 0.92, 12, 10), 'darkCarbon', 'ftail', {
          layer: 'internal', pos: [0, 0, 0], edges: false
        });
        // Tapered Pearl-White Vertebra Sleeve
        addCadPart(seg, new THREE.CylinderGeometry(rBot, rTop, 0.076, 14), 'shellArmor', 'ftail', {
          layer: 'shell', pos: [0, 0, -0.044], rot: [Math.PI / 2, 0, 0], explode: [0, 0.03, -0.04 * (i + 1)], edges: false
        });
        // Bronze/Cyan Accent Band
        addCadPart(seg, new THREE.CylinderGeometry(rBot * 1.06, rBot * 1.06, 0.010, 14), i === 4 ? 'glowLed' : 'copperCoil', 'ftail', {
          layer: 'shell', pos: [0, 0, -0.074], rot: [Math.PI / 2, 0, 0], edges: false, castShadow: false
        });

        if (i === 4) {
          // Tungsten Inertia Counterweight Tip (Image 3 rounded tip!)
          addCadPart(seg, new THREE.SphereGeometry(0.017, 14, 12), 'darkCarbon', 'ftail', {
            layer: 'shell', pos: [0, 0, -0.095], scale: [0.9, 0.9, 1.3], explode: [0, 0.03, -0.22], edges: false
          });
        }

        if (i === 2) {
          registerAnchor('ftail', seg, [-0.03, 0.02, -0.04]);
        }

        rig.tailSegs.push(seg);
        parentTail = seg;
      }
    }

    // ------------------------------------------------------------------------
    // 9. 3D DIMENSION RULERS FOR MARSS (620mm HEIGHT × 940mm BODY LENGTH)
    // ------------------------------------------------------------------------
    const dimGroup = new THREE.Group();
    const hLine = build3DDimensionLine([-0.34, 0.0, 0.20], [-0.34, 0.62, 0.20], new THREE.Vector3(1, 0, 0));
    const lLine = build3DDimensionLine([0.0, 0.78, -0.44], [0.0, 0.78, 0.50], new THREE.Vector3(0, 1, 0));
    dimGroup.add(hLine, lLine);

    return {
      root,
      rig,
      dimGroup,
      dimLines: [hLine, lLine],
      dimAnchors: {
        height: new THREE.Vector3(-0.34, 0.34, 0.20),
        span: new THREE.Vector3(0.0, 0.81, 0.04)
      }
    };
  }

  /**
   * Real-time Feline Quadruped Kinematics (Diagonal Trot, Predator Scan, Crouch/Pounce, Ref Pose)
   */
  function updateKinematics(rig, t, motionMode, gridHelperMain, isPlaying) {
    // Reset neutral
    rig.bodyRoot.position.set(0, 0.44, 0);
    rig.bodyRoot.rotation.set(0, 0, 0);
    rig.rearLumbar.rotation.set(0, 0, 0);
    rig.neck.rotation.set(0, 0, 0);
    rig.head.rotation.set(0, 0, 0);
    rig.earL.rotation.set(0.10, 0.22, -0.22);
    rig.earR.rotation.set(0.10, -0.22, 0.22);

    ['fl', 'fr'].forEach((k) => {
      rig.legs[k].shoulder.rotation.set(0, 0, 0);
      rig.legs[k].elbow.rotation.set(0, 0, 0);
      rig.legs[k].paw.rotation.set(0, 0, 0);
    });
    ['rl', 'rr'].forEach((k) => {
      rig.legs[k].hip.rotation.set(0, 0, 0);
      rig.legs[k].knee.rotation.set(0, 0, 0);
      rig.legs[k].hock.rotation.set(0, 0, 0);
      rig.legs[k].paw.rotation.set(0, 0, 0);
    });
    const tailBaseAngles = [-0.56, -0.18, 0.24, 0.36, 0.30];
    rig.tailSegs.forEach((seg, i) => {
      seg.rotation.set(tailBaseAngles[i] || 0.2, 0, 0);
    });

    if (motionMode === 'walk') {
      // Smooth Feline Diagonal Trot / Prowl (FL+RR paired, FR+RL paired)
      const w = t * 4.2;
      const pA = Math.sin(w);
      const pB = Math.sin(w + Math.PI);
      const liftA = Math.max(0, Math.cos(w));
      const liftB = Math.max(0, Math.cos(w + Math.PI));

      // Sleek spine bob, pitch & feline lumbar undulation
      rig.bodyRoot.position.y = 0.432 + Math.abs(Math.sin(w)) * 0.016;
      rig.bodyRoot.rotation.z = Math.sin(w) * 0.025;
      rig.rearLumbar.rotation.x = Math.sin(w * 2) * 0.045;
      rig.rearLumbar.rotation.y = Math.sin(w) * 0.06;

      // Stabilized predatory head & subtle ear radar twitch
      rig.neck.rotation.x = -0.05 + Math.cos(w * 2) * 0.02;
      rig.head.rotation.x = 0.05;
      rig.head.rotation.y = Math.sin(w * 0.5) * 0.08;
      rig.earL.rotation.y = 0.22 + Math.sin(t * 2.7) * 0.12;
      rig.earR.rotation.y = -0.22 + Math.cos(t * 2.1) * 0.12;

      // Forelegs (FL = Phase A, FR = Phase B)
      const applyFore = (leg, phase, lift) => {
        leg.shoulder.rotation.x = -phase * 0.36;
        leg.elbow.rotation.x = 0.08 + lift * 0.52;
        leg.paw.rotation.x = -(leg.shoulder.rotation.x + leg.elbow.rotation.x) * 0.6;
      };
      applyFore(rig.legs.fl, pA, liftA);
      applyFore(rig.legs.fr, pB, liftB);

      // Hindlegs (RR = Phase A, RL = Phase B)
      const applyHind = (leg, phase, lift) => {
        leg.hip.rotation.x = -phase * 0.38;
        leg.knee.rotation.x = -lift * 0.42;
        leg.hock.rotation.x = lift * 0.48;
        leg.paw.rotation.x = -(leg.hip.rotation.x + leg.knee.rotation.x + leg.hock.rotation.x) * 0.5;
      };
      applyHind(rig.legs.rr, pA, liftA);
      applyHind(rig.legs.rl, pB, liftB);

      // Fluid active balancing tail S-wave
      rig.tailSegs.forEach((seg, i) => {
        seg.rotation.x = (tailBaseAngles[i] || 0.2) + Math.sin(w - i * 0.6) * 0.07;
        seg.rotation.y = Math.sin(w * 0.7 - i * 0.65) * 0.24;
      });

      if (isPlaying) {
        gridHelperMain.position.z = ((t * 0.68) % 0.25);
      }

      return {
        x: Math.sin(w) * 0.28,
        z: Math.cos(w) * 0.18,
        pitch: 1.5 + Math.cos(w * 2) * 1.4,
        roll: Math.sin(w) * 1.8,
        loadPct: Math.round(54 + Math.abs(Math.sin(w * 2)) * 18)
      };
    } else if (motionMode === 'dex') {
      // Attentive Predator Scan, Ear Swivel, Front Paw Lift & Tail Sweep
      gridHelperMain.position.z = 0;
      const c = t * 1.8;

      rig.bodyRoot.position.y = 0.435 + Math.sin(c) * 0.006;
      rig.neck.rotation.y = Math.sin(c * 0.85) * 0.34;
      rig.head.rotation.x = -0.10 + Math.sin(c * 1.1) * 0.12;
      rig.head.rotation.z = Math.sin(c * 0.85) * 0.14;
      rig.earL.rotation.y = 0.25 + Math.sin(c * 2.2) * 0.28;
      rig.earR.rotation.y = -0.25 + Math.cos(c * 2.2) * 0.28;

      // Lift front-left paw gracefully to inspect tactile toes
      const lift = Math.sin(c) * 0.5 + 0.5;
      rig.legs.fl.shoulder.rotation.x = -0.25 - lift * 0.65;
      rig.legs.fl.elbow.rotation.x = 0.35 + lift * 0.85;
      rig.legs.fl.paw.rotation.x = 0.35 * lift;

      rig.tailSegs.forEach((seg, i) => {
        seg.rotation.x = (i === 0 ? -0.18 : 0.18) + Math.cos(c - i * 0.5) * 0.08;
        seg.rotation.y = Math.sin(c * 1.3 - i * 0.55) * 0.32;
      });

      return {
        x: 0.12,
        z: 0.16,
        pitch: -1.4,
        roll: 1.2,
        loadPct: Math.round(38 + lift * 14)
      };
    } else if (motionMode === 'squat') {
      // Predator Crouch / Pounce Compression (Paws remain grounded!)
      gridHelperMain.position.z = 0;
      const s = Math.sin(t * 2.2) * 0.5 + 0.5;

      rig.bodyRoot.position.set(0, 0.44 - s * 0.135, -s * 0.04);
      rig.bodyRoot.rotation.x = s * 0.14;
      rig.rearLumbar.rotation.x = -s * 0.22;
      rig.neck.rotation.x = -s * 0.26;
      rig.head.rotation.x = s * 0.12;
      rig.earL.rotation.z = -0.22 - s * 0.32;
      rig.earR.rotation.z = 0.22 + s * 0.32;

      ['fl', 'fr'].forEach((k) => {
        rig.legs[k].shoulder.rotation.x = -s * 0.62;
        rig.legs[k].elbow.rotation.x = s * 1.18;
        rig.legs[k].paw.rotation.x = -s * 0.62;
      });
      ['rl', 'rr'].forEach((k) => {
        rig.legs[k].hip.rotation.x = -s * 0.58;
        rig.legs[k].knee.rotation.x = s * 0.96;
        rig.legs[k].hock.rotation.x = -s * 0.52;
        rig.legs[k].paw.rotation.x = s * 0.18;
      });

      rig.tailSegs.forEach((seg, i) => {
        seg.rotation.x = (i === 0 ? -0.45 : 0.06);
        seg.rotation.y = Math.sin(t * 5.0 - i * 0.6) * (0.10 + s * 0.22);
      });

      return {
        x: 0,
        z: -s * 0.30,
        pitch: s * 8.2,
        roll: 0,
        loadPct: Math.round(46 + s * 42)
      };
    }

    // Calibration Standing Reference Pose
    gridHelperMain.position.z = 0;
    return { x: 0, z: 0, pitch: 0, roll: 0, loadPct: 16 };
  }

  window.MARSS_PROTOTYPE = {
    PART_ORDER,
    PART_REGISTRY,
    CALLOUT_PARTS,
    SUBSYSTEM_PILLS,
    MOTION_LABELS,
    MOTION_BUTTONS,
    CAM_PRESETS,
    UNIT_META,
    buildModel,
    updateKinematics
  };
})();
