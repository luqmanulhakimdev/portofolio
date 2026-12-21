/**
 * HUMANOID ROBOTICS SIMULATOR — UNIT LH-H1 "AURA"
 * Interactive 360° 3D WebGL CAD Prototype, Bipedal Kinematics, X-Ray & Exploded View,
 * Real-time Callout Projection, and Part-by-Part Engineering Datasheet.
 */

(() => {
'use strict';

const THREE = window.THREE;
const OrbitControls = THREE.OrbitControls;

// ============================================================================
// 1. COMPLETE ENGINEERING PART SPECIFICATION REGISTRY (14 ENTRIES)
// ============================================================================
const PART_ORDER = [
  'full',
  'head',
  'neck',
  'torso',
  'battery',
  'waist',
  'shoulder',
  'upper_arm',
  'forearm',
  'hand',
  'pelvis',
  'thigh',
  'shin',
  'foot'
];

const PART_REGISTRY = {
  full: {
    code: 'LH-H1 // FULL ASSEMBLY',
    shortLabel: 'FULL ASSEMBLY',
    name: 'Prototipe Humanoid Bipedal Utuh',
    category: 'SISTEM TERINTEGRASI · 34 DOF · SKALA MANUSIA 1:1',
    desc: 'Arsitektur robot humanoid otonom generasi ke-4 yang dirancang untuk mobilitas bipedal dinamis dan manipulasi presisi. Menggabungkan rangka endoskeleton titanium-aluminium, cangkang komposit serat karbon, aktuator Quasi-Direct-Drive (QDD) torsi tinggi, serta komputasi AI on-board 550 TOPS.',
    schematic: 'assembly',
    camDist: 3.45,
    camAngle: { azim: 0.54, elev: 0.14 },
    dimensions: [
      { k: 'TINGGI × RENTANG × TEBAL', v: '1,740 × 580 × 310 mm' },
      { k: 'MASSA TOTAL UNIT', v: '64.40 kg (Siap Operasi)' },
      { k: 'DERAJAT KEBEBASAN', v: '34 Active DOF (Bipedal)' },
      { k: 'KECEPATAN & PAYLOAD', v: '2.4 m/s · Angkat 20 kg' }
    ],
    materials: [
      { k: 'RANGKA UTAMA', v: 'Ti-6Al-4V Grade 5 Titanium & 7075-T6 Billet Aluminum' },
      { k: 'CANGKANG ARMOR', v: 'Toray T800S Carbon Fiber & Ceramic-Coated PEEK' },
      { k: 'SISTEM PENGGERAK', v: 'Axial-Flux Brushless QDD + Harmonic Strain-Wave Gear' },
      { k: 'SUMBER ENERGI', v: '54V 2.4 kWh Solid-State Li-Si Hot-Swap Pack (IP67)' }
    ],
    subcomponents: [
      { n: '01', title: 'CRANIAL & TORSO COMPUTE', sub: 'LiDAR 360°, Dual RGB-D, Dual NPU 550 TOPS', spec: '14.8 kg' },
      { n: '02', title: 'DORSAL HV BATTERY & SPINE', sub: 'Solid-State 2.4 kWh + 2-DOF Lumbar Gimbal', spec: '11.6 kg' },
      { n: '03', title: 'DUAL BIONIC MANIPULATORS', sub: '7-DOF Lengan ×2 + 11-DOF Tangan Taktil ×2', spec: '13.7 kg' },
      { n: '04', title: 'PELVIS & BIPEDAL LOCOMOTION', sub: 'Hip Cradle Ti-6Al-4V + Linkage Kaki ×2', spec: '24.3 kg' }
    ]
  },

  head: {
    code: 'HD-01 // CRANIAL SENSOR DOME',
    shortLabel: 'HD-01 CRANIAL LIDAR',
    name: 'Kepala & Kubah Sensor Optik LiDAR',
    category: 'PERSEPSI VISUAL & PEMETAAN SLAM 360°',
    desc: 'Unit kepala menampung rangkaian sensor persepsi utama: Solid-State LiDAR 360° di kubah atas, sepasang kamera stereo RGB-D global-shutter berkecepatan 120 fps di balik visor optik, serta 6 mikrofon beamforming untuk lokalisasi suara ruang 3D.',
    schematic: 'optics',
    camDist: 0.72,
    camAngle: { azim: 0.45, elev: 0.14 },
    dimensions: [
      { k: 'DIMENSI (P × L × T)', v: '215 × 172 × 228 mm' },
      { k: 'MASSA KOMPONEN', v: '2.80 kg (4.3% Total)' },
      { k: 'TEBAL CANGKANG', v: '2.2 mm (±0.015 mm CNC)' },
      { k: 'JANGKAUAN SENSOR', v: '0.15 m – 120 m FoV 360°' }
    ],
    materials: [
      { k: 'KUBAH KRANIAL', v: 'Aluminum-Lithium Alloy (Al-Li 2099) Anodized Matte' },
      { k: 'VISOR OPTIK', v: 'Corning Gorilla Glass DX+ Anti-Reflective IR-Pass' },
      { k: 'PENDINGIN INTERNAL', v: 'Vapor-Chamber Copper Heatsink + Fin Magnesium' },
      { k: 'SENSOR UTAMA', v: '128-Ch Solid-State LiDAR, Dual RGB-D, ToF & 6-Mic Array' }
    ],
    subcomponents: [
      { n: '01', title: 'UPPER CRANIAL SHELL', sub: 'Al-Li 2099 CNC Dome · EMI Shielded', spec: 'Ø172 × 110 mm' },
      { n: '02', title: 'OPTICAL STEREO VISOR', sub: 'Gorilla Glass DX+ 940nm IR Transmissive', spec: '154 × 56 × 3 mm' },
      { n: '03', title: 'DUAL RGB-D CAMERA POD', sub: 'Baseline 95 mm · Global Shutter 120 Hz', spec: '128 × 42 × 38 mm' },
      { n: '04', title: 'ACOUSTIC & LIDAR CORE', sub: 'Solid-State Photonic LiDAR + Heatsink', spec: 'Ø118 × 64 mm' }
    ]
  },

  neck: {
    code: 'NK-02 // CERVICAL 3-DOF GIMBAL',
    shortLabel: 'NK-02 CERVICAL NECK',
    name: 'Leher Gimbal Artikulasi 3-Aksis',
    category: 'STABILISASI OPTIK & ORIENTASI KEPALA (3 DOF)',
    desc: 'Mekanisme leher paralel 3-DOF (Pitch ±45°, Roll ±28°, Yaw ±110°) yang menjaga stabilitas horizon kamera layaknya gimbal aktif saat robot berjalan cepat atau menaiki tangga, dilengkapi selubung kabel serat optik berpelindung FEP.',
    schematic: 'gimbal',
    camDist: 0.65,
    camAngle: { azim: 0.65, elev: 0.12 },
    dimensions: [
      { k: 'DIMENSI (Ø × TINGGI)', v: 'Ø106 × 115 mm' },
      { k: 'MASSA KOMPONEN', v: '1.40 kg (2.2% Total)' },
      { k: 'RENTANG GERAK', v: 'Yaw ±110° · Pitch ±45°' },
      { k: 'TORSI PUNCAK', v: '28 Nm · Resolusi 19-bit' }
    ],
    materials: [
      { k: 'POROS & CLEVIS', v: 'Ti-6Al-4V Grade 5 Titanium Machined' },
      { k: 'STRUT STABILISATOR', v: 'Stainless Steel 17-4PH Ground Rods' },
      { k: 'SELUBUNG KABEL', v: 'Braided Aramid / FEP High-Flex Umbilical Sleeve' },
      { k: 'BEARING UTAMA', v: 'THK Crossed-Roller Thin-Section Bearing' }
    ],
    subcomponents: [
      { n: '01', title: 'YAW SLEWING DRIVE', sub: 'Frameless Torque Motor + 19-bit Encoder', spec: 'Ø102 × 32 mm' },
      { n: '02', title: 'DUAL PITCH/ROLL STRUTS', sub: 'Push-Pull Titanium Ball-Joint Linkages', spec: 'Ø14 × 84 mm' },
      { n: '03', title: 'CENTRAL TITANIUM COLUMN', sub: 'Hollow Conduit Core for Coax Data Bus', spec: 'Ø46 × 96 mm' },
      { n: '04', title: 'OPTICAL SLIP-RING BUS', sub: '10 Gbps Ethernet + 24V Logic Power', spec: 'Ø30 × 45 mm' }
    ]
  },

  torso: {
    code: 'TR-03 // THORACIC COMPUTE CORE',
    shortLabel: 'TR-03 THORACIC CORE',
    name: 'Torso Monokok & Inti Komputasi AI',
    category: 'STRUKTUR UTAMA & KOMPUTASI AI 550 TOPS',
    desc: 'Struktur dada monokok menahan beban lengan dan tulang belakang sekaligus melindungi dua modul komputer AI (550 TOPS total) untuk kendali gerak Whole-Body MPC dan model Vision-Language-Action secara lokal tanpa latensi cloud.',
    schematic: 'compute',
    camDist: 1.05,
    camAngle: { azim: 0.5, elev: 0.16 },
    dimensions: [
      { k: 'DIMENSI (L × T × D)', v: '390 × 365 × 255 mm' },
      { k: 'MASSA KOMPONEN', v: '10.60 kg (16.5% Total)' },
      { k: 'TEBAL MONOKOK', v: '3.2 mm Carbon + Rib 6 mm' },
      { k: 'KAPASITAS KOMPUTASI', v: '550 TOPS INT8 · 64 GB LPDDR5X' }
    ],
    materials: [
      { k: 'RANGKA INTERNAL', v: '7075-T6 CNC Pocketed Aluminum Bulkhead' },
      { k: 'PANEL ARMOR DADA', v: 'Toray T800S Autoclave Carbon Fiber + PEEK Matte' },
      { k: 'MANAJEMEN TERMAL', v: 'Micro-Channel Copper Coldplate + Closed-Loop Glycol' },
      { k: 'SENSOR INTERNAL', v: 'Tactical-Grade MEMS IMU + Dual Barometric & Temp' }
    ],
    subcomponents: [
      { n: '01', title: 'STERNUM ARMOR CARAPACE', sub: 'Split Left/Right Composite Impact Plates', spec: '380 × 320 × 3.2 mm' },
      { n: '02', title: 'DUAL AI COMPUTE BLADES', sub: 'Redundant NPU + Real-Time Safety MCU', spec: '210 × 145 × 38 mm' },
      { n: '03', title: 'COLDPLATE RADIATOR CORE', sub: 'Brazed Oxygen-Free Copper Micro-Fin', spec: '190 × 160 × 22 mm' },
      { n: '04', title: 'ETHERCAT MASTER BACKPLANE', sub: '1 kHz Deterministic Bus to 34 Actuators', spec: '165 × 110 × 14 mm' }
    ]
  },

  battery: {
    code: 'BT-04 // DORSAL 54V BATTERY PACK',
    shortLabel: 'BT-04 54V BATTERY',
    name: 'Modul Baterai Punggung Solid-State 54V',
    category: 'PENYIMPANAN ENERGI HOT-SWAPPABLE · 2.4 kWh',
    desc: 'Terpasang pada punggung atas dengan mekanisme pengunci cepat (quick-latch) untuk pergantian di bawah 25 detik. Menggunakan 6 modul sel Solid-State Silicon-Anode berdensitas 340 Wh/kg dengan rumah magnesium tahan api.',
    schematic: 'battery',
    camDist: 0.95,
    camAngle: { azim: 2.75, elev: 0.18 },
    dimensions: [
      { k: 'DIMENSI (L × T × D)', v: '248 × 275 × 112 mm' },
      { k: 'MASSA KOMPONEN', v: '7.80 kg (12.1% Total)' },
      { k: 'KAPASITAS & TEGANGAN', v: '2,420 Wh · 54.0 V Nominal' },
      { k: 'ARUS PUNCAK & DURASI', v: '120 A Cont / 3.6 Jam Operasi' }
    ],
    materials: [
      { k: 'HOUSING PELINDUNG', v: 'Die-Cast Magnesium Alloy AZ91D + Intumescent Liner' },
      { k: 'KIMIA SEL BATERAI', v: 'Solid-State Lithium-Silicon Anode (6 Cell Banks)' },
      { k: 'KONEKTOR DAYA', v: 'Silver-Plated Tellurium Copper Blind-Mate Busbar' },
      { k: 'PROTEKSI & BMS', v: 'ASIL-D Active Cell Balancing + Pyro-Fuse Cutoff' }
    ],
    subcomponents: [
      { n: '01', title: 'DORSAL LOUVERED SHELL', sub: 'AZ91D Magnesium Cover · IP67 Gasket', spec: '248 × 275 × 4.0 mm' },
      { n: '02', title: '6× SOLID-STATE CELL BANKS', sub: '403 Wh per Bank · Thermal Aerogel Barrier', spec: '6× (180 × 38 × 68 mm)' },
      { n: '03', title: 'SMART HV BMS CONTROLLER', sub: 'Cell-Level Voltage/Temp Telemetry @ 200 Hz', spec: '175 × 64 × 16 mm' },
      { n: '04', title: 'BLIND-MATE QUICK LATCH', sub: 'Zero-Spark Pre-Charge Hot-Swap Dock', spec: '110 × 52 × 28 mm' }
    ]
  },

  waist: {
    code: 'SP-05 // LUMBAR 2-DOF AXIAL SPINE',
    shortLabel: 'SP-05 LUMBAR SPINE',
    name: 'Tulang Belakang & Aktuator Pinggang 2-DOF',
    category: 'TRANSMISI BEBAN TORSO & KESEIMBANGAN INTI',
    desc: 'Menghubungkan torso atas dengan panggul melalui sendi universal 2-DOF (Yaw ±75° dan Pitch -15°/+35°). Memungkinkan rotasi pinggang alami untuk mengompensasi momentum ayunan kaki saat berjalan maupun membungkuk mengambil beban.',
    schematic: 'gimbal',
    camDist: 0.85,
    camAngle: { azim: 0.65, elev: 0.1 },
    dimensions: [
      { k: 'DIMENSI (Ø × TINGGI)', v: 'Ø158 × 155 mm' },
      { k: 'MASSA KOMPONEN', v: '3.80 kg (5.9% Total)' },
      { k: 'TORSI PUNCAK', v: '185 Nm Pitch · 140 Nm Yaw' },
      { k: 'RENTANG SUDUT', v: 'Yaw ±75° · Pitch -15° s/d +35°' }
    ],
    materials: [
      { k: 'POROS TULANG BELAKANG', v: '4340 Chromoly Alloy Steel Induction-Hardened' },
      { k: 'RUMAH GIMBAL', v: 'Ti-6Al-4V Forged Yoke + 7075-T6 Flanges' },
      { k: 'PELINDUNG FLEKSIBEL', v: 'Corrugated Polyurethane (TPU) Dust & Pinch Bellows' },
      { k: 'TRANSMISI GIGI', v: 'Dual Harmonic Strain-Wave Ratio 1:80' }
    ],
    subcomponents: [
      { n: '01', title: 'WAIST YAW RING MOTOR', sub: 'Large Hollow-Shaft Axial Flux Motor', spec: 'Ø148 × 46 mm' },
      { n: '02', title: 'LUMBAR PITCH TRUNNION', sub: 'Chromoly Cross-Axis Gimbal Block', spec: '126 × 98 × 72 mm' },
      { n: '03', title: 'FLEXIBLE TPU BELLOWS', sub: '3-Ring Anti-Pinch Elastomer Shroud', spec: 'Ø156 × 95 mm' },
      { n: '04', title: 'HV POWER CONDUIT CORE', sub: 'Shielded 54V 150A Flexible Busbar', spec: 'Ø34 × 150 mm' }
    ]
  },

  shoulder: {
    code: 'SH-06 // SHOULDER 3-DOF QDD POD',
    shortLabel: 'SH-06 QDD SHOULDER',
    name: 'Modul Sendi Bahu 3-DOF Quasi-Direct-Drive',
    category: 'AKTUATOR MANIPULATOR ATAS (KIRI & KANAN)',
    desc: 'Rakitan bahu kompak 3-aksis (Pitch, Roll, Yaw) menggunakan aktuator Quasi-Direct-Drive (QDD) rasio rendah yang bersifat backdrivable—memungkinkan kepatuhan gaya (force compliance) yang aman saat berinteraksi langsung di dekat manusia.',
    schematic: 'actuator',
    camDist: 0.78,
    camAngle: { azim: 0.85, elev: 0.18 },
    dimensions: [
      { k: 'DIMENSI PER SISI', v: 'Ø122 × 136 mm' },
      { k: 'MASSA KOMPONEN', v: '2.40 kg / sisi (Total 4.80 kg)' },
      { k: 'TORSI PUNCAK', v: '115 Nm · Kecepatan 18 rad/s' },
      { k: 'DERAJAT KEBEBASAN', v: '3 DOF / Bahu (Total 6 DOF)' }
    ],
    materials: [
      { k: 'RUMAH STATOR', v: '7075-T6 Hard-Anodized Billet Aluminum' },
      { k: 'LILITAN MOTOR', v: 'High-Fill Square-Wire Oxygen-Free Copper Stator' },
      { k: 'PAULDRON PELINDUNG', v: 'Carbon-Reinforced Polycarbonate Shell (2.5 mm)' },
      { k: 'GEARBOX PLANETARY', v: 'Maraging Steel C300 Helical Stage (1:9 Ratio)' }
    ],
    subcomponents: [
      { n: '01', title: 'DELTOID ARMOR PAULDRON', sub: 'Curved Composite Impact Cap', spec: '136 × 124 × 2.5 mm' },
      { n: '02', title: 'PITCH & ROLL QDD STATORS', sub: 'Dual Outrunner Frameless PMSM Motors', spec: 'Ø112 × 42 mm' },
      { n: '03', title: 'HELICAL PLANETARY CARRIER', sub: 'Low-Inertia Maraging Steel Gearset', spec: 'Ø88 × 26 mm' },
      { n: '04', title: 'DUAL 20-BIT MAGNETIC ENCODER', sub: 'Input/Output Differential Torque Sensing', spec: 'Ø64 × 8 mm' }
    ]
  },

  upper_arm: {
    code: 'UA-07 // HUMERAL STRUCTURAL ARM',
    shortLabel: 'UA-07 UPPER ARM',
    name: 'Lengan Atas Struktural & Tabung Torsi',
    category: 'STRUKTUR PENGHUBUNG BAHU–SIKU',
    desc: 'Tabung struktural serat karbon berdinding tipis namun sangat kaku terhadap puntiran, menghubungkan pod bahu ke sendi siku dengan sensor torsi strain-gauge inline dan penguat rusuk aluminium eksternal.',
    schematic: 'limb',
    camDist: 0.78,
    camAngle: { azim: 1.05, elev: 0.14 },
    dimensions: [
      { k: 'DIMENSI PER SISI', v: 'Ø86 × 265 mm' },
      { k: 'MASSA KOMPONEN', v: '1.80 kg / sisi (Total 3.60 kg)' },
      { k: 'TEBAL TABUNG CFRP', v: '2.8 mm Filament-Wound (±45°)' },
      { k: 'BEBAN TEKUK MAKS', v: '1,450 N Tanpa Defleksi Plastis' }
    ],
    materials: [
      { k: 'TABUNG HUMERAL', v: 'Toray T700/T800 Filament-Wound Carbon Tube' },
      { k: 'FLANGE & RUSUK', v: '7075-T6 CNC Machined End-Yokes' },
      { k: 'CLAMSHELL COVER', v: 'Injection-Molded Matte PEEK-CF30' },
      { k: 'DRIVER LOKAL', v: 'GaN FET 48V Dual-Axis Servo Inverter Inside Tube' }
    ],
    subcomponents: [
      { n: '01', title: 'BICEP/TRICEP CLAMSHELL', sub: 'Two-Piece Removable Service Shroud', spec: '230 × 88 × 2.2 mm' },
      { n: '02', title: 'CFRP TORQUE TUBE', sub: '±45° Cross-Ply Carbon Structural Core', spec: 'Ø62 × 245 mm' },
      { n: '03', title: 'GAN SERVO DRIVER PCB', sub: '98.4% Efficiency High-Frequency Drive', spec: '140 × 44 × 12 mm' },
      { n: '04', title: 'HUMERAL YAW BEARING', sub: 'Upper Arm Axial Rotation Joint', spec: 'Ø78 × 22 mm' }
    ]
  },

  forearm: {
    code: 'FA-08 // ELBOW & TENDON FOREARM',
    shortLabel: 'FA-08 ELBOW & FOREARM',
    name: 'Sendi Siku Harmonik & Lengan Bawah Tendon',
    category: 'AKTUASI SIKU, PERGELANGAN & TENDON JARI',
    desc: 'Mengintegrasikan aktuator siku harmonik (fleksi 145°) dengan rumah lengan bawah meruncing yang menampung 6 aktuator linear mikro penarik tendon baja untuk menggerakkan jari-jari tangan tanpa menambah beban di telapak.',
    schematic: 'actuator',
    camDist: 0.74,
    camAngle: { azim: 0.95, elev: 0.14 },
    dimensions: [
      { k: 'DIMENSI PER SISI', v: 'Ø80 (Taper Ø58) × 255 mm' },
      { k: 'MASSA KOMPONEN', v: '1.90 kg / sisi (Total 3.80 kg)' },
      { k: 'TORSI SIKU & WRIST', v: '78 Nm Siku · 24 Nm Pergelangan' },
      { k: 'DERAJAT KEBEBASAN', v: '1 Siku + 3 Pergelangan (4 DOF)' }
    ],
    materials: [
      { k: 'SENDI SIKU', v: 'Ti-6Al-4V Clevis + Harmonic Drive CSG-20' },
      { k: 'CHASSIS FOREARM', v: 'Thixomolded Magnesium Alloy AZ91D' },
      { k: 'KABEL TENDON', v: 'PTFE-Coated Braided Tungsten-Steel Micro-Tendons' },
      { k: 'PERGELANGAN 2-AXIS', v: 'Differential Bevel Gear Titanium Wrist Gimbal' }
    ],
    subcomponents: [
      { n: '01', title: 'ELBOW HARMONIC ACTUATOR', sub: '78 Nm Strain-Wave Gear + Crossed Roller', spec: 'Ø78 × 54 mm' },
      { n: '02', title: 'TAPERED MAGNESIUM SHELL', sub: 'Lightweight Protective Forearm Housing', spec: '215 × 76 × 2.0 mm' },
      { n: '03', title: 'TENDON LINEAR SERVO BANK', sub: '6× Coreless Brushless Lead-Screw Drives', spec: '125 × 54 × 46 mm' },
      { n: '04', title: 'DIFFERENTIAL WRIST GIMBAL', sub: 'Compact Pitch/Roll/Yaw Wrist Coupling', spec: 'Ø52 × 40 mm' }
    ]
  },

  hand: {
    code: 'HN-09 // 5-FINGER TACTILE HAND',
    shortLabel: 'HN-09 TACTILE HAND',
    name: 'Tangan Bionik 5-Jari bersensor Taktil',
    category: 'MANIPULASI HALUS · 11 DOF PER TANGAN',
    desc: 'Tangan antropomorfik 5-jari dengan ibu jari oposisi aktif dan mekanisme under-actuated tendon-linkage. Setiap ujung jari dilengkapi matriks sensor gaya taktil 3D (0.05 N – 40 N) untuk menggenggam benda rapuh maupun perkakas kerja.',
    schematic: 'hand',
    camDist: 0.54,
    camAngle: { azim: 0.75, elev: 0.15 },
    dimensions: [
      { k: 'DIMENSI (P × L × T)', v: '190 × 92 × 32 mm' },
      { k: 'MASSA KOMPONEN', v: '0.75 kg / tangan (Total 1.50 kg)' },
      { k: 'GAYA GENGGAM', v: '95 N Power Grip · 22 N Pinch' },
      { k: 'DERAJAT KEBEBASAN', v: '11 DOF (6 Aktif + 5 Terkopel)' }
    ],
    materials: [
      { k: 'RUAS JARI (PHALANGES)', v: 'SLS Laser-Sintered Nylon-12 Carbon Filled (PA12-CF)' },
      { k: 'ENGSEL & PIN SENDI', v: 'Ti-6Al-4V Precision Ground Micro-Pins + PEEK Bushings' },
      { k: 'BANTALAN JARI TAKTIL', v: 'Molded Fluoro-Silicone Shore 45A Micro-Dome Skin' },
      { k: 'RANGKA TELAPAK', v: '7075-T6 Monoblock Palm Chassis' }
    ],
    subcomponents: [
      { n: '01', title: 'MONOBLOCK PALM CHASSIS', sub: '7075-T6 Frame + Force Routing Pulleys', spec: '96 × 88 × 26 mm' },
      { n: '02', title: 'OPPOSABLE 3-DOF THUMB', sub: 'Direct Metacarpo-Phalangeal Abduction', spec: '74 × 22 × 19 mm' },
      { n: '03', title: '4× ARTICULATED FINGERS', sub: 'PA12-CF Phalanges with Return Springs', spec: '88 × 17 × 16 mm' },
      { n: '04', title: '5× 3D HALL TACTILE TIPS', sub: '0.05 N Sensitivity Slip-Detection Array', spec: '18 × 15 × 11 mm' }
    ]
  },

  pelvis: {
    code: 'PV-10 // PELVIC 3-DOF HIP CRADLE',
    shortLabel: 'PV-10 HIP CRADLE',
    name: 'Rangka Panggul & Penggerak Pangkal Paha 3-DOF',
    category: 'STRUKTUR BEBAN PUNCAK & AKTUASI PINGGUL',
    desc: 'Titik tumpu struktural terkuat pada robot yang menyatukan beban tubuh atas ke kedua tungkai bawah. Menampung 6 aktuator torsi tinggi (3 DOF per sisi: Hip Yaw, Hip Roll, Hip Pitch) hingga 260 Nm untuk menjaga keseimbangan lateral.',
    schematic: 'actuator',
    camDist: 0.92,
    camAngle: { azim: 0.55, elev: 0.14 },
    dimensions: [
      { k: 'DIMENSI (L × T × D)', v: '346 × 185 × 238 mm' },
      { k: 'MASSA KOMPONEN', v: '6.10 kg (9.5% Total)' },
      { k: 'TORSI PUNCAK HIP', v: '260 Nm Pitch · 210 Nm Roll' },
      { k: 'DERAJAT KEBEBASAN', v: '6 DOF Total (3 Kiri + 3 Kanan)' }
    ],
    materials: [
      { k: 'CRADLE MONOBLOCK', v: 'Forged & 5-Axis CNC Ti-6Al-4V Titanium Cradle' },
      { k: 'ROTOR & HOUSING', v: '7075-T6 Aluminum + Cobalt-Iron (FeCo) Stator Core' },
      { k: 'PELINDUNG PANGGUL', v: 'Carbon-Kevlar Hybrid Impact Skirt (3.0 mm)' },
      { k: 'BEARING BEBAN AKSIAL', v: 'SKF Angular-Contact Duplex Ceramic Ball Bearings' }
    ],
    subcomponents: [
      { n: '01', title: 'TI-6AL-4V PELVIC BRIDGE', sub: '5-Axis Pocketed Titanium Central Frame', spec: '280 × 150 × 165 mm' },
      { n: '02', title: '2× HIP ROLL/YAW PODS', sub: 'Coaxial High-Torque QDD Actuators', spec: 'Ø138 × 68 mm' },
      { n: '03', title: '2× HIP PITCH DRUMS', sub: '260 Nm Axial-Flux Lateral Drive Units', spec: 'Ø146 × 62 mm' },
      { n: '04', title: 'CARBON-KEVLAR HIP SKIRT', sub: 'Modular Exterior Protective Plating', spec: '346 × 140 × 3.0 mm' }
    ]
  },

  thigh: {
    code: 'UL-11 // FEMORAL HIGH-LOAD THIGH',
    shortLabel: 'UL-11 FEMORAL THIGH',
    name: 'Tungkai Atas (Femur) & Penggerak Lutut',
    category: 'PENGGERAK LOKOMOSI UTAMA · 320 Nm KNEE',
    desc: 'Struktur paha berprofil balok kotak berongga (box-beam) untuk rasio kekakuan-terhadap-berat maksimal. Menempatkan motor penggerak lutut lebih dekat ke pangkal paha guna meminimalkan inersia ayunan kaki saat berlari atau melangkah cepat.',
    schematic: 'limb',
    camDist: 0.96,
    camAngle: { azim: 0.75, elev: 0.12 },
    dimensions: [
      { k: 'DIMENSI PER SISI', v: '134 × 124 × 415 mm' },
      { k: 'MASSA KOMPONEN', v: '4.40 kg / sisi (Total 8.80 kg)' },
      { k: 'TORSI PUNCAK LUTUT', v: '320 Nm · Fleksi 0° s/d 142°' },
      { k: 'SAFETY FACTOR BEBAN', v: '4.2× Beban Dinamis Pendaratan' }
    ],
    materials: [
      { k: 'BALOK FEMUR UTAMA', v: '7075-T651 CNC Isogrid-Pocketed Box Beam' },
      { k: 'POROS SENDI LUTUT', v: '17-4PH H900 Precipitation-Hardened Stainless' },
      { k: 'SHROUD PELINDUNG', v: 'Autoclave Twill Carbon Fiber + Elastomer Bumper' },
      { k: 'PENGGERAK LUTUT', v: '2-Stage Planetary Cycloidal Drive + GaN Inverter' }
    ],
    subcomponents: [
      { n: '01', title: 'ISOGRID FEMORAL BEAM', sub: '7075-T651 Structural Box-Section Core', spec: '385 × 82 × 74 mm' },
      { n: '02', title: '320 NM KNEE DRIVE POD', sub: 'High-Torque Cycloidal-Planetary Actuator', spec: 'Ø124 × 76 mm' },
      { n: '03', title: 'DUAL BUSBAR CAPACITOR BANK', sub: 'Regenerative Braking Energy Buffer', spec: '185 × 48 × 24 mm' },
      { n: '04', title: 'ANTERIOR/LATERAL CF SHROUD', sub: 'Quick-Release Carbon Thigh Fairings', spec: '360 × 132 × 2.8 mm' }
    ]
  },

  shin: {
    code: 'LL-12 // TIBIAL LINEAR-LINKAGE LEG',
    shortLabel: 'LL-12 LINEAR LEG',
    name: 'Betis & Mekanisme Linkage Linear Pergelangan',
    category: 'AKTUASI PARALEL BALL-SCREW · INERSIA RENDAH',
    desc: 'Menggunakan sepasang aktuator linear ball-screw paralel di bagian betis atas yang mendorong batang penghubung titanium ke pergelangan kaki. Desain ini memangkas massa ujung kaki secara drastis dan menghasilkan kontrol Pitch & Roll pergelangan yang presisi.',
    schematic: 'limb',
    camDist: 0.9,
    camAngle: { azim: 0.72, elev: 0.1 },
    dimensions: [
      { k: 'DIMENSI PER SISI', v: '110 × 106 × 405 mm' },
      { k: 'MASSA KOMPONEN', v: '3.20 kg / sisi (Total 6.40 kg)' },
      { k: 'GAYA DORONG LINEAR', v: '3,800 N / Rod (190 Nm Ankle)' },
      { k: 'EFISIENSI MEKANIS', v: '94.5% Precision Ground Ball-Screw' }
    ],
    materials: [
      { k: 'KOLOM TIBIA UTAMA', v: 'Ti-6Al-4V Hollow Tapered Truss Frame' },
      { k: 'PUSHROD LINKAGE', v: 'Ti-6Al-4V Rods + Ceramic Spherical Rod-Ends' },
      { k: 'BALL-SCREW SHAFT', v: 'SCM440 Carburized Chromium-Molybdenum Steel' },
      { k: 'PELINDUNG TULANG KERING', v: 'Molded PC-ABS + Sorbothane Shock Pad (5 mm)' }
    ],
    subcomponents: [
      { n: '01', title: 'TI-6AL-4V TIBIAL TRUSS', sub: 'Lightweight Triangulated Shin Spine', spec: '385 × 68 × 64 mm' },
      { n: '02', title: '2× LINEAR BALL-SCREW DRIVES', sub: 'Differential Ankle Pitch & Roll Actuation', spec: 'Ø38 × 240 mm' },
      { n: '03', title: '2× TITANIUM TIE-RODS', sub: 'Zero-Backlash Spherical Bearing Pushrods', spec: 'Ø14 × 275 mm' },
      { n: '04', title: 'ANTERIOR SHIN GUARD', sub: 'Impact-Absorbing Composite Front Plate', spec: '320 × 94 × 4.5 mm' }
    ]
  },

  foot: {
    code: 'FT-13 // 2-DOF FORCE-TORQUE FOOT',
    shortLabel: 'FT-13 FORCE FOOT',
    name: 'Kaki Bionik Pegas Komposit & Sensor Tumpuan',
    category: 'ESTIMASI KONTAK TANAH & ZMP 6-AKSIS',
    desc: 'Telapak kaki berprofil pegas daun komposit serat karbon (carbon leaf-spring) dengan ujung jari terbelah (split-toe) untuk adaptasi permukaan tidak rata, dilengkapi load-cell 6-aksis di pergelangan dan sol karet vulkanisir anti-slip.',
    schematic: 'foot',
    camDist: 0.68,
    camAngle: { azim: 0.68, elev: 0.18 },
    dimensions: [
      { k: 'DIMENSI (P × L × T)', v: '268 × 112 × 85 mm' },
      { k: 'MASSA KOMPONEN', v: '1.50 kg / sisi (Total 3.00 kg)' },
      { k: 'KAPASITAS LOAD CELL', v: 'Fz 2,500 N · Mx/My 160 Nm' },
      { k: 'KOEFISIEN GESEK SOL', v: 'μ ≥ 0.88 (Kering) / 0.72 (Basah)' }
    ],
    materials: [
      { k: 'PELAT PEGAS TELAPAK', v: 'Prepreg E-Glass / Carbon Hybrid Leaf-Spring Plate' },
      { k: 'CLEVIS PERGELANGAN', v: '7075-T6 Billet Ankle Gimbal + Titanium Pins' },
      { k: 'SOL TAPAK BAWAH', v: 'Vulcanized High-Abrasion VibramXS Elastomer Lug' },
      { k: 'SENSOR GAYA/TORSI', v: '17-4PH Monolithic 6-Axis Strain-Gauge F/T Puck' }
    ],
    subcomponents: [
      { n: '01', title: '2-DOF ANKLE UNIVERSAL JOINT', sub: 'Pitch ±40° & Roll ±22° Crossed Axis', spec: '74 × 68 × 48 mm' },
      { n: '02', title: '6-AXIS FORCE/TORQUE PUCK', sub: '2 kHz Real-Time ZMP & Contact Sensor', spec: 'Ø66 × 21 mm' },
      { n: '03', title: 'CARBON LEAF-SPRING ARCH', sub: 'Energy-Return Split-Forefoot Blade', spec: '258 × 106 × 7.5 mm' },
      { n: '04', title: 'VULCANIZED TREAD OUTSOLE', sub: 'Replaceable Multi-Directional Grip Pad', spec: '268 × 112 × 9.0 mm' }
    ]
  }
};

// ============================================================================
// 2. TECHNICAL CROSS-SECTION SVG SCHEMATICS (DYNAMICALLY RENDERED)
// ============================================================================
function renderSchematicSVG(type) {
  const common = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  switch (type) {
    case 'optics':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <circle cx="40" cy="40" r="30" stroke-width="1.4"/>
        <circle cx="40" cy="40" r="22" stroke-width="0.9" stroke-dasharray="3 2"/>
        <rect x="18" y="33" width="44" height="14" rx="7" stroke-width="1.4"/>
        <circle cx="29" cy="40" r="4.5" stroke="var(--accent)" stroke-width="1.6"/>
        <circle cx="51" cy="40" r="4.5" stroke="var(--accent)" stroke-width="1.6"/>
        <line x1="40" y1="6" x2="40" y2="16" stroke="var(--accent)" stroke-width="1.4"/>
        <line x1="15" y1="20" x2="23" y2="26" stroke-width="0.9"/>
        <line x1="65" y1="20" x2="57" y2="26" stroke-width="0.9"/>
      </svg>`;
    case 'compute':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <polygon points="16,16 64,16 68,32 60,66 20,66 12,32" stroke-width="1.4"/>
        <rect x="25" y="25" width="30" height="24" stroke="var(--accent)" stroke-width="1.5"/>
        <line x1="25" y1="33" x2="55" y2="33" stroke-width="0.9"/>
        <line x1="25" y1="41" x2="55" y2="41" stroke-width="0.9"/>
        <line x1="33" y1="18" x2="33" y2="25" stroke-width="1.1"/>
        <line x1="40" y1="18" x2="40" y2="25" stroke-width="1.1"/>
        <line x1="47" y1="18" x2="47" y2="25" stroke-width="1.1"/>
        <circle cx="40" cy="57" r="4" stroke="var(--accent)" stroke-width="1.4"/>
      </svg>`;
    case 'battery':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <rect x="16" y="14" width="48" height="54" rx="4" stroke-width="1.5"/>
        <rect x="22" y="22" width="10" height="17" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="35" y="22" width="10" height="17" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="48" y="22" width="10" height="17" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="22" y="43" width="10" height="17" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="35" y="43" width="10" height="17" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="48" y="43" width="10" height="17" stroke="var(--accent)" stroke-width="1.3"/>
        <line x1="30" y1="10" x2="50" y2="10" stroke-width="2"/>
      </svg>`;
    case 'gimbal':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <ellipse cx="40" cy="22" rx="22" ry="7" stroke-width="1.3"/>
        <ellipse cx="40" cy="58" rx="24" ry="8" stroke-width="1.3"/>
        <line x1="25" y1="26" x2="22" y2="55" stroke="var(--accent)" stroke-width="1.5"/>
        <line x1="55" y1="26" x2="58" y2="55" stroke="var(--accent)" stroke-width="1.5"/>
        <rect x="34" y="24" width="12" height="32" stroke-width="1.2"/>
        <circle cx="40" cy="40" r="5" stroke="var(--accent)" stroke-width="1.4"/>
      </svg>`;
    case 'actuator':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <circle cx="40" cy="40" r="29" stroke-width="1.5"/>
        <circle cx="40" cy="40" r="21" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="4 2"/>
        <circle cx="40" cy="40" r="12" stroke-width="1.3"/>
        <circle cx="40" cy="40" r="4" fill="var(--accent)"/>
        <line x1="40" y1="11" x2="40" y2="20" stroke-width="1.1"/>
        <line x1="40" y1="60" x2="40" y2="69" stroke-width="1.1"/>
        <line x1="11" y1="40" x2="20" y2="40" stroke-width="1.1"/>
        <line x1="60" y1="40" x2="69" y2="40" stroke-width="1.1"/>
      </svg>`;
    case 'limb':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <circle cx="40" cy="15" r="7" stroke="var(--accent)" stroke-width="1.4"/>
        <circle cx="40" cy="65" r="7" stroke="var(--accent)" stroke-width="1.4"/>
        <rect x="31" y="22" width="18" height="36" rx="3" stroke-width="1.4"/>
        <line x1="25" y1="20" x2="25" y2="60" stroke-width="1.1" stroke-dasharray="3 2"/>
        <line x1="55" y1="20" x2="55" y2="60" stroke-width="1.1" stroke-dasharray="3 2"/>
        <line x1="35" y1="27" x2="45" y2="53" stroke-width="0.9"/>
        <line x1="45" y1="27" x2="35" y2="53" stroke-width="0.9"/>
      </svg>`;
    case 'hand':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <rect x="26" y="40" width="28" height="24" rx="4" stroke-width="1.5"/>
        <line x1="29" y1="40" x2="27" y2="17" stroke-width="2"/>
        <line x1="36" y1="40" x2="36" y2="13" stroke-width="2"/>
        <line x1="44" y1="40" x2="44" y2="15" stroke-width="2"/>
        <line x1="51" y1="40" x2="53" y2="20" stroke-width="2"/>
        <polyline points="26,52 15,43 13,34" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="27" cy="17" r="2" fill="var(--accent)"/>
        <circle cx="36" cy="13" r="2" fill="var(--accent)"/>
        <circle cx="44" cy="15" r="2" fill="var(--accent)"/>
        <circle cx="53" cy="20" r="2" fill="var(--accent)"/>
      </svg>`;
    case 'foot':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <line x1="32" y1="12" x2="32" y2="38" stroke-width="1.6"/>
        <circle cx="32" cy="40" r="6" stroke="var(--accent)" stroke-width="1.5"/>
        <path d="M16 58 Q32 45 68 58 L68 64 L16 64 Z" stroke-width="1.5"/>
        <line x1="16" y1="64" x2="68" y2="64" stroke="var(--accent)" stroke-width="2.2"/>
      </svg>`;
    case 'feline':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <polygon points="55,14 60,24 52,24" stroke="var(--accent)" stroke-width="1.3"/>
        <polygon points="65,14 68,24 61,24" stroke="var(--accent)" stroke-width="1.3"/>
        <ellipse cx="60" cy="30" rx="8" ry="6" stroke-width="1.4"/>
        <path d="M22,38 Q40,32 54,34 L54,46 Q38,48 22,46 Z" stroke-width="1.5"/>
        <path d="M22,40 Q10,36 8,22" stroke="var(--accent)" stroke-width="1.5"/>
        <polyline points="50,46 54,58 56,68" stroke-width="1.5"/>
        <polyline points="44,46 46,58 48,68" stroke-width="1.3"/>
        <polyline points="28,46 22,56 26,68" stroke-width="1.5"/>
        <polyline points="22,46 16,56 20,68" stroke-width="1.3"/>
      </svg>`;
    case 'angel':
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <circle cx="40" cy="17" r="5" stroke-width="1.4"/>
        <path d="M33,26 Q16,10 6,20 Q12,38 28,44 Z" stroke="var(--accent)" stroke-width="1.3"/>
        <path d="M47,26 Q64,10 74,20 Q68,38 52,44 Z" stroke="var(--accent)" stroke-width="1.3"/>
        <rect x="33" y="24" width="14" height="20" rx="3" stroke-width="1.4"/>
        <polyline points="36,44 31,55 36,64" stroke-width="1.5"/>
        <polyline points="44,44 47,57 45,69" stroke-width="1.5"/>
      </svg>`;
    default:
      return `<svg width="72" height="72" viewBox="0 0 80 80" ${common}>
        <circle cx="40" cy="14" r="6" stroke="var(--accent)" stroke-width="1.5"/>
        <rect x="30" y="23" width="20" height="22" rx="3" stroke-width="1.5"/>
        <line x1="30" y1="26" x2="20" y2="44" stroke-width="1.5"/>
        <line x1="50" y1="26" x2="60" y2="44" stroke-width="1.5"/>
        <line x1="35" y1="45" x2="32" y2="69" stroke-width="1.6"/>
        <line x1="45" y1="45" x2="48" y2="69" stroke-width="1.6"/>
      </svg>`;
  }
}

// ============================================================================
// 3. THREE.JS SCENE, MATERIALS & PROCEDURAL CAD HUMANOID BUILDER
// ============================================================================
const canvas = document.getElementById('robotCanvas');
const stageEl = document.getElementById('viewportStage');
const calloutSvg = document.getElementById('calloutSvg');
const calloutLabels = document.getElementById('calloutLabels');
const tooltipEl = document.getElementById('partTooltip');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(38, 1, 0.08, 40);
camera.position.set(1.76, 1.34, 2.93);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.enablePan = true;
controls.screenSpacePanning = true;
controls.minDistance = 0.38;
controls.maxDistance = 5.6;
controls.target.set(0, 0.86, 0);

// Studio & CAD Drafting Lighting
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x8d968e, 0.85);
hemiLight.position.set(0, 5, 0);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfffcf5, 1.05);
keyLight.position.set(3.2, 4.5, 3.6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 12;
keyLight.shadow.camera.left = -1.6;
keyLight.shadow.camera.right = 1.6;
keyLight.shadow.camera.top = 2.4;
keyLight.shadow.camera.bottom = -0.5;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x8fd8ff, 0.55);
rimLight.position.set(-3.0, 2.4, -2.8);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.35);
fillLight.position.set(-2.2, 1.0, 2.4);
scene.add(fillLight);

// Floor Drafting Grid & Shadow Receiver
const floorGroup = new THREE.Group();
scene.add(floorGroup);

const shadowPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 12),
  new THREE.ShadowMaterial({ opacity: 0.16 })
);
shadowPlane.rotation.x = -Math.PI / 2;
shadowPlane.receiveShadow = true;
floorGroup.add(shadowPlane);

let gridHelperMain = new THREE.GridHelper(8, 32, 0x3b433e, 0xb8beb3);
gridHelperMain.material.transparent = true;
gridHelperMain.material.opacity = 0.45;
floorGroup.add(gridHelperMain);

// Subtle circular calibration platform ring under robot feet
const ringGeo = new THREE.RingGeometry(0.56, 0.575, 64);
const ringMat = new THREE.MeshBasicMaterial({
  color: 0xc92a2a,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.55
});
const platformRing = new THREE.Mesh(ringGeo, ringMat);
platformRing.rotation.x = -Math.PI / 2;
platformRing.position.y = 0.002;
floorGroup.add(platformRing);

// Shared Material Palette — Sleek Pearl-Alabaster Armor & Deep Gunmetal Endoskeleton
const BASE_MATS = {
  shellArmor: new THREE.MeshStandardMaterial({
    color: 0xeaecef,
    roughness: 0.34,
    metalness: 0.16
  }),
  shellSecondary: new THREE.MeshStandardMaterial({
    color: 0xc8cfd4,
    roughness: 0.38,
    metalness: 0.28
  }),
  titaniumFrame: new THREE.MeshStandardMaterial({
    color: 0x4b535a,
    roughness: 0.36,
    metalness: 0.72
  }),
  darkCarbon: new THREE.MeshStandardMaterial({
    color: 0x20252a,
    roughness: 0.46,
    metalness: 0.42
  }),
  copperCoil: new THREE.MeshStandardMaterial({
    color: 0xa63a2e,
    roughness: 0.32,
    metalness: 0.68
  }),
  visorGlass: new THREE.MeshStandardMaterial({
    color: 0x11161b,
    roughness: 0.14,
    metalness: 0.90
  }),
  glowLed: new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.85,
    roughness: 0.2
  }),
  chromeRod: new THREE.MeshStandardMaterial({
    color: 0xd4dce0,
    roughness: 0.18,
    metalness: 0.92
  })
};

const EDGE_MAT_DEFAULT = new THREE.LineBasicMaterial({
  color: 0x1e2428,
  transparent: true,
  opacity: 0.34
});

// Multi-Unit Registry (supports switching between LH-H1 "AURA" and LH-H12 "MARSS")
const units = {
  aura: {
    key: 'aura',
    pickableMeshes: [],
    allPartRecords: [],
    partAnchors: {},
    root: null,
    rig: null,
    dimGroup: null,
    dimLines: [],
    dimAnchors: { height: null, span: null },
    PART_ORDER,
    PART_REGISTRY,
    CALLOUT_PARTS: [
      { id: 'head', side: 'right' },
      { id: 'torso', side: 'right' },
      { id: 'battery', side: 'left' },
      { id: 'shoulder', side: 'right' },
      { id: 'forearm', side: 'left' },
      { id: 'hand', side: 'right' },
      { id: 'pelvis', side: 'right' },
      { id: 'thigh', side: 'left' },
      { id: 'shin', side: 'right' },
      { id: 'foot', side: 'right' }
    ],
    SUBSYSTEM_PILLS: [
      { id: 'full', label: 'FULL ASSEMBLY' },
      { id: 'head', label: 'HEAD' },
      { id: 'torso', label: 'TORSO' },
      { id: 'battery', label: 'BATTERY' },
      { id: 'shoulder', label: 'SHOULDER' },
      { id: 'forearm', label: 'FOREARM' },
      { id: 'hand', label: 'HAND' },
      { id: 'pelvis', label: 'PELVIS' },
      { id: 'thigh', label: 'THIGH' },
      { id: 'shin', label: 'SHIN' },
      { id: 'foot', label: 'FOOT' }
    ],
    MOTION_LABELS: {
      walk: 'BIPEDAL WALKING GAIT',
      dex: 'DEXTERITY & SENSOR DIAGNOSTIC',
      squat: 'DYNAMIC AGILITY SQUAT TEST',
      pose: 'CALIBRATION REFERENCE POSE'
    },
    MOTION_BUTTONS: [
      { id: 'walk', label: 'WALK GAIT' },
      { id: 'dex', label: 'DEXTERITY' },
      { id: 'squat', label: 'AGILITY SQUAT' },
      { id: 'pose', label: 'REF POSE' }
    ],
    CAM_PRESETS: {
      iso: { azim: 0.56, elev: 0.16, dist: 3.35 },
      front: { azim: 0.0, elev: 0.06, dist: 3.25 },
      side: { azim: Math.PI / 2, elev: 0.06, dist: 3.25 },
      back: { azim: Math.PI, elev: 0.08, dist: 3.25 },
      top: { azim: 0.0, elev: 1.32, dist: 3.45 }
    },
    UNIT_META: {
      title: 'HUMANOID ROBOTICS SIMULATOR',
      rev: 'REV 04.2',
      subtitle: 'PROTOTYPE INSPECTION & KINEMATIC BENCH · SERIES LH-H1 "AURA"',
      unitId: 'LH-H1-04',
      modelTag: 'MODEL LH-H1 "AURA"',
      heightText: '1,740 mm',
      massText: '64.40 kg',
      dofText: '42 JOINTS',
      peakTorqueText: '360 Nm',
      defaultTarget: [0, 0.86, 0],
      dimHeightText: '1,740 mm',
      dimSpanText: '580 mm SPAN',
      baseZoomDist: 3.35,
      baseGrf: 631.8,
      centerParts: ['head', 'neck', 'torso', 'battery', 'waist', 'pelvis']
    }
  },
  marss: null,
  arins: null
};

let buildTarget = units.aura;

/**
 * Helper: Creates a CAD mesh with crisp technical EdgesGeometry outline and registers it
 * for part picking, X-Ray mode, Isolation mode, and Exploded View animation.
 */
function addCadPart(parent, geometry, baseMatKey, partId, options = {}) {
  const {
    layer = 'shell', // 'shell' | 'internal' | 'visor'
    pos = [0, 0, 0],
    rot = [0, 0, 0],
    scale = [1, 1, 1],
    explode = [0, 0, 0],
    edges = true,
    edgeThreshold = 28,
    castShadow = true
  } = options;

  const mat = BASE_MATS[baseMatKey].clone();
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;

  let edgeLines = null;
  if (edges) {
    const edgeGeo = new THREE.EdgesGeometry(geometry, edgeThreshold);
    edgeLines = new THREE.LineSegments(edgeGeo, EDGE_MAT_DEFAULT.clone());
    mesh.add(edgeLines);
  }

  const record = {
    mesh,
    mat,
    baseColorHex: mat.color.getHex(),
    baseEmissiveHex: mat.emissive ? mat.emissive.getHex() : 0x000000,
    baseOpacity: mat.opacity,
    edgeLines,
    partId,
    layer,
    basePos: new THREE.Vector3(pos[0], pos[1], pos[2]),
    explodeVec: new THREE.Vector3(explode[0], explode[1], explode[2])
  };

  mesh.userData.partRecord = record;
  mesh.userData.partId = partId;

  parent.add(mesh);
  buildTarget.pickableMeshes.push(mesh);
  buildTarget.allPartRecords.push(record);
  return mesh;
}

function registerAnchor(partId, obj, offset = [0, 0, 0]) {
  const anchor = new THREE.Object3D();
  anchor.position.set(offset[0], offset[1], offset[2]);
  obj.add(anchor);
  buildTarget.partAnchors[partId] = anchor;
  return anchor;
}

// ============================================================================
// SCULPTURAL ANATOMICAL GEOMETRY GENERATORS
// ============================================================================

/**
 * Lofts an organic 3D anatomical volume across multiple cross-section slices.
 * Each slice: { y, rx, rzFront, rzBack, cx=0, cz=0, tiltX=0, square=0 }
 */
function createAnatomicalLoft(slices, radialSegs = 28) {
  const positions = [];
  const indices = [];
  const ringCount = slices.length;

  for (let i = 0; i < ringCount; i++) {
    const s = slices[i];
    const cx = s.cx || 0;
    const cz = s.cz || 0;
    const rzF = s.rzFront !== undefined ? s.rzFront : s.rz;
    const rzB = s.rzBack !== undefined ? s.rzBack : s.rz;
    const tiltX = s.tiltX || 0; // Slants Y along X (e.g. high outer hip crest!)
    const tiltZ = s.tiltZ || 0; // Slants Y along Z
    const sq = s.square || 0;   // Superellipse factor for subtle mechanical flats

    for (let j = 0; j <= radialSegs; j++) {
      const theta = (j / radialSegs) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const nx = Math.sign(cosT) * Math.pow(Math.abs(cosT), 1 - sq * 0.35);
      const nz = Math.sign(sinT) * Math.pow(Math.abs(sinT), 1 - sq * 0.35);

      const x = cx + nx * s.rx;
      const z = cz + nz * (sinT >= 0 ? rzF : rzB);
      const y = s.y + nx * tiltX + nz * tiltZ;
      positions.push(x, y, z);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < ringCount - 1; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  // Cap top & bottom cleanly
  const topCenterIdx = positions.length / 3;
  const sTop = slices[0];
  positions.push(sTop.cx || 0, sTop.y, sTop.cz || 0);
  for (let j = 0; j < radialSegs; j++) {
    indices.push(topCenterIdx, j + 1, j);
  }

  const botCenterIdx = positions.length / 3;
  const sBot = slices[ringCount - 1];
  const lastRing = (ringCount - 1) * stride;
  positions.push(sBot.cx || 0, sBot.y, sBot.cz || 0);
  for (let j = 0; j < radialSegs; j++) {
    indices.push(botCenterIdx, lastRing + j, lastRing + j + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Extrudes a 2D armor plate silhouette with bevels and bends it around Y cylinder
 * so chest, abdomen, and pelvic armor wrap organically around the body.
 */
function createCurvedPlateGeo(pts2D, thickness = 0.022, bevel = 0.006, bendRadius = 0.24) {
  const shape = new THREE.Shape();
  pts2D.forEach(([x, y], idx) => {
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 12
  });

  // Subdivide/bend vertices along X around bendRadius
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);
    if (bendRadius > 0.01) {
      const angle = vx / bendRadius;
      const r = bendRadius + vz;
      pos.setX(i, Math.sin(angle) * r);
      pos.setZ(i, Math.cos(angle) * r - bendRadius);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a smooth curved hydraulic cable / synthetic muscle tendon tube
 */
function createTendonGeo(pointsArray, radius = 0.0065) {
  const curve = new THREE.CatmullRomCurve3(
    pointsArray.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );
  return new THREE.TubeGeometry(curve, 16, radius, 8, false);
}

/**
 * Adds a signature circular servo rotor joint assembly (Shoulder, Hip, Knee, Wrist, Ankle)
 */
function addRotaryServoDisc(parent, partId, radius, width, pos, rot = [0, 0, Math.PI / 2], explode = [0, 0, 0]) {
  addCadPart(parent, new THREE.CylinderGeometry(radius, radius, width, 24), 'darkCarbon', partId, {
    layer: 'internal', pos, rot
  });
  addCadPart(parent, new THREE.CylinderGeometry(radius * 0.78, radius * 0.78, width * 1.06, 24), 'titaniumFrame', partId, {
    layer: 'internal', pos, rot
  });
  addCadPart(parent, new THREE.CylinderGeometry(radius * 0.50, radius * 0.50, width * 1.12, 20), 'shellSecondary', partId, {
    layer: 'shell', pos, rot, explode, edgeThreshold: 22
  });
}

// ============================================================================
// BUILD ARTICULATED BIONIC HUMANOID RIG (EXACT 1.74m HEIGHT — REF DESIGN)
// ============================================================================
const robotRoot = new THREE.Group();
scene.add(robotRoot);

const rig = {
  pelvis: new THREE.Group(),
  waistYaw: new THREE.Group(),
  waistPitch: new THREE.Group(),
  torso: new THREE.Group(),
  batteryGroup: new THREE.Group(),
  neck: new THREE.Group(),
  head: new THREE.Group(),
  left: {},
  right: {}
};

// Hip center at y = 0.905 m -> crown of head reaches y = 1.740 m
rig.pelvis.position.set(0, 0.905, 0);
robotRoot.add(rig.pelvis);

// --- 1. PELVIS & ANATOMICAL HIP CRADLE (PV-10) ---
{
  const p = rig.pelvis;
  // Internal dark gunmetal mechanical pelvic core
  const pelvisCoreGeo = createAnatomicalLoft([
    { y: 0.068, rx: 0.118, rzFront: 0.074, rzBack: 0.082, square: 0.3 },
    { y: 0.015, rx: 0.132, rzFront: 0.078, rzBack: 0.092, square: 0.25 },
    { y: -0.042, rx: 0.085, rzFront: 0.068, rzBack: 0.076, square: 0.3 },
    { y: -0.078, rx: 0.044, rzFront: 0.052, rzBack: 0.055, square: 0.4 }
  ], 24);
  addCadPart(p, pelvisCoreGeo, 'darkCarbon', 'pelvis', {
    layer: 'internal', edges: false
  });

  // Left & Right Circular Hip Servo Rotor Drums (Signature detail in Image 1 & 3)
  [-1, 1].forEach((s) => {
    addCadPart(p, new THREE.CylinderGeometry(0.052, 0.052, 0.068, 22), 'copperCoil', 'pelvis', {
      layer: 'internal', pos: [s * 0.102, -0.014, 0], rot: [0, 0, Math.PI / 2]
    });
    addRotaryServoDisc(p, 'pelvis', 0.058, 0.042, [s * 0.118, -0.014, 0], [0, 0, Math.PI / 2], [s * 0.06, 0, 0]);
    // Upper iliac hip crest side wing
    const hipWingGeo = createCurvedPlateGeo([
      [-0.038, 0.02], [0.038, 0.04], [0.044, -0.03], [-0.032, -0.045]
    ], 0.016, 0.004, 0.16);
    addCadPart(p, hipWingGeo, 'shellArmor', 'pelvis', {
      layer: 'shell',
      pos: [s * 0.138, 0.028, 0],
      rot: [0, s * Math.PI * 0.5, 0],
      explode: [s * 0.09, 0.02, 0]
    });
  });

  // Iconic Triangular / Shield Anterior Pelvic Codpiece (Image 3 centerpiece!)
  const codpieceGeo = createCurvedPlateGeo([
    [-0.074, 0.072],
    [0.074, 0.072],
    [0.082, 0.032],
    [0.044, -0.062],
    [0.024, -0.086],
    [-0.024, -0.086],
    [-0.044, -0.062],
    [-0.082, 0.032]
  ], 0.022, 0.006, 0.22);
  addCadPart(p, codpieceGeo, 'shellArmor', 'pelvis', {
    layer: 'shell', pos: [0, 0.004, 0.072], rot: [0.08, 0, 0], explode: [0, 0, 0.11]
  });

  // Contoured Rear Gluteal Armor Shell (Image 1 smooth rounded glute profile)
  const gluteGeo = createAnatomicalLoft([
    { y: 0.065, rx: 0.115, rzFront: 0.02, rzBack: 0.065 },
    { y: 0.010, rx: 0.128, rzFront: 0.02, rzBack: 0.098 },
    { y: -0.048, rx: 0.105, rzFront: 0.02, rzBack: 0.082 },
    { y: -0.075, rx: 0.052, rzFront: 0.01, rzBack: 0.045 }
  ], 22);
  addCadPart(p, gluteGeo, 'shellSecondary', 'pelvis', {
    layer: 'shell', pos: [0, 0, -0.022], explode: [0, 0, -0.10], edges: false
  });

  registerAnchor('pelvis', p, [0.11, 0.01, 0.07]);
}

// --- 2. EXPOSED MUSCULAR WAIST, SPINE & HYDRAULIC TENDONS (SP-05) ---
rig.waistYaw.position.set(0, 0.072, 0);
rig.pelvis.add(rig.waistYaw);
rig.waistPitch.position.set(0, 0.068, 0);
rig.waistYaw.add(rig.waistPitch);
{
  // Narrow athletic mechanical waist column & vertebral discs (Image 2 & Image 3)
  const waistCoreGeo = createAnatomicalLoft([
    { y: 0.135, rx: 0.098, rzFront: 0.068, rzBack: 0.072, square: 0.25 },
    { y: 0.070, rx: 0.084, rzFront: 0.058, rzBack: 0.064, square: 0.2 },
    { y: 0.000, rx: 0.094, rzFront: 0.064, rzBack: 0.068, square: 0.25 }
  ], 22);
  addCadPart(rig.waistYaw, waistCoreGeo, 'darkCarbon', 'waist', {
    layer: 'internal', edges: false
  });

  // Segmented Titanium Vertebral Rings
  [0.022, 0.055, 0.088, 0.120].forEach((yVal, idx) => {
    addCadPart(rig.waistYaw, new THREE.CylinderGeometry(0.088 - idx * 0.002, 0.090 - idx * 0.002, 0.014, 20), 'titaniumFrame', 'waist', {
      layer: 'internal', pos: [0, yVal, -0.004], edgeThreshold: 35
    });
  });

  // Internal axial-flux copper stator
  addCadPart(rig.waistYaw, new THREE.CylinderGeometry(0.056, 0.056, 0.042, 20), 'copperCoil', 'waist', {
    layer: 'internal', pos: [0, 0.055, 0]
  });

  // Exposed Lateral Oblique Hydraulic Pistons & Braided Tendon Cables (Signature Image 3 waist!)
  [-1, 1].forEach((s) => {
    // Chrome hydraulic piston shaft & dark cylinder barrel
    addCadPart(rig.waistYaw, new THREE.CylinderGeometry(0.011, 0.012, 0.085, 12), 'titaniumFrame', 'waist', {
      layer: 'shell', pos: [s * 0.088, 0.042, 0.028], rot: [-0.14, 0, -s * 0.16], explode: [s * 0.06, 0, 0], edges: false
    });
    addCadPart(rig.waistYaw, new THREE.CylinderGeometry(0.006, 0.006, 0.095, 10), 'chromeRod', 'waist', {
      layer: 'internal', pos: [s * 0.095, 0.085, 0.018], rot: [-0.14, 0, -s * 0.16], edges: false
    });

    // Curved braided tendon cables sweeping from ribs to pelvis
    const cable1 = createTendonGeo([
      [s * 0.112, 0.135, 0.015],
      [s * 0.098, 0.072, 0.036],
      [s * 0.104, 0.005, 0.025]
    ], 0.0065);
    addCadPart(rig.waistYaw, cable1, 'darkCarbon', 'waist', {
      layer: 'shell', explode: [s * 0.05, 0, 0.03], edges: false
    });

    const cable2 = createTendonGeo([
      [s * 0.115, 0.130, -0.025],
      [s * 0.102, 0.068, -0.012],
      [s * 0.110, 0.005, -0.028]
    ], 0.0055);
    addCadPart(rig.waistYaw, cable2, 'titaniumFrame', 'waist', {
      layer: 'internal', edges: false
    });
  });

  registerAnchor('waist', rig.waistYaw, [-0.095, 0.065, 0.04]);
}

// --- 3. V-TAPER ANATOMICAL THORACIC CHEST & ABDOMINAL HATCH (TR-03) ---
rig.torso.position.set(0, 0.052, 0);
rig.waistPitch.add(rig.torso);
{
  const t = rig.torso;
  // Internal Sculpted V-Taper Ribcage Chassis
  const ribcageGeo = createAnatomicalLoft([
    { y: 0.340, rx: 0.135, rzFront: 0.075, rzBack: 0.078, square: 0.3 },
    { y: 0.265, rx: 0.168, rzFront: 0.102, rzBack: 0.095, square: 0.35 },
    { y: 0.175, rx: 0.150, rzFront: 0.096, rzBack: 0.088, square: 0.3 },
    { y: 0.080, rx: 0.118, rzFront: 0.078, rzBack: 0.076, square: 0.25 },
    { y: 0.010, rx: 0.102, rzFront: 0.068, rzBack: 0.070, square: 0.25 }
  ], 26);
  addCadPart(t, ribcageGeo, 'darkCarbon', 'torso', {
    layer: 'internal', edges: false
  });

  // Internal 550 TOPS Dual AI Compute Core & Micro-Channel Copper Coldplate (Revealed in X-Ray & Explode!)
  addCadPart(t, new THREE.BoxGeometry(0.165, 0.155, 0.036), 'copperCoil', 'torso', {
    layer: 'internal', pos: [0, 0.195, 0.062], explode: [0, 0, 0.05]
  });
  addCadPart(t, new THREE.BoxGeometry(0.185, 0.18, 0.042), 'titaniumFrame', 'torso', {
    layer: 'internal', pos: [0, 0.195, 0.02]
  });

  // Broad Sculpted Pearl-White Pectoral & Collarbone Carapace (Image 3 Hero Chest — Zero-clipping Multi-Panel!)
  // Smooth anatomical upper pectoral base shell
  const chestCarapaceLoft = createAnatomicalLoft([
    { y: 0.334, rx: 0.128, rzFront: 0.080, rzBack: 0.082, square: 0.35 },
    { y: 0.285, rx: 0.174, rzFront: 0.112, rzBack: 0.098, square: 0.40 },
    { y: 0.220, rx: 0.168, rzFront: 0.116, rzBack: 0.094, square: 0.38 },
    { y: 0.168, rx: 0.146, rzFront: 0.100, rzBack: 0.088, square: 0.32 }
  ], 30);
  addCadPart(t, chestCarapaceLoft, 'shellArmor', 'torso', {
    layer: 'shell',
    explode: [0, 0.04, 0.10],
    edges: false
  });

  // Left & Right Symmetric Beveled Pectoral Armor Plates + Collarbone Yoke (Crisp CAD panel seams!)
  [-1, 1].forEach((s) => {
    const pecPlateGeo = createCurvedPlateGeo([
      [s * 0.014, 0.056],
      [s * 0.084, 0.068],
      [s * 0.148, 0.036],
      [s * 0.136, -0.044],
      [s * 0.066, -0.056],
      [s * 0.044, -0.010],
      [s * 0.014, -0.008]
    ], 0.018, 0.005, 0.34);
    addCadPart(t, pecPlateGeo, 'shellArmor', 'torso', {
      layer: 'shell',
      pos: [0, 0.242, 0.104],
      rot: [-0.08, 0, 0],
      explode: [s * 0.06, 0.03, 0.14],
      edgeThreshold: 24
    });

    // Lateral Rib Sub-Panels
    const latPlate = createCurvedPlateGeo([
      [-0.044, 0.075], [0.044, 0.060], [0.034, -0.075], [-0.038, -0.055]
    ], 0.016, 0.004, 0.22);
    addCadPart(t, latPlate, 'shellSecondary', 'torso', {
      layer: 'shell',
      pos: [s * 0.146, 0.148, 0.006],
      rot: [0, s * Math.PI * 0.48, -s * 0.12],
      explode: [s * 0.11, 0, 0]
    });

    // Sculpted Clavicle / Collarbone Rim framing the dark neck tendons (Image 3!)
    const collarRim = createCurvedPlateGeo([
      [s * 0.038, 0.022],
      [s * 0.126, 0.006],
      [s * 0.118, -0.022],
      [s * 0.044, -0.014]
    ], 0.022, 0.005, 0.32);
    addCadPart(t, collarRim, 'shellArmor', 'torso', {
      layer: 'shell',
      pos: [0, 0.324, 0.072],
      rot: [-0.35, 0, 0],
      explode: [s * 0.04, 0.09, 0.06]
    });
  });

  // Central Chamfered Hexagonal/Trapezoidal Abdominal Core Hatch (Image 3 Centerpiece!)
  const abHatchGeo = createCurvedPlateGeo([
    [-0.048, 0.078],
    [0.048, 0.078],
    [0.068, 0.034],
    [0.048, -0.072],
    [0.026, -0.088],
    [-0.026, -0.088],
    [-0.048, -0.072],
    [-0.068, 0.034]
  ], 0.022, 0.006, 0.30);
  addCadPart(t, abHatchGeo, 'shellArmor', 'torso', {
    layer: 'shell',
    pos: [0, 0.126, 0.088],
    rot: [0.04, 0, 0],
    explode: [0, -0.02, 0.17],
    edgeThreshold: 22
  });
  // Recessed inner hatch detail plate
  const innerAbPlate = createCurvedPlateGeo([
    [-0.028, 0.042], [0.028, 0.042], [0.036, 0.012], [0.024, -0.045], [-0.024, -0.045], [-0.036, 0.012]
  ], 0.008, 0.003, 0.30);
  addCadPart(t, innerAbPlate, 'shellSecondary', 'torso', {
    layer: 'shell',
    pos: [0, 0.128, 0.106],
    rot: [0.04, 0, 0],
    explode: [0, -0.02, 0.20],
    edgeThreshold: 20
  });

  registerAnchor('torso', t, [0.12, 0.23, 0.11]);
}

// --- 4. SCULPTED DORSAL SCAPULAR BACKPACK & 54V BATTERY CORE (BT-04) ---
rig.batteryGroup.position.set(0, 0.195, -0.088);
rig.torso.add(rig.batteryGroup);
{
  const b = rig.batteryGroup;
  // Internal 6× Solid-State Li-Si Cell Banks
  addCadPart(b, new THREE.BoxGeometry(0.19, 0.21, 0.022), 'titaniumFrame', 'battery', {
    layer: 'internal', pos: [0, 0, 0.01]
  });
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const cx = (col - 1) * 0.056;
      const cy = (row - 0.5) * 0.088;
      addCadPart(b, new THREE.BoxGeometry(0.044, 0.074, 0.042), 'copperCoil', 'battery', {
        layer: 'internal',
        pos: [cx, cy, -0.018],
        explode: [cx * 0.45, cy * 0.25, -0.07]
      });
    }
  }

  // Ergonomic Contoured Dorsal Scapular Shell (Matches Image 1 sleek curved upper back!)
  const dorsalShellGeo = createCurvedPlateGeo([
    [-0.115, 0.132],
    [0.115, 0.132],
    [0.136, 0.055],
    [0.105, -0.095],
    [0.055, -0.135],
    [-0.055, -0.135],
    [-0.105, -0.095],
    [-0.136, 0.055]
  ], 0.042, 0.010, 0.28);
  addCadPart(b, dorsalShellGeo, 'shellArmor', 'battery', {
    layer: 'shell',
    pos: [0, 0.005, -0.012],
    rot: [0.06, Math.PI, 0],
    explode: [0, 0.02, -0.15]
  });

  // Central spinal ridge fin on dorsal pack
  const spineRidgeGeo = createCurvedPlateGeo([
    [-0.024, 0.11], [0.024, 0.11], [0.018, -0.11], [-0.018, -0.11]
  ], 0.018, 0.004, 0.4);
  addCadPart(b, spineRidgeGeo, 'shellSecondary', 'battery', {
    layer: 'shell',
    pos: [0, 0.005, -0.052],
    rot: [0.06, Math.PI, 0],
    explode: [0, 0.02, -0.19]
  });

  registerAnchor('battery', b, [-0.10, 0.04, -0.05]);
}

// --- 5. BIONIC CERVICAL NECK WITH SYNTHETIC MUSCLE TENDONS (NK-02) ---
rig.neck.position.set(0, 0.335, 0.002);
rig.torso.add(rig.neck);
{
  const n = rig.neck;
  // Central dark gunmetal cervical column
  const neckCore = createAnatomicalLoft([
    { y: 0.105, rx: 0.042, rzFront: 0.044, rzBack: 0.046 },
    { y: 0.052, rx: 0.045, rzFront: 0.046, rzBack: 0.048 },
    { y: -0.005, rx: 0.054, rzFront: 0.055, rzBack: 0.056 }
  ], 18);
  addCadPart(n, neckCore, 'darkCarbon', 'neck', {
    layer: 'internal', edges: false
  });

  // Anatomical Sternocleidomastoid & Cervical Hydraulic Tendons (Image 1, 2 & 3 signature neck!)
  [-1, 1].forEach((s) => {
    const scmTendon = createTendonGeo([
      [s * 0.046, 0.102, -0.012],
      [s * 0.042, 0.050, 0.018],
      [s * 0.022, -0.008, 0.046]
    ], 0.0075);
    addCadPart(n, scmTendon, 'titaniumFrame', 'neck', {
      layer: 'shell', explode: [s * 0.04, 0, 0.03], edges: false
    });

    const lateralTendon = createTendonGeo([
      [s * 0.048, 0.098, -0.024],
      [s * 0.054, 0.045, -0.014],
      [s * 0.064, -0.008, -0.005]
    ], 0.0065);
    addCadPart(n, lateralTendon, 'darkCarbon', 'neck', {
      layer: 'shell', explode: [s * 0.05, 0, 0], edges: false
    });

    // Chrome linear stabilization micro-piston
    addCadPart(n, new THREE.CylinderGeometry(0.0045, 0.0045, 0.09, 8), 'chromeRod', 'neck', {
      layer: 'internal', pos: [s * 0.032, 0.048, 0.028], rot: [0.16, 0, s * 0.12], edges: false
    });
  });

  registerAnchor('neck', n, [-0.052, 0.05, 0.03]);
}

// --- 6. SLEEK ANATOMICAL CRANIUM, BROW SLIT & FACELESS SHIELD MASK (HD-01) ---
rig.head.position.set(0, 0.098, 0.006);
rig.neck.add(rig.head);
{
  const h = rig.head;

  // Internal Embodied-AI Neural Core & Stereoscopic Panoramic Camera Bar (Image 2: Brain + Eyes!)
  addCadPart(h, new THREE.SphereGeometry(0.064, 18, 14), 'copperCoil', 'head', {
    layer: 'internal', pos: [0, 0.112, -0.008]
  });
  addCadPart(h, new THREE.BoxGeometry(0.105, 0.032, 0.048), 'titaniumFrame', 'head', {
    layer: 'internal', pos: [0, 0.096, 0.055]
  });
  [-0.032, 0.032].forEach((xEye) => {
    addCadPart(h, new THREE.CylinderGeometry(0.013, 0.013, 0.024, 16), 'chromeRod', 'head', {
      layer: 'internal', pos: [xEye, 0.096, 0.072], rot: [Math.PI / 2, 0, 0]
    });
  });

  // Dark Inner Skull Chassis (Creates the sharp dark recessed brow slit & jaw seams!)
  const innerSkullGeo = createAnatomicalLoft([
    { y: 0.198, rx: 0.042, rzFront: 0.048, rzBack: 0.052 },
    { y: 0.165, rx: 0.074, rzFront: 0.084, rzBack: 0.092 },
    { y: 0.115, rx: 0.078, rzFront: 0.092, rzBack: 0.096 },
    { y: 0.065, rx: 0.066, rzFront: 0.084, rzBack: 0.076 },
    { y: 0.018, rx: 0.042, rzFront: 0.068, rzBack: 0.045 },
    { y: -0.004, rx: 0.024, rzFront: 0.046, rzBack: 0.025 }
  ], 24);
  addCadPart(h, innerSkullGeo, 'darkCarbon', 'head', {
    layer: 'internal', edges: false
  });

  // Upper Cranial Crown & Forehead Brow Dome (Matches Image 3 sleek helmet forehead + Image 1 sweep)
  const upperCraniumGeo = createAnatomicalLoft([
    { y: 0.206, rx: 0.036, rzFront: 0.044, rzBack: 0.046 },
    { y: 0.184, rx: 0.070, rzFront: 0.084, rzBack: 0.090 },
    { y: 0.148, rx: 0.080, rzFront: 0.096, rzBack: 0.098 },
    { y: 0.114, rx: 0.079, rzFront: 0.100, rzBack: 0.094, tiltZ: -0.006 }
  ], 28);
  addCadPart(h, upperCraniumGeo, 'shellArmor', 'head', {
    layer: 'shell', explode: [0, 0.09, -0.02], edges: false
  });

  // Recessed Horizontal Optical Brow Sensor Visor Slit (Image 3 subtle sharp dark slit!)
  const visorSlitGeo = createAnatomicalLoft([
    { y: 0.113, rx: 0.076, rzFront: 0.097, rzBack: 0.080 },
    { y: 0.101, rx: 0.074, rzFront: 0.095, rzBack: 0.078 }
  ], 24);
  addCadPart(h, visorSlitGeo, 'visorGlass', 'head', {
    layer: 'visor', explode: [0, 0.01, 0.07], edges: false
  });

  // Smooth Contoured Faceless Metallic Shield Mask (Seamless sculpted loft from brow slit to pointed chin — Image 3!)
  const faceMaskLoft = createAnatomicalLoft([
    { y: 0.101, rx: 0.075, rzFront: 0.098, rzBack: 0.052, cz: 0.010, tiltZ: -0.004 },
    { y: 0.072, rx: 0.070, rzFront: 0.095, rzBack: 0.048, cz: 0.012 },
    { y: 0.038, rx: 0.054, rzFront: 0.086, rzBack: 0.038, cz: 0.014 },
    { y: 0.008, rx: 0.032, rzFront: 0.072, rzBack: 0.024, cz: 0.016 },
    { y: -0.008, rx: 0.016, rzFront: 0.056, rzBack: 0.014, cz: 0.016 }
  ], 28);
  addCadPart(h, faceMaskLoft, 'shellArmor', 'head', {
    layer: 'shell',
    explode: [0, -0.03, 0.11],
    edges: false
  });

  // Rear Occipital Helmet Shell
  const occiputGeo = createCurvedPlateGeo([
    [-0.064, 0.05], [0.064, 0.05], [0.052, -0.042], [-0.052, -0.042]
  ], 0.016, 0.004, 0.092);
  addCadPart(h, occiputGeo, 'shellSecondary', 'head', {
    layer: 'shell',
    pos: [0, 0.068, -0.082],
    rot: [0.12, Math.PI, 0],
    explode: [0, 0, -0.09]
  });

  // Temporal Circular Sensor / Acoustic Ear Pods (Image 1 temple ring + Image 3 side ear fin!)
  [-1, 1].forEach((s) => {
    addRotaryServoDisc(h, 'head', 0.028, 0.018, [s * 0.078, 0.104, -0.008], [0, 0, Math.PI / 2], [s * 0.07, 0, 0]);
    addCadPart(h, new THREE.BoxGeometry(0.012, 0.068, 0.026), 'darkCarbon', 'head', {
      layer: 'shell', pos: [s * 0.084, 0.095, 0.008], rot: [0.12, 0, 0], explode: [s * 0.08, 0, 0]
    });
  });

  registerAnchor('head', h, [0.082, 0.135, 0.04]);
}

// --- 7. SYMMETRIC BIONIC ARMS & DEXTEROUS HANDS (SH-06, UA-07, FA-08, HN-09) ---
function buildArmSide(sideSign) {
  const sideObj = {};

  // Shoulder Pitch/Roll Origin
  const shPitch = new THREE.Group();
  shPitch.position.set(sideSign * 0.205, 0.288, -0.004);
  rig.torso.add(shPitch);

  const shRoll = new THREE.Group();
  shPitch.add(shRoll);

  // SH-06: Exposed Dark Mechanical Spherical/Rotary QDD Shoulder + Sleek Outer Deltoid Blade (Exact Image 1 & 3!)
  addCadPart(shRoll, new THREE.SphereGeometry(0.052, 22, 18), 'darkCarbon', 'shoulder', {
    layer: 'internal', pos: [0, -0.004, 0], edges: false
  });
  addCadPart(shRoll, new THREE.CylinderGeometry(0.046, 0.046, 0.068, 22), 'titaniumFrame', 'shoulder', {
    layer: 'internal', pos: [0, -0.004, 0], rot: [0, 0, Math.PI / 2]
  });
  addCadPart(shRoll, new THREE.CylinderGeometry(0.040, 0.040, 0.072, 20), 'copperCoil', 'shoulder', {
    layer: 'internal', pos: [0, -0.004, 0], rot: [0, 0, Math.PI / 2]
  });
  // Circular lateral shoulder rotor ring visible in side & 3/4 view (Image 1!)
  addRotaryServoDisc(shRoll, 'shoulder', 0.042, 0.024, [sideSign * 0.028, -0.004, 0], [0, 0, Math.PI / 2], [sideSign * 0.07, 0, 0]);

  // Sleek outer-lateral Deltoid Armor Fin (Leaves dark inner shoulder joint exposed like Image 3!)
  const deltoidBlade = createCurvedPlateGeo([
    [-0.044, 0.042],
    [0.044, 0.042],
    [0.050, -0.015],
    [0.036, -0.058],
    [-0.036, -0.058],
    [-0.050, -0.015]
  ], 0.015, 0.004, 0.065);
  addCadPart(shRoll, deltoidBlade, 'shellArmor', 'shoulder', {
    layer: 'shell',
    pos: [sideSign * 0.046, -0.016, 0],
    rot: [0, sideSign * Math.PI * 0.5, -sideSign * 0.18],
    explode: [sideSign * 0.10, 0.04, 0]
  });

  if (sideSign === 1) {
    registerAnchor('shoulder', shRoll, [0.058, 0.015, 0.04]);
  }

  // UA-07: Sculpted Anatomical Bicep / Humeral Upper Arm
  const upperArm = new THREE.Group();
  upperArm.position.set(sideSign * 0.018, -0.052, 0);
  shRoll.add(upperArm);

  // Dark gunmetal inner humeral muscle core & braided cable
  const humerusCoreGeo = createAnatomicalLoft([
    { y: -0.01, rx: 0.038, rzFront: 0.040, rzBack: 0.040 },
    { y: -0.11, rx: 0.041, rzFront: 0.045, rzBack: 0.043 },
    { y: -0.21, rx: 0.033, rzFront: 0.035, rzBack: 0.036 },
    { y: -0.245, rx: 0.028, rzFront: 0.030, rzBack: 0.032 }
  ], 20);
  addCadPart(upperArm, humerusCoreGeo, 'darkCarbon', 'upper_arm', {
    layer: 'internal', edges: false
  });
  addCadPart(upperArm, new THREE.CylinderGeometry(0.022, 0.022, 0.14, 14), 'copperCoil', 'upper_arm', {
    layer: 'internal', pos: [0, -0.12, 0]
  });

  // Contoured Pearl-White Outer Bicep/Tricep Cuff Shell (Image 3 sculpted mid-arm sleeve!)
  const bicepShellGeo = createCurvedPlateGeo([
    [-0.046, 0.078],
    [0.046, 0.068],
    [0.042, -0.068],
    [0.012, -0.085],
    [-0.042, -0.068]
  ], 0.016, 0.005, 0.048);
  addCadPart(upperArm, bicepShellGeo, 'shellArmor', 'upper_arm', {
    layer: 'shell',
    pos: [sideSign * 0.006, -0.122, 0.0],
    rot: [0, sideSign * Math.PI * 0.5, 0],
    explode: [sideSign * 0.09, 0, 0.02]
  });
  const anteriorBicepPlate = createCurvedPlateGeo([
    [-0.032, 0.072], [0.032, 0.072], [0.026, -0.065], [-0.026, -0.065]
  ], 0.014, 0.004, 0.052);
  addCadPart(upperArm, anteriorBicepPlate, 'shellArmor', 'upper_arm', {
    layer: 'shell',
    pos: [0, -0.120, 0.034],
    explode: [0, 0, 0.08]
  });

  if (sideSign === -1) {
    registerAnchor('upper_arm', upperArm, [-0.048, -0.12, 0.035]);
  }

  // FA-08: Mechanical Elbow Hinge & Tapered Anatomical Forearm Gauntlet
  const elbow = new THREE.Group();
  elbow.position.set(0, -0.248, 0);
  upperArm.add(elbow);

  // Exposed dark mechanical elbow hinge & rotary bearing disc
  addRotaryServoDisc(elbow, 'forearm', 0.033, 0.058, [0, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0]);
  addCadPart(elbow, new THREE.CylinderGeometry(0.026, 0.026, 0.064, 16), 'copperCoil', 'forearm', {
    layer: 'internal', pos: [0, 0, 0], rot: [0, 0, Math.PI / 2]
  });

  // Inner dark gunmetal forearm flexor frame (tapers gracefully to wrist like Image 3!)
  const forearmCoreGeo = createAnatomicalLoft([
    { y: -0.018, rx: 0.034, rzFront: 0.036, rzBack: 0.038 },
    { y: -0.068, rx: 0.040, rzFront: 0.042, rzBack: 0.044 },
    { y: -0.155, rx: 0.031, rzFront: 0.033, rzBack: 0.035 },
    { y: -0.228, rx: 0.024, rzFront: 0.022, rzBack: 0.025 }
  ], 20);
  addCadPart(elbow, forearmCoreGeo, 'darkCarbon', 'forearm', {
    layer: 'internal', edges: false
  });

  // Sleek Pearl-White Outer Forearm Blade Gauntlet (Image 3 tapered outer forearm armor!)
  const gauntletGeo = createCurvedPlateGeo([
    [-0.036, 0.095],
    [0.036, 0.082],
    [0.026, -0.096],
    [0.0, -0.106],
    [-0.026, -0.096]
  ], 0.015, 0.004, 0.046);
  addCadPart(elbow, gauntletGeo, 'shellArmor', 'forearm', {
    layer: 'shell',
    pos: [sideSign * 0.018, -0.122, -0.004],
    rot: [0, sideSign * Math.PI * 0.55, sideSign * 0.04],
    explode: [sideSign * 0.09, 0, -0.03]
  });

  if (sideSign === -1) {
    registerAnchor('forearm', elbow, [-0.042, -0.12, 0.03]);
  }

  // HN-09: Circular Wrist Disc + Sculpted 5-Finger Dexterous Bionic Hand
  const wrist = new THREE.Group();
  wrist.position.set(0, -0.236, 0);
  elbow.add(wrist);

  // Signature Circular White Wrist Joint Disc (Visible right above both hands in Image 3!)
  addRotaryServoDisc(wrist, 'hand', 0.021, 0.028, [0, -0.004, 0], [0, Math.PI / 2, 0], [sideSign * 0.04, 0, 0]);

  // Sculpted Dark Gunmetal Palm + Pearl-White Dorsal Back-of-Hand Plate
  const palmCoreGeo = createAnatomicalLoft([
    { y: -0.016, rx: 0.014, rzFront: 0.028, rzBack: 0.028, square: 0.35 },
    { y: -0.052, rx: 0.015, rzFront: 0.038, rzBack: 0.036, square: 0.35 },
    { y: -0.088, rx: 0.013, rzFront: 0.036, rzBack: 0.034, square: 0.4 }
  ], 18);
  addCadPart(wrist, palmCoreGeo, 'darkCarbon', 'hand', {
    layer: 'internal', edges: false
  });

  const dorsalHandPlate = createCurvedPlateGeo([
    [-0.028, 0.032], [0.028, 0.032], [0.032, -0.028], [0.0, -0.036], [-0.032, -0.028]
  ], 0.008, 0.0025, 0.06);
  addCadPart(wrist, dorsalHandPlate, 'shellArmor', 'hand', {
    layer: 'shell',
    pos: [sideSign * 0.011, -0.052, 0],
    rot: [0, sideSign * Math.PI * 0.5, 0],
    explode: [sideSign * 0.06, 0, 0]
  });

  // 4 Tapered Multi-Segment Bionic Fingers + Opposable Thumb
  const fingers = [];
  const zOffsets = [0.025, 0.009, -0.008, -0.024];
  const fLengths = [0.064, 0.072, 0.067, 0.054];

  zOffsets.forEach((zOff, idx) => {
    const fPivot = new THREE.Group();
    fPivot.position.set(0, -0.088, zOff);
    wrist.add(fPivot);

    const len = fLengths[idx];
    addCadPart(fPivot, new THREE.CylinderGeometry(0.0068, 0.0058, len * 0.54, 10), 'darkCarbon', 'hand', {
      layer: 'internal', pos: [0, -len * 0.27, 0], edges: false
    });
    addCadPart(fPivot, new THREE.SphereGeometry(0.0064, 10, 8), 'titaniumFrame', 'hand', {
      layer: 'internal', pos: [0, 0, 0], edges: false
    });

    const distal = new THREE.Group();
    distal.position.set(0, -len * 0.54, 0);
    fPivot.add(distal);
    addCadPart(distal, new THREE.SphereGeometry(0.0056, 10, 8), 'titaniumFrame', 'hand', {
      layer: 'internal', pos: [0, 0, 0], edges: false
    });
    addCadPart(distal, new THREE.CylinderGeometry(0.0056, 0.0042, len * 0.46, 10), 'titaniumFrame', 'hand', {
      layer: 'shell', pos: [0, -len * 0.23, 0], explode: [0, -0.025, 0], edges: false
    });

    fingers.push({ proximal: fPivot, distal });
  });

  // Opposable Articulated Thumb
  const thumbPivot = new THREE.Group();
  thumbPivot.position.set(-sideSign * 0.008, -0.044, 0.032);
  thumbPivot.rotation.set(0.42, 0, -sideSign * 0.38);
  wrist.add(thumbPivot);
  addCadPart(thumbPivot, new THREE.CylinderGeometry(0.0075, 0.0055, 0.052, 10), 'darkCarbon', 'hand', {
    layer: 'shell', pos: [0, -0.026, 0], explode: [0, -0.02, 0.025], edges: false
  });

  if (sideSign === 1) {
    registerAnchor('hand', wrist, [0.02, -0.075, 0.03]);
  }

  sideObj.shPitch = shPitch;
  sideObj.shRoll = shRoll;
  sideObj.upperArm = upperArm;
  sideObj.elbow = elbow;
  sideObj.wrist = wrist;
  sideObj.fingers = fingers;
  sideObj.thumb = thumbPivot;
  return sideObj;
}

rig.left.arm = buildArmSide(1);
rig.right.arm = buildArmSide(-1);

// --- 8. SYMMETRIC MUSCULAR LEGS, ROTARY KNEES & BIONIC BOOTS (UL-11, LL-12, FT-13) ---
function buildLegSide(sideSign) {
  const legObj = {};

  // Hip Origin inside Pelvic Socket (y = -0.015 from pelvis = 0.890 m from floor)
  const hipPitch = new THREE.Group();
  hipPitch.position.set(sideSign * 0.100, -0.015, 0);
  rig.pelvis.add(hipPitch);

  const hipRoll = new THREE.Group();
  hipPitch.add(hipRoll);

  // UL-11: Muscular Anatomical Quadriceps / Femoral Thigh (High-swept outer hip crest like Image 3!)
  // Internal dark gunmetal femoral endoskeleton & copper knee drive
  const thighCoreGeo = createAnatomicalLoft([
    { y: -0.01, rx: 0.052, rzFront: 0.054, rzBack: 0.056 },
    { y: -0.16, rx: 0.058, rzFront: 0.064, rzBack: 0.062 },
    { y: -0.32, rx: 0.045, rzFront: 0.048, rzBack: 0.050 },
    { y: -0.395, rx: 0.038, rzFront: 0.042, rzBack: 0.044 }
  ], 22);
  addCadPart(hipRoll, thighCoreGeo, 'darkCarbon', 'thigh', {
    layer: 'internal', edges: false
  });
  addCadPart(hipRoll, new THREE.CylinderGeometry(0.038, 0.038, 0.072, 18), 'copperCoil', 'thigh', {
    layer: 'internal', pos: [0, -0.395, 0], rot: [0, 0, Math.PI / 2]
  });

  // Sculpted Pearl-White Anatomical Thigh Armor Shell (Sweeps high on outer lateral hip, tapers to knee!)
  const thighArmorGeo = createAnatomicalLoft([
    { y: 0.012, rx: 0.066, rzFront: 0.066, rzBack: 0.068, cx: sideSign * 0.006, tiltX: sideSign * 0.038 },
    { y: -0.075, rx: 0.076, rzFront: 0.080, rzBack: 0.076, cx: sideSign * 0.005, tiltX: sideSign * 0.018 },
    { y: -0.185, rx: 0.072, rzFront: 0.078, rzBack: 0.072, cx: sideSign * 0.002 },
    { y: -0.295, rx: 0.058, rzFront: 0.064, rzBack: 0.058, tiltX: -sideSign * 0.008 },
    { y: -0.355, rx: 0.048, rzFront: 0.052, rzBack: 0.048 }
  ], 26);
  addCadPart(hipRoll, thighArmorGeo, 'shellArmor', 'thigh', {
    layer: 'shell',
    explode: [sideSign * 0.07, 0.02, 0.06],
    edges: false
  });

  // Recessed Dark Rectangular Supra-Patellar Sensor Window (Exact detail at bottom of thighs in Image 3!)
  addCadPart(hipRoll, new THREE.BoxGeometry(0.044, 0.024, 0.016), 'visorGlass', 'thigh', {
    layer: 'shell', pos: [0, -0.342, 0.048], explode: [0, 0, 0.09]
  });

  if (sideSign === -1) {
    registerAnchor('thigh', hipRoll, [-0.068, -0.19, 0.05]);
  }

  // LL-12: Intricate Rotary Mechanical Knee + Anatomical Gastrocnemius Calf & Shin Blade
  const knee = new THREE.Group();
  knee.position.set(0, -0.405, 0);
  hipRoll.add(knee);

  // Mechanical Knee Hub + Circular Lateral Knee Servo Rotor Discs (Image 1 & Image 2!)
  addRotaryServoDisc(knee, 'shin', 0.044, 0.076, [0, 0, -0.004], [0, 0, Math.PI / 2], [sideSign * 0.06, 0, 0]);
  // Sculpted Patella Kneecap Shield
  const patellaGeo = createCurvedPlateGeo([
    [-0.028, 0.032], [0.028, 0.032], [0.032, -0.005], [0.018, -0.034], [-0.018, -0.034], [-0.032, -0.005]
  ], 0.016, 0.004, 0.07);
  addCadPart(knee, patellaGeo, 'shellArmor', 'shin', {
    layer: 'shell', pos: [0, -0.004, 0.042], explode: [0, 0, 0.09]
  });

  // Internal Dark Gunmetal Tibial Spine & Twin Chrome Achilles Linear Pushrods
  const tibiaCoreGeo = createAnatomicalLoft([
    { y: -0.02, rx: 0.042, rzFront: 0.042, rzBack: 0.048 },
    { y: -0.12, rx: 0.046, rzFront: 0.040, rzBack: 0.062 },
    { y: -0.26, rx: 0.032, rzFront: 0.034, rzBack: 0.038 },
    { y: -0.385, rx: 0.025, rzFront: 0.028, rzBack: 0.028 }
  ], 20);
  addCadPart(knee, tibiaCoreGeo, 'darkCarbon', 'shin', {
    layer: 'internal', edges: false
  });
  [-0.020, 0.020].forEach((xRod) => {
    addCadPart(knee, new THREE.CylinderGeometry(0.011, 0.010, 0.14, 12), 'copperCoil', 'shin', {
      layer: 'internal', pos: [xRod, -0.12, -0.032]
    });
    addCadPart(knee, new THREE.CylinderGeometry(0.0055, 0.0055, 0.25, 10), 'chromeRod', 'shin', {
      layer: 'internal', pos: [xRod, -0.245, -0.030], edges: false
    });
  });

  // Sculpted Anatomical Gastrocnemius Calf & Tapered Shin Armor (Exact Image 1 & 2 leg curve!)
  const calfShellGeo = createAnatomicalLoft([
    { y: -0.038, rx: 0.052, rzFront: 0.048, rzBack: 0.056, cz: -0.004 },
    { y: -0.115, rx: 0.060, rzFront: 0.052, rzBack: 0.078, cz: -0.008 },
    { y: -0.215, rx: 0.048, rzFront: 0.046, rzBack: 0.056, cz: -0.004 },
    { y: -0.325, rx: 0.035, rzFront: 0.038, rzBack: 0.034, cz: 0.002 },
    { y: -0.368, rx: 0.031, rzFront: 0.034, rzBack: 0.030, cz: 0.002 }
  ], 24);
  addCadPart(knee, calfShellGeo, 'shellArmor', 'shin', {
    layer: 'shell',
    explode: [sideSign * 0.06, 0, 0.07],
    edges: false
  });

  // Sleek Anterior Tibial Crest Blade
  const shinBladeGeo = createCurvedPlateGeo([
    [-0.024, 0.145], [0.024, 0.145], [0.016, -0.145], [0.0, -0.162], [-0.016, -0.145]
  ], 0.012, 0.003, 0.065);
  addCadPart(knee, shinBladeGeo, 'shellArmor', 'shin', {
    layer: 'shell', pos: [0, -0.20, 0.040], rot: [-0.03, 0, 0], explode: [0, 0, 0.11]
  });

  if (sideSign === 1) {
    registerAnchor('shin', knee, [0.052, -0.18, 0.04]);
  }

  // FT-13: Ergonomic Bionic Boot / Foot with Circular Malleolus Disc (Sits at y = 0.000 m!)
  const ankle = new THREE.Group();
  ankle.position.set(0, -0.400, 0);
  knee.add(ankle);

  // Circular Lateral Ankle Malleolus Bearing Disc (Exact match to Image 1 foot!)
  addRotaryServoDisc(ankle, 'foot', 0.029, 0.058, [0, -0.006, -0.005], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0]);
  // Internal 6-Axis Force/Torque Sensor Core
  addCadPart(ankle, new THREE.CylinderGeometry(0.030, 0.032, 0.024, 18), 'copperCoil', 'foot', {
    layer: 'internal', pos: [0, -0.036, 0.005]
  });

  // Sculpted Anatomical Foot Boot Body (Heel cup -> sloped instep arch -> sleek toe box)
  const footShellGeo = createAnatomicalLoft([
    { y: -0.022, rx: 0.038, rzFront: 0.052, rzBack: 0.048, cz: 0.005, square: 0.3 },
    { y: -0.048, rx: 0.046, rzFront: 0.118, rzBack: 0.058, cz: 0.028, square: 0.35 },
    { y: -0.070, rx: 0.050, rzFront: 0.148, rzBack: 0.064, cz: 0.040, square: 0.42 }
  ], 22);
  addCadPart(ankle, footShellGeo, 'shellArmor', 'foot', {
    layer: 'shell',
    explode: [0, 0.04, 0.04],
    edges: false
  });

  // Dark Gunmetal Articulated Toe Bumper & Heel Counter + Traction Sole (Bottom at -0.085 m -> y = 0.000 m!)
  const soleGeo = createAnatomicalLoft([
    { y: -0.070, rx: 0.051, rzFront: 0.152, rzBack: 0.065, cz: 0.041, square: 0.45 },
    { y: -0.085, rx: 0.052, rzFront: 0.154, rzBack: 0.066, cz: 0.041, square: 0.5 }
  ], 22);
  addCadPart(ankle, soleGeo, 'darkCarbon', 'foot', {
    layer: 'shell',
    explode: [0, -0.04, 0],
    edges: false
  });

  if (sideSign === 1) {
    registerAnchor('foot', ankle, [0.05, -0.055, 0.10]);
  }

  legObj.hipPitch = hipPitch;
  legObj.hipRoll = hipRoll;
  legObj.knee = knee;
  legObj.ankle = ankle;
  return legObj;
}

rig.left.leg = buildLegSide(1);
rig.right.leg = buildLegSide(-1);

// ============================================================================
// 4. 3D DIMENSION RULER MARKERS IN SCENE (HEIGHT 1,740mm & SPAN 580mm)
// ============================================================================
const dimGroup = new THREE.Group();
scene.add(dimGroup);

function build3DDimensionLine(p1, p2, tickDir, colorHex = 0xc92a2a) {
  const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 });
  const pts = [
    new THREE.Vector3(...p1).addScaledVector(tickDir, -0.05),
    new THREE.Vector3(...p1).addScaledVector(tickDir, 0.05),
    new THREE.Vector3(...p1),
    new THREE.Vector3(...p2),
    new THREE.Vector3(...p2).addScaledVector(tickDir, -0.05),
    new THREE.Vector3(...p2).addScaledVector(tickDir, 0.05)
  ];
  const segGeo = new THREE.BufferGeometry().setFromPoints([
    pts[0], pts[1],
    pts[2], pts[3],
    pts[4], pts[5]
  ]);
  return new THREE.LineSegments(segGeo, mat);
}

const heightDimLine = build3DDimensionLine([-0.46, 0.0, 0], [-0.46, 1.74, 0], new THREE.Vector3(1, 0, 0));
const spanDimLine = build3DDimensionLine([-0.29, 1.79, 0], [0.29, 1.79, 0], new THREE.Vector3(0, 1, 0));
dimGroup.add(heightDimLine, spanDimLine);

const dimAnchorHeight = new THREE.Vector3(-0.46, 0.92, 0);
const dimAnchorSpan = new THREE.Vector3(0, 1.82, 0);

// Finalize AURA unit registration
units.aura.root = robotRoot;
units.aura.rig = rig;
units.aura.dimGroup = dimGroup;
units.aura.dimLines = [heightDimLine, spanDimLine];
units.aura.dimAnchors = { height: dimAnchorHeight, span: dimAnchorSpan };

// Build & Register LH-H12 "MARSS" Feline Quadruped Unit (hidden initially)
if (window.MARSS_PROTOTYPE) {
  const mp = window.MARSS_PROTOTYPE;
  units.marss = {
    key: 'marss',
    pickableMeshes: [],
    allPartRecords: [],
    partAnchors: {},
    root: null,
    rig: null,
    dimGroup: null,
    dimLines: [],
    dimAnchors: { height: null, span: null },
    PART_ORDER: mp.PART_ORDER,
    PART_REGISTRY: mp.PART_REGISTRY,
    CALLOUT_PARTS: mp.CALLOUT_PARTS,
    SUBSYSTEM_PILLS: mp.SUBSYSTEM_PILLS,
    MOTION_LABELS: mp.MOTION_LABELS,
    MOTION_BUTTONS: mp.MOTION_BUTTONS,
    CAM_PRESETS: mp.CAM_PRESETS,
    UNIT_META: {
      ...mp.UNIT_META,
      baseGrf: 262.9,
      centerParts: ['fhead', 'fneck', 'ftorso', 'fbattery', 'ftail']
    }
  };
  buildTarget = units.marss;
  const builtMarss = mp.buildModel({
    THREE,
    addCadPart,
    registerAnchor,
    createAnatomicalLoft,
    createCurvedPlateGeo,
    createTendonGeo,
    addRotaryServoDisc,
    build3DDimensionLine
  });
  units.marss.root = builtMarss.root;
  units.marss.rig = builtMarss.rig;
  units.marss.dimGroup = builtMarss.dimGroup;
  units.marss.dimLines = builtMarss.dimLines;
  units.marss.dimAnchors = builtMarss.dimAnchors;

  builtMarss.root.visible = false;
  builtMarss.dimGroup.visible = false;
  scene.add(builtMarss.root);
  scene.add(builtMarss.dimGroup);
  buildTarget = units.aura;
}

// Build & Register H-H3 "ARINS" Angelic Winged Humanoid Unit (hidden initially)
if (window.ARINS_PROTOTYPE) {
  const ap = window.ARINS_PROTOTYPE;
  units.arins = {
    key: 'arins',
    pickableMeshes: [],
    allPartRecords: [],
    partAnchors: {},
    root: null,
    rig: null,
    dimGroup: null,
    dimLines: [],
    dimAnchors: { height: null, span: null },
    PART_ORDER: ap.PART_ORDER,
    PART_REGISTRY: ap.PART_REGISTRY,
    CALLOUT_PARTS: ap.CALLOUT_PARTS,
    SUBSYSTEM_PILLS: ap.SUBSYSTEM_PILLS,
    MOTION_LABELS: ap.MOTION_LABELS,
    MOTION_BUTTONS: ap.MOTION_BUTTONS,
    CAM_PRESETS: ap.CAM_PRESETS,
    UNIT_META: {
      ...ap.UNIT_META,
      baseGrf: 574.9,
      centerParts: ['ahead', 'atorso', 'abattery', 'apelvis']
    }
  };
  buildTarget = units.arins;
  const builtArins = ap.buildModel({
    THREE,
    addCadPart,
    registerAnchor,
    createAnatomicalLoft,
    createCurvedPlateGeo,
    createTendonGeo,
    addRotaryServoDisc,
    build3DDimensionLine
  });
  units.arins.root = builtArins.root;
  units.arins.rig = builtArins.rig;
  units.arins.dimGroup = builtArins.dimGroup;
  units.arins.dimLines = builtArins.dimLines;
  units.arins.dimAnchors = builtArins.dimAnchors;

  builtArins.root.visible = false;
  builtArins.dimGroup.visible = false;
  scene.add(builtArins.root);
  scene.add(builtArins.dimGroup);
  buildTarget = units.aura;
}

// ============================================================================
// 5. SIMULATION STATE, UI BINDINGS & PART INSPECTOR RENDERING
// ============================================================================
const state = {
  activeUnit: 'aura',
  selectedPart: 'full',
  hoveredPart: null,
  motionMode: 'walk', // 'walk' | 'dex' | 'squat' | 'pose'
  isPlaying: true,
  speed: 1.0,
  xray: false,
  exploded: false,
  explodeProgress: 0,
  isolated: false,
  showDimensions: true,
  showCallouts: true,
  autoSpin: false,
  theme: 'cad',
  simTime: 0,
  startTimeMs: performance.now(),
  camTween: null, // { fromPos, toPos, fromTarget, toTarget, t }
  liveCoM: { x: 0, z: 0, pitch: 0, roll: 0, loadPct: 64 }
};

function getActiveUnit() {
  return units[state.activeUnit] || units.aura;
}

// Populate Load Bar Segments
const loadSegmentsEl = document.getElementById('loadSegments');
const loadSegEls = [];
for (let i = 0; i < 28; i++) {
  const s = document.createElement('span');
  s.className = 'load-seg';
  loadSegmentsEl.appendChild(s);
  loadSegEls.push(s);
}

const partSelectEl = document.getElementById('partSelect');
const subsystemBarEl = document.getElementById('subsystemBar');
let calloutTagEls = {};

// Dimension HTML Badges
const dimHeightBadge = document.createElement('div');
dimHeightBadge.className = 'dim-tag';
dimHeightBadge.textContent = '1,740 mm';
calloutLabels.appendChild(dimHeightBadge);

const dimSpanBadge = document.createElement('div');
dimSpanBadge.className = 'dim-tag';
dimSpanBadge.textContent = '580 mm SPAN';
calloutLabels.appendChild(dimSpanBadge);

/**
 * Rebuilds part dropdown, subsystem pills, callout tags & motion labels for the active unit
 */
function rebuildUnitUI() {
  const unit = getActiveUnit();
  const meta = unit.UNIT_META;

  // Header & Telemetry Metadata
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('simTitle', meta.title);
  setText('simRevTag', meta.rev);
  setText('simSubtitle', meta.subtitle);
  setText('simUnitId', meta.unitId);
  setText('vpModelTag', meta.modelTag);
  setText('statHeight', meta.heightText);
  setText('statMass', meta.massText);
  setText('statActiveDof', meta.dofText);
  setText('statPeakTorque', meta.peakTorqueText);
  setText('kinStateLabel', unit.MOTION_LABELS[state.motionMode] || unit.MOTION_LABELS.walk);
  dimHeightBadge.textContent = meta.dimHeightText;
  dimSpanBadge.textContent = meta.dimSpanText;

  // Update motion mode button labels
  unit.MOTION_BUTTONS.forEach(({ id, label }) => {
    const btn = document.querySelector(`[data-motion="${id}"]`);
    if (btn) btn.textContent = label;
  });

  // Rebuild Select Dropdown
  partSelectEl.innerHTML = '';
  unit.PART_ORDER.forEach((id, idx) => {
    const p = unit.PART_REGISTRY[id];
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = `${String(idx).padStart(2, '0')} · ${p.code.split('//')[0].trim()} — ${p.name}`;
    partSelectEl.appendChild(opt);
  });

  // Rebuild Bottom Subsystem Pills
  if (subsystemBarEl) {
    subsystemBarEl.innerHTML = '';
    unit.SUBSYSTEM_PILLS.forEach(({ id, label }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sub-pill' + (id === state.selectedPart ? ' active' : '');
      btn.dataset.select = id;
      btn.textContent = label;
      btn.addEventListener('click', () => selectPart(id, true));
      subsystemBarEl.appendChild(btn);
    });
  }

  // Rebuild Callout Tags (preserve dimHeightBadge & dimSpanBadge)
  Object.values(calloutTagEls).forEach((el) => el.remove());
  calloutTagEls = {};
  unit.CALLOUT_PARTS.forEach(({ id }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'callout-tag';
    btn.textContent = unit.PART_REGISTRY[id].shortLabel;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectPart(id, true);
    });
    calloutLabels.appendChild(btn);
    calloutTagEls[id] = btn;
  });
}

/**
 * Switches between LH-H1 "AURA" (Humanoid) and LH-H12 "MARSS" (Feline Quadruped)
 */
function switchUnit(unitKey, instantCamera = false) {
  if (!units[unitKey]) return;
  state.activeUnit = unitKey;
  state.selectedPart = 'full';
  state.hoveredPart = null;
  state.isolated = false;
  const isoBtn = document.getElementById('isolateToggleBtn');
  if (isoBtn) isoBtn.classList.remove('active');

  // Toggle prototype visibility
  Object.values(units).forEach((u) => {
    if (!u) return;
    const isAct = u.key === unitKey;
    u.root.visible = isAct;
    u.dimGroup.visible = isAct && state.showDimensions;
  });

  // Scale floor calibration ring to suit humanoid, quadruped, or winged span
  platformRing.scale.setScalar(unitKey === 'arins' ? 1.45 : (unitKey === 'marss' ? 1.12 : 1.0));

  // Update switcher tabs
  document.querySelectorAll('.unit-btn[data-unit]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.unit === unitKey);
  });

  // Reset camera preset active state to ISO
  document.querySelectorAll('[data-cam]').forEach((b) => {
    b.classList.toggle('active', b.dataset.cam === 'iso');
  });

  rebuildUnitUI();
  updateInspectorUI('full');

  const unit = getActiveUnit();
  const fullSpec = unit.PART_REGISTRY.full;
  const tVec = new THREE.Vector3(...unit.UNIT_META.defaultTarget);
  if (instantCamera) {
    const { azim, elev } = fullSpec.camAngle;
    const dist = fullSpec.camDist;
    camera.position.set(
      tVec.x + dist * Math.cos(elev) * Math.sin(azim),
      Math.max(0.18, tVec.y + dist * Math.sin(elev)),
      tVec.z + dist * Math.cos(elev) * Math.cos(azim)
    );
    controls.target.copy(tVec);
    controls.update();
    state.camTween = null;
  } else {
    tweenCameraTo(tVec, fullSpec.camDist, fullSpec.camAngle.azim, fullSpec.camAngle.elev);
  }
}

/**
 * Updates the Right-Column Engineering Datasheet and Viewport HUD
 */
function updateInspectorUI(partId) {
  const unit = getActiveUnit();
  const spec = unit.PART_REGISTRY[partId] || unit.PART_REGISTRY.full;
  const idx = unit.PART_ORDER.indexOf(partId);

  partSelectEl.value = partId;
  document.getElementById('partIndexBadge').textContent = `${String(idx).padStart(2, '0')} / ${unit.PART_ORDER.length - 1}`;
  document.getElementById('specCode').textContent = spec.code;
  document.getElementById('specName').textContent = spec.name;
  document.getElementById('specCategory').textContent = spec.category;
  document.getElementById('specDesc').textContent = spec.desc;
  document.getElementById('specSchematic').innerHTML = renderSchematicSVG(spec.schematic);

  document.getElementById('vpActivePartTag').textContent =
    `${spec.shortLabel} · ${spec.dimensions[0].v}`;
  document.getElementById('vpCycleTitle').textContent = spec.shortLabel;
  document.getElementById('vpCycleSub').textContent = spec.category;

  // Dimensions Grid
  const dimGrid = document.getElementById('specDimensionsGrid');
  dimGrid.innerHTML = spec.dimensions
    .map((d) => `<div class="spec-kv"><span>${d.k}</span><strong>${d.v}</strong></div>`)
    .join('');

  // Materials List
  const matList = document.getElementById('specMaterialList');
  matList.innerHTML = spec.materials
    .map((m) => `<div class="mat-row"><span class="mat-k">${m.k}</span><span class="mat-v">${m.v}</span></div>`)
    .join('');

  // Subcomponents Breakdown
  const subList = document.getElementById('specSubcomponents');
  subList.innerHTML = spec.subcomponents
    .map(
      (s) => `<div class="subcomp-item">
        <span class="subcomp-num">${s.n}</span>
        <div class="subcomp-main"><strong>${s.title}</strong><span>${s.sub}</span></div>
        <span class="subcomp-spec">${s.spec}</span>
      </div>`
    )
    .join('');

  // Update bottom subsystem pills & callout tag active classes
  document.querySelectorAll('.sub-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.select === partId);
  });
  Object.entries(calloutTagEls).forEach(([id, el]) => {
    el.classList.toggle('active', id === partId);
  });

  applyVisualStates();
}

/**
 * Applies X-Ray, Isolation, Hover, and Selection materials across all CAD meshes
 */
function applyVisualStates() {
  const unit = getActiveUnit();
  const isCyber = state.theme === 'cyber';
  const accentHex = isCyber ? 0x83e0c0 : 0xc92a2a;
  const xrayHex = isCyber ? 0x00f0ff : 0x0e7490;
  const defaultEdgeHex = isCyber ? 0x78a8b0 : 0x242a27;

  unit.allPartRecords.forEach((rec) => {
    const isSelected = state.selectedPart !== 'full' && rec.partId === state.selectedPart;
    const isHovered = state.hoveredPart && rec.partId === state.hoveredPart;
    const isDimmed = state.isolated && state.selectedPart !== 'full' && !isSelected;

    // Reset defaults
    rec.mat.color.setHex(rec.baseColorHex);
    if (rec.mat.emissive) {
      rec.mat.emissive.setHex(rec.baseEmissiveHex);
      rec.mat.emissiveIntensity = rec.baseEmissiveHex ? 0.9 : 0;
    }
    rec.mat.wireframe = false;

    if (isDimmed) {
      rec.mat.transparent = true;
      rec.mat.opacity = 0.09;
      rec.mat.depthWrite = false;
      if (rec.edgeLines) {
        rec.edgeLines.material.color.setHex(defaultEdgeHex);
        rec.edgeLines.material.opacity = 0.08;
      }
      return;
    }

    // X-Ray Shell Mode: Outer armor becomes translucent cyan blueprint, revealing internal endoskeleton
    if (state.xray && rec.layer === 'shell') {
      rec.mat.transparent = true;
      rec.mat.opacity = isSelected ? 0.34 : 0.18;
      rec.mat.depthWrite = false;
      rec.mat.color.setHex(xrayHex);
      if (rec.edgeLines) {
        rec.edgeLines.material.color.setHex(xrayHex);
        rec.edgeLines.material.opacity = isSelected ? 0.85 : 0.52;
      }
    } else {
      rec.mat.transparent = false;
      rec.mat.opacity = 1.0;
      rec.mat.depthWrite = true;
      if (rec.edgeLines) {
        rec.edgeLines.material.color.setHex(isSelected ? accentHex : defaultEdgeHex);
        rec.edgeLines.material.opacity = isSelected ? 0.82 : (isCyber ? 0.26 : 0.36);
      }
    }

    // Highlight Selected or Hovered Part
    if (isSelected && rec.mat.emissive) {
      rec.mat.emissive.setHex(accentHex);
      rec.mat.emissiveIntensity = state.xray && rec.layer === 'shell' ? 0.35 : 0.18;
    } else if (isHovered && rec.mat.emissive) {
      rec.mat.emissive.setHex(xrayHex);
      rec.mat.emissiveIntensity = 0.22;
    }
  });
}

/**
 * Smoothly focuses camera onto a selected part or preset camera angle
 */
function tweenCameraTo(targetVec, distance, azim, elev) {
  const x = targetVec.x + distance * Math.cos(elev) * Math.sin(azim);
  const y = targetVec.y + distance * Math.sin(elev);
  const z = targetVec.z + distance * Math.cos(elev) * Math.cos(azim);

  state.camTween = {
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(x, Math.max(0.18, y), z),
    fromTarget: controls.target.clone(),
    toTarget: targetVec.clone(),
    t: 0
  };
}

function selectPart(partId, focusCamera = true) {
  const unit = getActiveUnit();
  if (!unit.PART_REGISTRY[partId]) return;
  state.selectedPart = partId;
  updateInspectorUI(partId);

  if (focusCamera) {
    const spec = unit.PART_REGISTRY[partId];
    const defT = unit.UNIT_META.defaultTarget;
    if (partId === 'full') {
      tweenCameraTo(new THREE.Vector3(...defT), spec.camDist, spec.camAngle.azim, spec.camAngle.elev);
    } else {
      const anchor = unit.partAnchors[partId];
      const worldPos = new THREE.Vector3(...defT);
      if (anchor) {
        unit.root.updateMatrixWorld(true);
        anchor.getWorldPosition(worldPos);
        if (unit.UNIT_META.centerParts.includes(partId)) {
          worldPos.x = 0;
        }
      }
      tweenCameraTo(worldPos, spec.camDist, spec.camAngle.azim, spec.camAngle.elev);
    }
  }
}

// Cancel camera tween immediately when user manually drags/zooms
controls.addEventListener('start', () => {
  state.camTween = null;
});

// ============================================================================
// 6. RAYCASTING (HOVER & CLICK DIRECTLY ON 3D ROBOT PARTS)
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

canvas.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('pointermove', (e) => {
  const unit = getActiveUnit();
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(unit.pickableMeshes, false);

  if (hits.length > 0) {
    const hitPartId = hits[0].object.userData.partId;
    if (state.hoveredPart !== hitPartId) {
      state.hoveredPart = hitPartId;
      applyVisualStates();
    }
    const spec = unit.PART_REGISTRY[hitPartId];
    if (spec) {
      tooltipEl.textContent = `${spec.shortLabel} — ${spec.name} (${spec.dimensions[1].v.split(' ')[0]} kg)`;
      tooltipEl.style.left = `${e.clientX - rect.left}px`;
      tooltipEl.style.top = `${e.clientY - rect.top}px`;
      tooltipEl.classList.remove('hidden');
    }
  } else {
    if (state.hoveredPart !== null) {
      state.hoveredPart = null;
      applyVisualStates();
    }
    tooltipEl.classList.add('hidden');
  }
});

canvas.addEventListener('pointerleave', () => {
  state.hoveredPart = null;
  tooltipEl.classList.add('hidden');
  applyVisualStates();
});

canvas.addEventListener('pointerup', (e) => {
  const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (moveDist > 5) return; // Was an orbit/pan drag, not a click

  const unit = getActiveUnit();
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(unit.pickableMeshes, false);
  if (hits.length > 0) {
    const hitPartId = hits[0].object.userData.partId;
    selectPart(hitPartId, true);
  }
});

// ============================================================================
// 7. BIPEDAL KINEMATICS & ARTICULATED ANIMATION ENGINE
// ============================================================================
function resetPoseNeutral() {
  rig.pelvis.position.set(0, 0.905, 0);
  rig.pelvis.rotation.set(0, 0, 0);
  rig.waistYaw.rotation.set(0, 0, 0);
  rig.waistPitch.rotation.set(0, 0, 0);
  rig.neck.rotation.set(0, 0, 0);
  rig.head.rotation.set(0, 0, 0);

  ['left', 'right'].forEach((side) => {
    const s = side === 'left' ? 1 : -1;
    const arm = rig[side].arm;
    const leg = rig[side].leg;

    arm.shPitch.rotation.set(0, 0, 0);
    arm.shRoll.rotation.set(0, 0, s * 0.08);
    arm.elbow.rotation.set(0, 0, 0);
    arm.wrist.rotation.set(0, 0, 0);
    arm.fingers.forEach((f) => {
      f.proximal.rotation.x = 0.15;
      f.distal.rotation.x = 0.15;
    });

    leg.hipPitch.rotation.set(0, 0, 0);
    leg.hipRoll.rotation.set(0, 0, 0);
    leg.knee.rotation.set(0, 0, 0);
    leg.ankle.rotation.set(0, 0, 0);
  });
}

function updateRobotKinematics(t) {
  resetPoseNeutral();

  if (state.motionMode === 'walk') {
    // Natural Bipedal Walking Gait Cycle
    const w = t * 3.1;
    const strideL = Math.sin(w);
    const strideR = Math.sin(w + Math.PI);
    const liftL = Math.max(0, Math.sin(w - Math.PI * 0.35));
    const liftR = Math.max(0, Math.sin(w + Math.PI - Math.PI * 0.35));

    // Pelvis vertical bounce, lateral ZMP shift & subtle yaw
    const bounce = -0.022 + Math.abs(Math.cos(w)) * 0.022;
    const swayX = -Math.sin(w) * 0.026;
    rig.pelvis.position.set(swayX, 0.892 + bounce, 0);
    rig.pelvis.rotation.y = Math.sin(w) * 0.07;
    rig.pelvis.rotation.z = Math.sin(w) * 0.032;
    rig.pelvis.rotation.x = 0.035;

    // Counter-rotating lumbar spine & stabilized head
    rig.waistYaw.rotation.y = -Math.sin(w) * 0.11;
    rig.waistPitch.rotation.x = 0.025 + Math.cos(w * 2) * 0.015;
    rig.neck.rotation.y = Math.sin(w) * 0.04;
    rig.head.rotation.x = -0.04;

    // Left & Right Legs (Hip Pitch, Knee Flexion, Ankle Compensation)
    const hipL = -strideL * 0.44 - 0.05;
    const kneeL = 0.12 + liftL * 0.72 + Math.max(0, -strideL) * 0.16;
    rig.left.leg.hipPitch.rotation.x = hipL;
    rig.left.leg.knee.rotation.x = kneeL;
    rig.left.leg.ankle.rotation.x = -(hipL + kneeL) * 0.62;
    rig.left.leg.hipRoll.rotation.z = -rig.pelvis.rotation.z * 0.7;

    const hipR = -strideR * 0.44 - 0.05;
    const kneeR = 0.12 + liftR * 0.72 + Math.max(0, -strideR) * 0.16;
    rig.right.leg.hipPitch.rotation.x = hipR;
    rig.right.leg.knee.rotation.x = kneeR;
    rig.right.leg.ankle.rotation.x = -(hipR + kneeR) * 0.62;
    rig.right.leg.hipRoll.rotation.z = -rig.pelvis.rotation.z * 0.7;

    // Counter-swinging Bionic Arms & Natural Finger Curl
    rig.left.arm.shPitch.rotation.x = strideL * 0.36;
    rig.left.arm.shRoll.rotation.z = 0.11;
    rig.left.arm.elbow.rotation.x = -0.34 - Math.max(0, -strideL) * 0.22;

    rig.right.arm.shPitch.rotation.x = strideR * 0.36;
    rig.right.arm.shRoll.rotation.z = -0.11;
    rig.right.arm.elbow.rotation.x = -0.34 - Math.max(0, -strideR) * 0.22;

    ['left', 'right'].forEach((s) => {
      rig[s].arm.fingers.forEach((f, idx) => {
        const curl = 0.28 + idx * 0.05 + Math.sin(w + idx) * 0.06;
        f.proximal.rotation.x = curl;
        f.distal.rotation.x = curl * 0.9;
      });
    });

    // Scroll floor grid gently backward to convey forward walking speed
    if (state.isPlaying) {
      gridHelperMain.position.z = ((t * 0.58) % 0.25);
    }

    state.liveCoM = {
      x: swayX * 18,
      z: Math.cos(w) * 0.22,
      pitch: 3.4 + Math.cos(w * 2) * 1.2,
      roll: (rig.pelvis.rotation.z * 180) / Math.PI,
      loadPct: Math.round(62 + Math.abs(Math.sin(w * 2)) * 14)
    };
  } else if (state.motionMode === 'dex') {
    // Dexterity & Sensor Self-Check Cycle (Head scan, arm raise, finger articulation)
    gridHelperMain.position.z = 0;
    const c = t * 1.5;

    rig.pelvis.position.y = 0.90 + Math.sin(c) * 0.008;
    rig.waistYaw.rotation.y = Math.sin(c * 0.7) * 0.16;
    rig.neck.rotation.y = Math.sin(c * 1.1) * 0.34;
    rig.head.rotation.x = Math.sin(c * 0.9) * 0.12;
    rig.head.rotation.z = Math.cos(c * 0.8) * 0.06;

    // Left arm lifts up to inspect bionic hand & flexes individual fingers
    rig.left.arm.shPitch.rotation.x = -0.82 + Math.sin(c) * 0.14;
    rig.left.arm.shRoll.rotation.z = 0.22;
    rig.left.arm.elbow.rotation.x = -0.95 + Math.cos(c * 1.3) * 0.18;
    rig.left.arm.wrist.rotation.y = Math.sin(c * 1.8) * 0.48;

    rig.left.arm.fingers.forEach((f, idx) => {
      const wave = 0.15 + (Math.sin(c * 3.2 - idx * 0.55) * 0.5 + 0.5) * 0.85;
      f.proximal.rotation.x = wave;
      f.distal.rotation.x = wave * 0.95;
    });

    // Right arm subtle balance counter-pose
    rig.right.arm.shPitch.rotation.x = 0.14 * Math.sin(c);
    rig.right.arm.shRoll.rotation.z = -0.15;
    rig.right.arm.elbow.rotation.x = -0.38;

    // Subtle knee/ankle active stance
    rig.left.leg.hipPitch.rotation.x = -0.06;
    rig.left.leg.knee.rotation.x = 0.12;
    rig.left.leg.ankle.rotation.x = -0.06;
    rig.right.leg.hipPitch.rotation.x = -0.06;
    rig.right.leg.knee.rotation.x = 0.12;
    rig.right.leg.ankle.rotation.x = -0.06;

    state.liveCoM = {
      x: Math.sin(c * 0.7) * 0.16,
      z: 0.1,
      pitch: 1.2 + Math.sin(c) * 0.8,
      roll: Math.cos(c * 0.7) * 1.1,
      loadPct: Math.round(44 + Math.abs(Math.sin(c * 1.5)) * 12)
    };
  } else if (state.motionMode === 'squat') {
    // Dynamic Agility Squat & Torque Test (Keeps feet planted on y = 0 floor!)
    gridHelperMain.position.z = 0;
    const s = (Math.sin(t * 2.1) * 0.5 + 0.5); // 0..1 squat depth
    const kneeAngle = 0.10 + s * 0.96;
    const hipAngle = -0.05 - s * 0.54;
    const ankleAngle = -0.05 - s * 0.42;

    // Exact kinematic drop so feet remain grounded at y = 0.000 m!
    const thighLen = 0.405;
    const shinLen = 0.400;
    const hipHeight = 0.085 + thighLen * Math.cos(hipAngle) + shinLen * Math.cos(ankleAngle);

    rig.pelvis.position.set(0, Math.min(0.905, hipHeight + 0.015), -s * 0.04);
    rig.waistPitch.rotation.x = s * 0.22;
    rig.head.rotation.x = -s * 0.18;

    ['left', 'right'].forEach((side) => {
      const sign = side === 'left' ? 1 : -1;
      rig[side].leg.hipPitch.rotation.x = hipAngle;
      rig[side].leg.knee.rotation.x = kneeAngle;
      rig[side].leg.ankle.rotation.x = ankleAngle;

      // Forward counterbalance arm reach during squat
      rig[side].arm.shPitch.rotation.x = -0.15 - s * 0.85;
      rig[side].arm.shRoll.rotation.z = sign * (0.1 + s * 0.08);
      rig[side].arm.elbow.rotation.x = -0.25 - s * 0.35;
    });

    state.liveCoM = {
      x: 0,
      z: s * 0.35,
      pitch: s * 12.5,
      roll: 0,
      loadPct: Math.round(52 + s * 39)
    };
  } else {
    // Calibration Reference T-Pose / A-Pose
    gridHelperMain.position.z = 0;
    rig.left.arm.shRoll.rotation.z = 0.52;
    rig.right.arm.shRoll.rotation.z = -0.52;
    rig.left.arm.elbow.rotation.x = -0.12;
    rig.right.arm.elbow.rotation.x = -0.12;

    state.liveCoM = { x: 0, z: 0, pitch: 0.0, roll: 0.0, loadPct: 18 };
  }
}

// ============================================================================
// 8. 2D TELEMETRY CHARTS & 3D PROJECTED CALLOUT LEADER LINES
// ============================================================================
const waveCanvas = document.getElementById('waveCanvas');
const waveCtx = waveCanvas.getContext('2d');
const zmpCanvas = document.getElementById('zmpCanvas');
const zmpCtx = zmpCanvas.getContext('2d');
const torqueCanvas = document.getElementById('torqueCanvas');
const torqueCtx = torqueCanvas.getContext('2d');

function drawTelemetryCharts(nowSec) {
  const isCyber = state.theme === 'cyber';
  const ink = isCyber ? '#edf3f3' : '#1b201d';
  const mid = isCyber ? 'rgba(159, 177, 183, 0.45)' : 'rgba(74, 83, 78, 0.45)';
  const accent = isCyber ? '#83e0c0' : '#c92a2a';

  // 1. Neural & Servo Oscilloscope
  const ww = waveCanvas.width;
  const wh = waveCanvas.height;
  waveCtx.clearRect(0, 0, ww, wh);

  waveCtx.strokeStyle = mid;
  waveCtx.lineWidth = 0.6;
  waveCtx.beginPath();
  waveCtx.moveTo(0, wh / 2);
  waveCtx.lineTo(ww, wh / 2);
  waveCtx.stroke();

  const ampScale = state.isPlaying ? (0.3 + state.liveCoM.loadPct / 110) : 0.08;
  waveCtx.strokeStyle = ink;
  waveCtx.lineWidth = 1.25;
  waveCtx.beginPath();
  for (let x = 0; x < ww; x += 2) {
    const phase = x * 0.14 + nowSec * 9.5;
    const env = Math.sin(x * 0.025 + nowSec * 1.6) * 0.6 + 0.4;
    const y = wh / 2 + (Math.sin(phase) * 18 + Math.cos(phase * 2.3) * 9) * env * ampScale;
    if (x === 0) waveCtx.moveTo(x, y);
    else waveCtx.lineTo(x, y);
  }
  waveCtx.stroke();

  // Accent secondary harmonic trace
  waveCtx.strokeStyle = accent;
  waveCtx.lineWidth = 1.0;
  waveCtx.beginPath();
  for (let x = 0; x < ww; x += 3) {
    const y = wh / 2 + Math.sin(x * 0.06 - nowSec * 6.0) * 11 * ampScale;
    if (x === 0) waveCtx.moveTo(x, y);
    else waveCtx.lineTo(x, y);
  }
  waveCtx.stroke();

  // 2. Topographic ZMP Balance Contour Radar
  const zw = zmpCanvas.width;
  const zh = zmpCanvas.height;
  zmpCtx.clearRect(0, 0, zw, zh);
  const cx = zw / 2;
  const cy = zh / 2;

  // Contour rings (inspired directly by Video 1 Environmental Contour plot)
  zmpCtx.strokeStyle = mid;
  zmpCtx.lineWidth = 0.85;
  for (let r = 12; r <= 54; r += 10) {
    zmpCtx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.2) {
      const wobble = Math.sin(a * 3 + r * 0.1) * 2.5 + Math.cos(a * 2) * 2.0;
      const px = cx + Math.cos(a) * (r + wobble);
      const py = cy + Math.sin(a) * (r * 0.85 + wobble);
      if (a === 0) zmpCtx.moveTo(px, py);
      else zmpCtx.lineTo(px, py);
    }
    zmpCtx.stroke();
  }

  // Crosshairs
  zmpCtx.beginPath();
  zmpCtx.moveTo(cx - 62, cy);
  zmpCtx.lineTo(cx + 62, cy);
  zmpCtx.moveTo(cx, cy - 56);
  zmpCtx.lineTo(cx, cy + 56);
  zmpCtx.stroke();

  // Live CoM Dot
  const dotX = cx + state.liveCoM.x * 28;
  const dotY = cy + state.liveCoM.z * 26;
  zmpCtx.fillStyle = accent;
  zmpCtx.beginPath();
  zmpCtx.arc(dotX, dotY, 4.2, 0, Math.PI * 2);
  zmpCtx.fill();

  // 3. 12-Channel Joint Torque Bar Graph
  const tw = torqueCanvas.width;
  const th = torqueCanvas.height;
  torqueCtx.clearRect(0, 0, tw, th);
  const bars = 12;
  const gap = 4;
  const bw = (tw - gap * (bars + 1)) / bars;

  for (let i = 0; i < bars; i++) {
    const bx = gap + i * (bw + gap);
    const maxH = th - 16;
    // Background capacity bar
    torqueCtx.fillStyle = isCyber ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
    torqueCtx.fillRect(bx, 6, bw, maxH);

    const wave = Math.abs(Math.sin(nowSec * 3.2 + i * 0.65));
    const loadFactor = (state.liveCoM.loadPct / 100) * (0.42 + wave * 0.56);
    const bh = Math.min(maxH, Math.max(6, maxH * loadFactor));
    const isPeak = loadFactor > 0.72 || i === 8 || i === 9;

    torqueCtx.fillStyle = isPeak ? accent : ink;
    torqueCtx.fillRect(bx, 6 + (maxH - bh), bw, bh);
  }

  // Update Segmented Topbar Load Meter & Text Readouts
  const loadPct = state.liveCoM.loadPct;
  document.getElementById('loadPctText').textContent = `${loadPct}%`;
  const activeCount = Math.round((loadPct / 100) * loadSegEls.length);
  loadSegEls.forEach((el, idx) => {
    el.classList.toggle('on', idx < activeCount && idx < 21);
    el.classList.toggle('peak', idx < activeCount && idx >= 21);
  });

  document.getElementById('statPitchRoll').textContent =
    `${state.liveCoM.pitch >= 0 ? '+' : ''}${state.liveCoM.pitch.toFixed(1)}° / ${state.liveCoM.roll.toFixed(1)}°`;
  const activeUnit = getActiveUnit();
  const baseGrf = activeUnit.UNIT_META.baseGrf || 631.8;
  const grf = (baseGrf + Math.sin(nowSec * 6.2) * (state.isPlaying ? baseGrf * 0.08 : 0)).toFixed(1);
  document.getElementById('statGrf').textContent = `${grf} N`;
  const kw = ((state.activeUnit === 'marss' ? 0.24 : 0.48) + (loadPct / 100) * (state.activeUnit === 'marss' ? 0.85 : 1.65)).toFixed(2);
  document.getElementById('powerDrawVal').textContent = `${kw} kW`;
}

/**
 * Projects 3D anchors onto the 2D SVG overlay for CAD Callout Leader Lines & Dimensions
 */
const tmpProj = new THREE.Vector3();
function updateProjectedOverlays() {
  const unit = getActiveUnit();
  const w = stageEl.clientWidth;
  const h = stageEl.clientHeight;
  if (w === 0 || h === 0) return;

  calloutSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const isCyber = state.theme === 'cyber';
  const lineStroke = isCyber ? 'rgba(131,224,192,0.55)' : 'rgba(27,32,29,0.55)';
  const accentStroke = isCyber ? '#83e0c0' : '#c92a2a';

  let svgLines = '';

  if (state.showCallouts) {
    // Project robot spine center X to push callouts cleanly outside the body silhouette
    const centerScreenX = (() => {
      const defT = unit.UNIT_META.defaultTarget;
      tmpProj.set(defT[0], defT[1], defT[2]).project(camera);
      return (tmpProj.x * 0.5 + 0.5) * w;
    })();
    const camInBack = camera.position.z < -0.15;

    unit.CALLOUT_PARTS.forEach(({ id, side }, idx) => {
      const tagEl = calloutTagEls[id];
      const anchor = unit.partAnchors[id];
      if (!anchor || !tagEl) return;

      // Hide non-selected callouts when isolated
      if (state.isolated && state.selectedPart !== 'full' && state.selectedPart !== id) {
        tagEl.style.display = 'none';
        return;
      }

      // Occlude dorsal battery callout when viewing AURA from front (unless selected or X-Ray)
      if (id === 'battery' && !camInBack && !state.xray && state.selectedPart !== 'battery') {
        tagEl.style.display = 'none';
        return;
      }

      anchor.getWorldPosition(tmpProj);
      tmpProj.project(camera);

      if (tmpProj.z > 1 || tmpProj.z < -1) {
        tagEl.style.display = 'none';
        return;
      }

      const sx = (tmpProj.x * 0.5 + 0.5) * w;
      const sy = (-tmpProj.y * 0.5 + 0.5) * h;

      if (sx < 40 || sx > w - 40 || sy < 40 || sy > h - 60) {
        tagEl.style.display = 'none';
        return;
      }

      const dir = sx >= centerScreenX - 6 && side === 'right' ? 1 : (side === 'left' ? -1 : 1);
      const minClearance = Math.min(180, w * 0.19);
      const targetRailX = centerScreenX + dir * minClearance;
      const elbowX = dir > 0 ? Math.max(sx + 34, targetRailX - 38) : Math.min(sx - 34, targetRailX + 38);
      const elbowY = sy - 10 + ((idx % 3) - 1) * 8;
      const endX = Math.max(92, Math.min(w - 92, dir > 0 ? Math.max(elbowX + 34, targetRailX) : Math.min(elbowX - 34, targetRailX)));
      const isAct = state.selectedPart === id;
      const stroke = isAct ? accentStroke : lineStroke;

      svgLines += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="2.6" fill="${stroke}"/>`;
      svgLines += `<polyline points="${sx.toFixed(1)},${sy.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${endX.toFixed(1)},${elbowY.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${isAct ? 1.5 : 1}"/>`;

      tagEl.style.display = 'block';
      tagEl.style.left = `${endX}px`;
      tagEl.style.top = `${elbowY}px`;
    });
  } else {
    Object.values(calloutTagEls).forEach((el) => {
      el.style.display = 'none';
    });
  }

  // Dimension Rulers visibility & 2D badges
  unit.dimGroup.visible = state.showDimensions;
  if (state.showDimensions) {
    tmpProj.copy(unit.dimAnchors.height).project(camera);
    if (tmpProj.z < 1) {
      dimHeightBadge.style.display = 'block';
      dimHeightBadge.style.left = `${(tmpProj.x * 0.5 + 0.5) * w - 22}px`;
      dimHeightBadge.style.top = `${(-tmpProj.y * 0.5 + 0.5) * h}px`;
    } else {
      dimHeightBadge.style.display = 'none';
    }

    tmpProj.copy(unit.dimAnchors.span).project(camera);
    if (tmpProj.z < 1) {
      dimSpanBadge.style.display = 'block';
      dimSpanBadge.style.left = `${(tmpProj.x * 0.5 + 0.5) * w}px`;
      dimSpanBadge.style.top = `${(-tmpProj.y * 0.5 + 0.5) * h - 10}px`;
    } else {
      dimSpanBadge.style.display = 'none';
    }
  } else {
    dimHeightBadge.style.display = 'none';
    dimSpanBadge.style.display = 'none';
  }

  calloutSvg.innerHTML = svgLines;

  // Update 360° Compass Rose & Zoom Readout
  const azimRad = controls.getAzimuthalAngle();
  const deg = (((azimRad * 180) / Math.PI) % 360 + 360) % 360;
  document.getElementById('azimuthText').textContent = `${String(Math.round(deg)).padStart(3, '0')}°`;
  document.getElementById('compassRose').style.transform = `rotate(${-deg}deg)`;

  const dist = camera.position.distanceTo(controls.target);
  const zoomPct = Math.round((unit.UNIT_META.baseZoomDist / Math.max(0.38, dist)) * 100);
  document.getElementById('zoomDistText').textContent = `ZOOM ${zoomPct}%`;
}

// ============================================================================
// 9. UI CONTROLS, TOOLBAR BUTTONS & KEYBOARD SHORTCUTS
// ============================================================================
function resizeViewport() {
  const w = stageEl.clientWidth;
  const h = stageEl.clientHeight;
  if (w === 0 || h === 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}
window.addEventListener('resize', resizeViewport);

// Prototype Switcher Buttons (LH-H1 "AURA" <-> LH-H12 "MARSS")
document.querySelectorAll('.unit-btn[data-unit]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetUnit = btn.dataset.unit;
    if (targetUnit !== state.activeUnit) {
      switchUnit(targetUnit, false);
    }
  });
});

// Dropdown & Prev/Next Part Stepper
partSelectEl.addEventListener('change', () => selectPart(partSelectEl.value, true));
document.getElementById('prevPartBtn').addEventListener('click', () => {
  const unit = getActiveUnit();
  const idx = unit.PART_ORDER.indexOf(state.selectedPart);
  const prevIdx = (idx - 1 + unit.PART_ORDER.length) % unit.PART_ORDER.length;
  selectPart(unit.PART_ORDER[prevIdx], true);
});
document.getElementById('nextPartBtn').addEventListener('click', () => {
  const unit = getActiveUnit();
  const idx = unit.PART_ORDER.indexOf(state.selectedPart);
  const nextIdx = (idx + 1) % unit.PART_ORDER.length;
  selectPart(unit.PART_ORDER[nextIdx], true);
});

// Camera Preset Views (FRONT, SIDE, BACK, AERIAL, ISO 360°)
document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const unit = getActiveUnit();
    document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const p = unit.CAM_PRESETS[btn.dataset.cam] || unit.CAM_PRESETS.iso;
    tweenCameraTo(controls.target.clone(), p.dist, p.azim, p.elev);
  });
});

// Orbit vs Pan ("Geser") Mode Toggle
const modeOrbitBtn = document.getElementById('modeOrbitBtn');
const modePanBtn = document.getElementById('modePanBtn');

modeOrbitBtn.addEventListener('click', () => {
  controls.mouseButtons.LEFT = THREE.MOUSE.ROTATE;
  controls.touches.ONE = THREE.TOUCH.ROTATE;
  modeOrbitBtn.classList.add('active');
  modePanBtn.classList.remove('active');
  canvas.classList.remove('pan-cursor');
});

modePanBtn.addEventListener('click', () => {
  controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
  controls.touches.ONE = THREE.TOUCH.PAN;
  modePanBtn.classList.add('active');
  modeOrbitBtn.classList.remove('active');
  canvas.classList.add('pan-cursor');
});

// Zoom In / Zoom Out / Auto-360 / Reset View
function zoomByFactor(factor) {
  state.camTween = null;
  const dir = camera.position.clone().sub(controls.target);
  const newLen = Math.min(controls.maxDistance, Math.max(controls.minDistance, dir.length() * factor));
  dir.setLength(newLen);
  camera.position.copy(controls.target).add(dir);
}

document.getElementById('zoomInBtn').addEventListener('click', () => zoomByFactor(0.78));
document.getElementById('zoomOutBtn').addEventListener('click', () => zoomByFactor(1.26));

const autoSpinBtn = document.getElementById('autoSpinBtn');
autoSpinBtn.addEventListener('click', () => {
  state.autoSpin = !state.autoSpin;
  controls.autoRotate = state.autoSpin;
  controls.autoRotateSpeed = 2.2;
  autoSpinBtn.classList.toggle('active', state.autoSpin);
});

document.getElementById('resetViewBtn').addEventListener('click', () => {
  state.isolated = false;
  document.getElementById('isolateToggleBtn').classList.remove('active');
  selectPart('full', true);
});

// CAD Inspection Toggles (X-Ray, Explode, Isolate, Dimensions, Callouts)
const xrayBtn = document.getElementById('xrayToggleBtn');
const toggleXray = () => {
  state.xray = !state.xray;
  xrayBtn.classList.toggle('active', state.xray);
  xrayBtn.classList.toggle('xray-on', state.xray);
  applyVisualStates();
};
xrayBtn.addEventListener('click', toggleXray);

const explodeBtn = document.getElementById('explodeToggleBtn');
const toggleExplode = () => {
  state.exploded = !state.exploded;
  explodeBtn.classList.toggle('active', state.exploded);
};
explodeBtn.addEventListener('click', toggleExplode);

const isolateBtn = document.getElementById('isolateToggleBtn');
const toggleIsolate = () => {
  if (state.selectedPart === 'full' && !state.isolated) {
    const defPart = state.activeUnit === 'marss' ? 'ftorso' : (state.activeUnit === 'arins' ? 'awings' : 'torso');
    selectPart(defPart, true);
  }
  state.isolated = !state.isolated;
  isolateBtn.classList.toggle('active', state.isolated);
  applyVisualStates();
};
isolateBtn.addEventListener('click', toggleIsolate);

const dimBtn = document.getElementById('dimToggleBtn');
const toggleDim = () => {
  state.showDimensions = !state.showDimensions;
  dimBtn.classList.toggle('active', state.showDimensions);
};
dimBtn.addEventListener('click', toggleDim);

const calloutBtn = document.getElementById('calloutToggleBtn');
const toggleCallouts = () => {
  state.showCallouts = !state.showCallouts;
  calloutBtn.classList.toggle('active', state.showCallouts);
};
calloutBtn.addEventListener('click', toggleCallouts);

// Locomotion Mode & Play/Pause + Speed
document.querySelectorAll('[data-motion]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const unit = getActiveUnit();
    document.querySelectorAll('[data-motion]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.motionMode = btn.dataset.motion;
    document.getElementById('kinStateLabel').textContent = unit.MOTION_LABELS[state.motionMode];
    if (!state.isPlaying) {
      state.isPlaying = true;
      updatePlayPauseUI();
    }
  });
});

const playPauseBtn = document.getElementById('playPauseBtn');
function updatePlayPauseUI() {
  playPauseBtn.textContent = state.isPlaying ? '⏸ PAUSE' : '▶ PLAY';
  playPauseBtn.classList.toggle('active', !state.isPlaying);
}
playPauseBtn.addEventListener('click', () => {
  state.isPlaying = !state.isPlaying;
  updatePlayPauseUI();
});

const speedSlider = document.getElementById('speedSlider');
speedSlider.addEventListener('input', () => {
  state.speed = parseFloat(speedSlider.value);
  document.getElementById('speedVal').textContent = `${state.speed.toFixed(1)}×`;
});

// Theme Switcher (CAD Parchment <-> Cyber Night)
document.getElementById('themeToggleBtn').addEventListener('click', () => {
  state.theme = state.theme === 'cad' ? 'cyber' : 'cad';
  document.documentElement.setAttribute('data-theme', state.theme);
  document.getElementById('themeLabel').textContent = state.theme.toUpperCase();

  floorGroup.remove(gridHelperMain);
  gridHelperMain.geometry.dispose();
  gridHelperMain =
    state.theme === 'cyber'
      ? new THREE.GridHelper(8, 32, 0x83e0c0, 0x1c313d)
      : new THREE.GridHelper(8, 32, 0x3b433e, 0xb8beb3);
  gridHelperMain.material.transparent = true;
  gridHelperMain.material.opacity = 0.45;
  floorGroup.add(gridHelperMain);

  const accentColor = state.theme === 'cyber' ? 0x83e0c0 : 0xc92a2a;
  ringMat.color.setHex(accentColor);
  Object.values(units).forEach((u) => {
    if (u && u.dimLines) {
      u.dimLines.forEach((line) => line.material.color.setHex(accentColor));
    }
  });

  applyVisualStates();
});

// Keyboard Shortcuts ([SPACE], [X], [E], [I], [D], [C])
window.addEventListener('keydown', (e) => {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (e.code === 'Space') {
    e.preventDefault();
    state.isPlaying = !state.isPlaying;
    updatePlayPauseUI();
  } else if (e.key === 'x' || e.key === 'X') {
    toggleXray();
  } else if (e.key === 'e' || e.key === 'E') {
    toggleExplode();
  } else if (e.key === 'i' || e.key === 'I') {
    toggleIsolate();
  } else if (e.key === 'd' || e.key === 'D') {
    toggleDim();
  } else if (e.key === 'c' || e.key === 'C') {
    toggleCallouts();
  }
});

// ============================================================================
// 10. MAIN RENDER & ANIMATION LOOP
// ============================================================================
let lastFrameMs = performance.now();
let lastTelemetryMs = 0;

function formatRuntime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
}

function animate(nowMs) {
  requestAnimationFrame(animate);

  const dt = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
  lastFrameMs = nowMs;

  if (state.isPlaying) {
    state.simTime += dt * state.speed;
  }

  const unit = getActiveUnit();

  // Update Active Robot Skeletal Kinematics
  if (state.activeUnit === 'marss' && units.marss && window.MARSS_PROTOTYPE) {
    state.liveCoM = window.MARSS_PROTOTYPE.updateKinematics(
      units.marss.rig,
      state.simTime,
      state.motionMode,
      gridHelperMain,
      state.isPlaying
    );
  } else if (state.activeUnit === 'arins' && units.arins && window.ARINS_PROTOTYPE) {
    state.liveCoM = window.ARINS_PROTOTYPE.updateKinematics(
      units.arins.rig,
      state.simTime,
      state.motionMode,
      gridHelperMain,
      state.isPlaying
    );
  } else {
    updateRobotKinematics(state.simTime);
  }

  // Smooth Exploded-View Layer Separation Animation
  const targetExplode = state.exploded ? 1.0 : 0.0;
  state.explodeProgress += (targetExplode - state.explodeProgress) * Math.min(1, dt * 8.5);
  if (Math.abs(targetExplode - state.explodeProgress) > 0.0005 || state.exploded) {
    unit.allPartRecords.forEach((rec) => {
      const shouldExplodePart =
        state.selectedPart === 'full' || rec.partId === state.selectedPart;
      const amt = shouldExplodePart ? state.explodeProgress : 0;
      rec.mesh.position.copy(rec.basePos).addScaledVector(rec.explodeVec, amt);
    });
  }

  // Smooth Camera Focus Tween
  if (state.camTween) {
    state.camTween.t = Math.min(1, state.camTween.t + dt * 2.8);
    const k = 1 - Math.pow(1 - state.camTween.t, 3); // Cubic ease-out
    camera.position.lerpVectors(state.camTween.fromPos, state.camTween.toPos, k);
    controls.target.lerpVectors(state.camTween.fromTarget, state.camTween.toTarget, k);
    if (state.camTween.t >= 1) {
      state.camTween = null;
    }
  }

  controls.update();
  renderer.render(scene, camera);
  updateProjectedOverlays();

  // Throttle 2D Canvas Telemetry & Clock to ~24 fps for crispness & low CPU overhead
  if (nowMs - lastTelemetryMs > 42) {
    lastTelemetryMs = nowMs;
    drawTelemetryCharts(nowMs / 1000);
    document.getElementById('simRuntime').textContent = formatRuntime(nowMs - state.startTimeMs);
  }
}

// Initialize (supports ?unit=marss or ?unit=arins query parameter)
resizeViewport();
const reqUnit = new URLSearchParams(window.location.search).get('unit');
const initialUnit = (reqUnit && units[reqUnit]) ? reqUnit : 'aura';
switchUnit(initialUnit, true);
requestAnimationFrame(animate);
})();
