/**
 * ============================================================================
 * LH-H3 "ARINS" — ANGELIC WINGED HUMANOID PROTOTYPE MODULE
 * Classic IIFE script (works seamlessly over file:// and http(s)://)
 * Exposes window.ARINS_PROTOTYPE consumed by humanoid.js
 * ============================================================================
 */
(function () {
  'use strict';

  const PART_ORDER = [
    'full',
    'ahead',
    'atorso',
    'awings',
    'abattery',
    'aarms',
    'apelvis',
    'alegs'
  ];

  const PART_REGISTRY = {
    full: {
      code: 'H-H3 // FULL SERAPHIC ASSEMBLY',
      shortLabel: 'H-H3 "ARINS"',
      name: 'Prototipe Humanoid Bersayap Malaikat "ARINS"',
      category: 'AEROSPACE ANGELIC HUMANOID · 56 ACTIVE DOF · 2.76m WINGSPAN',
      desc: 'Prototipe robot humanoid seraphic dengan dua sayap tebal berlapis 3 tingkat (68 bilah bulu airfoil, bentang 2,76 meter) yang menjulang megah ke atas, serta sepasang kaki cakar elang (raptor talons) 4-jari artikulasi yang mampu mencengkram kuat saat melayang maupun mendarat.',
      schematic: 'angel',
      camDist: 4.15,
      camAngle: { azim: 0.34, elev: 0.12 },
      dimensions: [
        { k: 'TINGGI × RENTANG SAYAP', v: '1,820 × 2,760 mm' },
        { k: 'MASSA TOTAL UNIT', v: '61.40 kg (Ultra-Light Aero)' },
        { k: 'DERAJAT KEBEBASAN', v: '56 Active DOF (Tubuh + Sayap + Cakar)' },
        { k: 'KECEPATAN & CENGKRAMAN', v: '14.5 m/s · Grip 420 N' }
      ],
      materials: [
        { k: 'RANGKA UTAMA', v: 'Ti-6Al-4V Hollow Lattice & Carbon-Kevlar Monocoque' },
        { k: 'CANGKANG ARMOR', v: 'Pearl Ceramic-PEEK & Champagne-Gold Anodized Trim' },
        { k: 'BILAH SAYAP (68×)', v: '3-Tier Overlapping T1100G Carbon Airfoil Feathers' },
        { k: 'CAKAR ELANG (8×)', v: 'Hardened Titanium-Carbide Raptor Grasping Talons' }
      ],
      subcomponents: [
        { n: '01', title: 'SERAPHIC HELM & OPTICS', sub: '360° Stereo Vision + Winged Temple Fins', spec: '2.65 kg' },
        { n: '02', title: '3-TIER LUSH WINGS', sub: '2.76m Span · 68 Layered Airfoil Feathers', spec: '16.40 kg' },
        { n: '03', title: 'THORAX & WING PYLON', sub: 'Dual-Core 640 TOPS Flight AI + Titanium Harness', spec: '15.20 kg' },
        { n: '04', title: 'EAGLE RAPTOR TALONS', sub: 'Anisodactyl 3+1 Articulated Grasping Claws', spec: '420 N Grip' }
      ]
    },
    ahead: {
      code: 'AH-01 // SERAPHIC HELM & OPTICS',
      shortLabel: 'AH-01 SERAPH HELM',
      name: 'Kepala Seraphic & Visor Optik 360°',
      category: 'AVIONICS OPTICS · WINGED HELM · 3 DOF',
      desc: 'Helm humanoid ramping aerodinamis dengan visor optik fotonik cyan beresolusi tinggi, sirip pelipis bersayap perunggu-emas, serta gimbal leher 3-DOF terkunci horizon.',
      schematic: 'head',
      camDist: 1.05,
      camAngle: { azim: 0.45, elev: 0.14 },
      dimensions: [
        { k: 'DIMENSI HELM', v: '210 × 158 × 218 mm' },
        { k: 'MASSA MODUL', v: '2.65 kg' },
        { k: 'JARAK DETEKSI LIDAR', v: '180 m · 360° × 90°' },
        { k: 'STABILISASI LEHER', v: '3-DOF Horizon Lock' }
      ],
      materials: [
        { k: 'SHELL CRANIUM', v: 'Pearl Ceramic-PEEK Smooth Contour' },
        { k: 'SIRIP PELIPIS', v: 'Anodized Champagne-Bronze Alloy' },
        { k: 'VISOR DEPAN', v: 'Anti-Glare Sapphire Polycarbonate' },
        { k: 'LEHER SERVO', v: '3-DOF Carbon Tendon Gimbal' }
      ],
      subcomponents: [
        { n: '01', title: 'PHOTONIC VISOR RIBBON', sub: 'Dual 4K Global-Shutter 120fps Stereo Optics', spec: 'FOV 160°' },
        { n: '02', title: 'WINGED TEMPLE FINS', sub: 'Aerodynamic RF & Telemetry Blade Antennas', spec: '2× Sides' },
        { n: '03', title: 'ACOUSTIC BEAMFORMER', sub: '6-Mic Wind-Noise Cancelled Array', spec: '-48 dB' },
        { n: '04', title: 'CERVICAL GYRO GIMBAL', sub: 'Horizon-Locked Head Stabilization', spec: '±45°' }
      ]
    },
    atorso: {
      code: 'AT-02 // THORACIC CHASSIS & PYLON',
      shortLabel: 'AT-02 THORAX CORE',
      name: 'Rangka Dada Aerodinamis & Pilon Sayap Dorsal',
      category: 'FLIGHT AVIONICS · WING LOAD BEARING · 2 DOF',
      desc: 'Struktur dada V-taper ultra-ringan dengan inti reaktor komputasi 640 TOPS dan pilon dorsal titanium yang menahan beban angkat hingga 4.5G dari kedua sayap lebar ARINS.',
      schematic: 'torso',
      camDist: 1.35,
      camAngle: { azim: 0.35, elev: 0.10 },
      dimensions: [
        { k: 'DIMENSI DADA', v: '460 × 360 × 245 mm' },
        { k: 'MASSA MODUL', v: '15.20 kg' },
        { k: 'BEBAN STRUKTUR PILON', v: 'Hingga 2,600 N (4.5G)' },
        { k: 'KOMPUTASI FLIGHT AI', v: '640 TOPS · 2 kHz Control' }
      ],
      materials: [
        { k: 'PILON SAYAP', v: 'CNC Ti-6Al-4V Monoblock Spine' },
        { k: 'ARMOR STERNUM', v: 'Pearl Ceramic-PEEK + Cyan Telemetry Core' },
        { k: 'PENDINGINAN', v: 'Vapor-Chamber Copper Coldplate' },
        { k: 'PINGGANG', v: '2-DOF Dual-Actuator Gimbal' }
      ],
      subcomponents: [
        { n: '01', title: 'SERAPHIC FLIGHT NPU', sub: 'Real-Time Aerodynamic & Balance Controller', spec: '640 TOPS' },
        { n: '02', title: 'CHEST PHOTONIC CORE', sub: 'Status Matrix & Thermal Intake Vent', spec: 'IP66' },
        { n: '03', title: 'DORSAL WING YOKE', sub: 'Load-Bearing Titanium Scapular Bridge', spec: '4.5G Rated' },
        { n: '04', title: 'TRIPLE REDUNDANT IMU', sub: '1,000 Hz Aerospace Attitude Reference', spec: '0.005°' }
      ]
    },
    awings: {
      code: 'AW-03 // 3-TIER LUSH SERAPHIC WINGS',
      shortLabel: 'AW-03 SERAPH WINGS',
      name: 'Sepasang Sayap Lebar Berlapis (68 Bilah Bulu)',
      category: 'AERO PROPULSION · 2.76m SPAN · 3-TIER PLUMAGE',
      desc: 'Dua sayap mekanis tebal, lebar, dan menjulang tinggi dengan rentang 2,76 meter. Tersusun atas 3 lapisan bulu saling menumpuk (68 bilah airfoil komposit: Coverts, Secondaries, dan Primary Pinions) untuk daya angkat maksimal.',
      schematic: 'angel',
      camDist: 3.15,
      camAngle: { azim: 0.45, elev: 0.16 },
      dimensions: [
        { k: 'RENTANG TOTAL SAYAP', v: '2,760 mm (1.38 m / sisi)' },
        { k: 'MASSA SEPASANG SAYAP', v: '16.40 kg (8.2 kg / sisi)' },
        { k: 'JUMLAH BILAH BULU', v: '68 Bilah Berlapis (34 / sisi)' },
        { k: 'LAPISAN BULU (TIERS)', v: '3 Lapisan Tebal (Front + Back)' }
      ],
      materials: [
        { k: 'SPAR UTAMA', v: 'Toray T1100G Hollow Carbon Tube' },
        { k: 'BILAH BULU', v: 'Layered Pearl Composite Airfoil + Cyan Vein' },
        { k: 'ENGSEL PANGKAL', v: 'High-Torque Cycloidal QDD 260 Nm' },
        { k: 'AKTUATOR KIPAS', v: 'Micro-Tendon Feather Pitch Servo' }
      ],
      subcomponents: [
        { n: '01', title: 'UPPER COVERT PLUMAGE', sub: '18× Dense Overlapping Shoulder Feathers (F+B)', spec: '240–380 mm' },
        { n: '02', title: 'MEDIAN SECONDARY LAYER', sub: '22× Wide Shingled Mid-Wing Airfoil Blades', spec: '380–580 mm' },
        { n: '03', title: 'SOARING PRIMARY PINIONS', sub: '28× Long Swept Wingtip Flight Feathers', spec: '560–940 mm' },
        { n: '04', title: 'SCAPULAR ROOT QDD', sub: '3-DOF Flap, Sweep & Fold Primary Drive', spec: '260 Nm' }
      ]
    },
    abattery: {
      code: 'AB-04 // 800V AERO SOLID-STATE PACK',
      shortLabel: 'AB-04 800V FLIGHT CELL',
      name: 'Modul Baterai Penerbangan Solid-State 800V',
      category: 'HIGH-DISCHARGE POWER · 3.6 kWh · DORSAL CORE',
      desc: 'Paket baterai solid-state bertegangan tinggi 800V yang terintegrasi ramping di antara pilon sayap dorsal untuk menyuplai lonjakan daya saat kepakan sayap dan manuver melayang.',
      schematic: 'battery',
      camDist: 1.35,
      camAngle: { azim: 2.65, elev: 0.16 },
      dimensions: [
        { k: 'DIMENSI PACK', v: '320 × 210 × 82 mm' },
        { k: 'MASSA MODUL', v: '7.40 kg' },
        { k: 'KAPASITAS ENERGI', v: '3.60 kWh (420 Wh/kg)' },
        { k: 'DAYA PUNCAK DISCHARGE', v: '18.0 kW (12C Burst)' }
      ],
      materials: [
        { k: 'SEL ENERGI', v: 'Aviation-Grade Solid-State Li-Metal' },
        { k: 'CASING PELINDUNG', v: 'Fire-Retardant Carbon-Titanium Shell' },
        { k: 'BUSBAR', v: 'Silver-Plated High-Voltage Copper' },
        { k: 'PROTEKSI', v: 'IP67 Dual-Stage Thermal Fuse' }
      ],
      subcomponents: [
        { n: '01', title: '800V CELL MODULES', sub: '6× Balanced High-C Solid-State Banks', spec: '3.6 kWh' },
        { n: '02', title: 'REGEN WING INVERTER', sub: 'Harvests Energy on Glide Deceleration', spec: '98.2% Eff' },
        { n: '03', title: 'ACTIVE BMS BOARD', sub: 'Per-Cell Impedance & Thermal Guard', spec: '1 kHz' },
        { n: '04', title: 'QUICK-SWAP LATCH', sub: 'Tool-Free 15-Second Field Replacement', spec: 'Ti-Lock' }
      ]
    },
    aarms: {
      code: 'AA-05 // CELESTIAL MANIPULATORS',
      shortLabel: 'AA-05 BIONIC ARMS',
      name: 'Lengan Manipulator Ramping & Tangan 5-Jari',
      category: 'PRECISION DEXTERITY · 14 ACTIVE DOF · PAIR',
      desc: 'Sepasang lengan berprofil ramping dengan pelindung bahu bersirip aerodinamis, gelang pergelangan bercahaya cyan, dan tangan 5-jari presisi untuk operasi penyelamatan maupun interaksi manusia.',
      schematic: 'hand',
      camDist: 1.45,
      camAngle: { azim: 0.52, elev: 0.10 },
      dimensions: [
        { k: 'PANJANG LENGAN TOTAL', v: '735 mm (Bahu–Ujung Jari)' },
        { k: 'MASSA SEPASANG', v: '7.95 kg (3.97 kg / sisi)' },
        { k: 'PAYLOAD ANGKAT', v: '18 kg (Dual-Arm Carry)' },
        { k: 'DERAJAT KEBEBASAN', v: '14 Active DOF + Tactile' }
      ],
      materials: [
        { k: 'PAULDRON BAHU', v: 'Pearl Ceramic-PEEK Winged Fin' },
        { k: 'RANGKA LENGAN', v: '7075-T6 Forged Hollow Alloy' },
        { k: 'GELANG SENSOR', v: 'Cyan Optical Torque Ring' },
        { k: 'TANGAN 5-JARI', v: 'Titanium Phalanges + Tactile Skin' }
      ],
      subcomponents: [
        { n: '01', title: 'WINGED SHOULDER QDD', sub: '3-DOF Low-Inertia Harmonic Drive', spec: '95 Nm' },
        { n: '02', title: 'SLIM ELBOW ACTUATOR', sub: 'Integrated Hollow-Shaft Cable Routing', spec: '150° Flex' },
        { n: '03', title: 'WRIST PHOTONIC RING', sub: '2-DOF Gimbal + Force/Torque Sensor', spec: '6-Axis' },
        { n: '04', title: '5-FINGER BIONIC HAND', sub: 'Tendon-Driven Precision Grip', spec: '0.1 N Res' }
      ]
    },
    apelvis: {
      code: 'AP-06 // PELVIC CORE & TASSET SKIRTS',
      shortLabel: 'AP-06 PELVIS & TASSETS',
      name: 'Panggul Aerodinamis & Pelat Jubah Tasset',
      category: 'CENTER OF MASS · AERO STABILIZER · 6 DOF',
      desc: 'Struktur panggul penyeimbang pusat massa yang dilengkapi pelat tasset aerodinamis berengsel di sisi kanan-kiri dan belakang—membentuk siluet jubah malaikat sekaligus menstabilkan aliran udara saat meluncur.',
      schematic: 'actuator',
      camDist: 1.35,
      camAngle: { azim: 0.55, elev: 0.08 },
      dimensions: [
        { k: 'DIMENSI PANGGUL', v: '355 × 245 × 205 mm' },
        { k: 'MASSA MODUL', v: '6.20 kg' },
        { k: 'TORSI PINGGUL', v: '260 Nm / sisi' },
        { k: 'SUDUT TASSET', v: '±28° Aero Flex' }
      ],
      materials: [
        { k: 'CRADLE PANGGUL', v: 'Ti-6Al-4V CNC Billet' },
        { k: 'PELAT TASSET', v: 'Ultra-Thin Curved Ceramic-PEEK' },
        { k: 'AKSEN PINGGANG', v: 'Champagne-Bronze Trim & Cyan Node' },
        { k: 'ROTOR PINGGUL', v: 'Dual Outrunner QDD Servos' }
      ],
      subcomponents: [
        { n: '01', title: 'HIP PROPULSION DRUMS', sub: 'Dual 3-DOF Pitch/Roll/Yaw Actuators', spec: '260 Nm' },
        { n: '02', title: 'LATERAL AERO TASSETS', sub: 'Articulated Angelic Robe Fairing Plates', spec: '2× Sides' },
        { n: '03', title: 'DORSAL TAIL FAIRING', sub: 'Rear Vortex Stabilizer Skirt', spec: 'Carbon' },
        { n: '04', title: 'COM BALANCE SENSOR', sub: 'Real-Time ZMP & Flight Trim Telemetry', spec: '1 kHz' }
      ]
    },
    alegs: {
      code: 'AL-07 // RAPTOR LEGS & EAGLE TALONS',
      shortLabel: 'AL-07 EAGLE TALONS',
      name: 'Tungkai Avian & Cakar Elang Pencengkram',
      category: 'RAPTOR GRASPING CLAWS · 20 ACTIVE DOF · ANISODACTYL',
      desc: 'Sepasang tungkai bipedal ringan yang berakhir pada cakar elang mekanis (3 jari depan + 1 jari belakang berlawanan / hallux) dengan kuku melengkung titanium-karbida untuk mencengkram pendaratan vertikal maupun objek di udara.',
      schematic: 'foot',
      camDist: 1.55,
      camAngle: { azim: 0.58, elev: 0.04 },
      dimensions: [
        { k: 'PANJANG TUNGKAI', v: '925 mm (Pinggul–Ujung Cakar)' },
        { k: 'MASSA SEPASANG', v: '15.30 kg (7.65 kg / sisi)' },
        { k: 'GAYA CENGKRAMAN', v: '420 N / Cakar (Locking)' },
        { k: 'KONFIGURASI CAKAR', v: 'Anisodactyl 3 Depan + 1 Belakang' }
      ],
      materials: [
        { k: 'STRUKTUR FEMUR/TIBIA', v: 'Carbon-Titanium Hybrid Spar' },
        { k: 'TARSUS & RUAS JARI', v: 'Scaled Pearl-PEEK & Bronze Knuckles' },
        { k: 'KUKU CAKAR ELANG', v: 'DLC-Coated Titanium-Carbide Hooked Claws' },
        { k: 'TENDON CENGKRAM', v: 'High-Tensile Dyneema-Steel Ratchet Tendon' }
      ],
      subcomponents: [
        { n: '01', title: '3× FRONT GRASPING TOES', sub: '2-Phalanx Articulated Raptor Digits / Foot', spec: '135–165 mm' },
        { n: '02', title: 'REAR OPPOSABLE HALLUX', sub: 'Counter-Clenching Rear Talon Lock', spec: '125 mm' },
        { n: '03', title: 'HOOKED CARBIDE CLAWS', sub: 'Curved Razor-Tip Perch & Snatch Talons', spec: 'HRC 72' },
        { n: '04', title: 'TENDON LOCKING ANKLE', sub: 'Passive-Lock Grip Under Aerial Load', spec: '420 N' }
      ]
    }
  };

  const CALLOUT_PARTS = [
    { id: 'ahead', side: 'right' },
    { id: 'atorso', side: 'right' },
    { id: 'awings', side: 'right' },
    { id: 'alegs', side: 'right' },
    { id: 'abattery', side: 'left' },
    { id: 'aarms', side: 'left' },
    { id: 'apelvis', side: 'left' }
  ];

  const SUBSYSTEM_PILLS = [
    { id: 'full', label: 'FULL ASSEMBLY' },
    { id: 'ahead', label: 'SERAPH HELM' },
    { id: 'atorso', label: 'THORAX CORE' },
    { id: 'awings', label: 'SERAPH WINGS' },
    { id: 'abattery', label: '800V BATTERY' },
    { id: 'aarms', label: 'BIONIC ARMS' },
    { id: 'apelvis', label: 'PELVIS & TASSETS' },
    { id: 'alegs', label: 'EAGLE TALONS' }
  ];

  const MOTION_LABELS = {
    walk: 'SERAPHIC WING FLAP & TALON CLENCH',
    dex: 'FULL 2.76m WING SPREAD & SCAN',
    squat: 'AERODYNAMIC SWOOP & RAPTOR GRASP',
    pose: 'CALIBRATION GROUNDED POSE'
  };

  const MOTION_BUTTONS = [
    { id: 'walk', label: 'WING HOVER' },
    { id: 'dex', label: 'WING SPREAD' },
    { id: 'squat', label: 'AERO SWOOP' },
    { id: 'pose', label: 'REF POSE' }
  ];

  const CAM_PRESETS = {
    iso: { azim: 0.34, elev: 0.12, dist: 4.15 },
    front: { azim: 0.0, elev: 0.08, dist: 4.05 },
    side: { azim: Math.PI / 2, elev: 0.08, dist: 3.65 },
    back: { azim: Math.PI, elev: 0.10, dist: 4.05 },
    top: { azim: 0.0, elev: 1.32, dist: 4.35 }
  };

  const UNIT_META = {
    title: 'SERAPHIC ROBOTICS SIMULATOR',
    rev: 'REV 03.2',
    subtitle: 'AEROSPACE WINGED HUMANOID PLATFORM · SERIES H-H3 "ARINS"',
    unitId: 'H-H3-01',
    modelTag: 'MODEL H-H3 "ARINS"',
    heightText: '1,820 mm',
    massText: '61.40 kg',
    dofText: '56 JOINTS',
    peakTorqueText: '260 Nm',
    defaultTarget: [0, 1.18, 0],
    dimHeightText: '1,820 mm',
    dimSpanText: '2,760 mm WINGSPAN',
    baseZoomDist: 4.15
  };

  /**
   * Builds the sculpted 3D Angelic Winged Humanoid H-H3 "ARINS"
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
    const rig = {
      pelvis: new THREE.Group(),
      waist: new THREE.Group(),
      torso: new THREE.Group(),
      neck: new THREE.Group(),
      head: new THREE.Group(),
      halo: new THREE.Group(),
      tassets: [],
      wings: {},
      left: {},
      right: {}
    };

    // Pelvis at y = 0.94 m so grounded boots sit cleanly at y = 0.000 m and crown reaches 1.82 m!
    rig.pelvis.position.set(0, 0.94, 0);
    root.add(rig.pelvis);

    // Helper: Sculpted lush avian/angelic feather airfoil blade (wide, curved, thick & layered!)
    function addFeatherBlade(parent, sideSign, length, width, pos, rot, explode, options = {}) {
      const {
        matKey = 'shellArmor',
        thickness = 0.015,
        withGlow = false
      } = options;
      const fGrp = new THREE.Group();
      fGrp.position.set(pos[0], pos[1], pos[2]);
      fGrp.rotation.set(rot[0], rot[1], rot[2]);
      parent.add(fGrp);

      // Broad, overlapping organic avian feather contour pointing along -Y
      const hw = width * 0.5;
      const featherGeo = createCurvedPlateGeo([
        [0, 0.028],
        [sideSign * hw * 0.88, -length * 0.12],
        [sideSign * hw * 1.06, -length * 0.38],
        [sideSign * hw * 0.84, -length * 0.72],
        [sideSign * hw * 0.36, -length * 0.93],
        [sideSign * hw * 0.04, -length],
        [-sideSign * hw * 0.42, -length * 0.84],
        [-sideSign * hw * 0.72, -length * 0.52],
        [-sideSign * hw * 0.68, -length * 0.22],
        [-sideSign * hw * 0.44, -length * 0.06]
      ], thickness, 0.0042, 0.42);

      addCadPart(fGrp, featherGeo, matKey, 'awings', {
        layer: 'shell',
        explode,
        edgeThreshold: 24
      });

      // Central structural feather quill/rachis
      addCadPart(fGrp, new THREE.CylinderGeometry(0.0042, 0.0020, length * 0.86, 6), 'darkCarbon', 'awings', {
        layer: 'internal',
        pos: [sideSign * hw * 0.06, -length * 0.44, -0.004],
        edges: false
      });

      if (withGlow) {
        addCadPart(fGrp, new THREE.BoxGeometry(0.0045, length * 0.68, 0.0045), 'glowLed', 'awings', {
          layer: 'shell',
          pos: [sideSign * hw * 0.42, -length * 0.42, thickness + 0.003],
          rot: [0, 0, sideSign * 0.03],
          explode,
          edges: false,
          castShadow: false
        });
      }

      return fGrp;
    }

    // ------------------------------------------------------------------------
    // 1. PELVIS & FLOWING ANGELIC TASSET SKIRTS (AP-06)
    // ------------------------------------------------------------------------
    {
      const p = rig.pelvis;
      const pelvisCore = createAnatomicalLoft([
        { y: 0.068, rx: 0.106, rzFront: 0.070, rzBack: 0.076, square: 0.25 },
        { y: 0.012, rx: 0.124, rzFront: 0.076, rzBack: 0.088, square: 0.25 },
        { y: -0.052, rx: 0.076, rzFront: 0.064, rzBack: 0.072, square: 0.30 },
        { y: -0.082, rx: 0.040, rzFront: 0.048, rzBack: 0.050, square: 0.35 }
      ], 24);
      addCadPart(p, pelvisCore, 'darkCarbon', 'apelvis', {
        layer: 'internal', edges: false
      });

      // Sleek Sculpted Anterior Pelvic Shield + Gold Waist Trim
      const frontPelvis = createCurvedPlateGeo([
        [-0.066, 0.070], [0.066, 0.070], [0.074, 0.025],
        [0.036, -0.070], [0, -0.092], [-0.036, -0.070], [-0.074, 0.025]
      ], 0.018, 0.005, 0.22);
      addCadPart(p, frontPelvis, 'shellArmor', 'apelvis', {
        layer: 'shell', pos: [0, 0.004, 0.068], rot: [0.06, 0, 0], explode: [0, 0, 0.10]
      });

      // Glowing cyan waist centerpiece jewel
      addCadPart(p, new THREE.CylinderGeometry(0.014, 0.014, 0.012, 6), 'glowLed', 'apelvis', {
        layer: 'shell', pos: [0, 0.050, 0.088], rot: [Math.PI / 2, 0, 0], explode: [0, 0, 0.12], edges: false, castShadow: false
      });

      // Left & Right Flowing Angelic Tasset Armor Skirts (subtle ethereal robe-plates!)
      [-1, 1].forEach((s) => {
        addRotaryServoDisc(p, 'apelvis', 0.052, 0.038, [s * 0.108, -0.014, 0], [0, 0, Math.PI / 2], [s * 0.06, 0, 0]);

        const tassetPivot = new THREE.Group();
        tassetPivot.position.set(s * 0.128, 0.038, -0.008);
        tassetPivot.rotation.set(0.05, s * 0.18, s * 0.16);
        p.add(tassetPivot);

        const tassetGeo = createCurvedPlateGeo([
          [-0.048, 0.02], [0.048, 0.02], [0.068, -0.24], [0.018, -0.34], [-0.058, -0.22]
        ], 0.012, 0.0035, 0.18);
        addCadPart(tassetPivot, tassetGeo, 'shellArmor', 'apelvis', {
          layer: 'shell', pos: [0, 0, 0], rot: [0, s * Math.PI * 0.5, 0], explode: [s * 0.11, -0.02, 0]
        });
        // Gold filigree accent trim along tasset edge
        addCadPart(tassetPivot, new THREE.BoxGeometry(0.008, 0.24, 0.012), 'copperCoil', 'apelvis', {
          layer: 'shell', pos: [s * 0.008, -0.14, 0.052], rot: [0.06, 0, 0], explode: [s * 0.12, -0.02, 0.02], edges: false
        });
        rig.tassets.push({ pivot: tassetPivot, side: s });
      });

      // Rear flowing dorsal skirt fairing
      const rearSkirt = createCurvedPlateGeo([
        [-0.088, 0.04], [0.088, 0.04], [0.105, -0.22], [0, -0.30], [-0.105, -0.22]
      ], 0.012, 0.0035, 0.22);
      addCadPart(p, rearSkirt, 'shellSecondary', 'apelvis', {
        layer: 'shell', pos: [0, 0.025, -0.084], rot: [-0.16, Math.PI, 0], explode: [0, -0.02, -0.12]
      });

      registerAnchor('apelvis', p, [-0.13, -0.04, 0.05]);
    }

    // ------------------------------------------------------------------------
    // 2. SLENDER WAIST, SCULPTED SERAPHIC TORSO & WING PYLON (AT-02 + AB-04)
    // ------------------------------------------------------------------------
    rig.waist.position.set(0, 0.072, 0);
    rig.pelvis.add(rig.waist);
    rig.torso.position.set(0, 0.115, 0);
    rig.waist.add(rig.torso);

    {
      // Slender athletic mechanical waist with bronze-titanium tendons
      const waistCore = createAnatomicalLoft([
        { y: 0.125, rx: 0.092, rzFront: 0.064, rzBack: 0.068, square: 0.22 },
        { y: 0.060, rx: 0.076, rzFront: 0.056, rzBack: 0.060, square: 0.20 },
        { y: 0.000, rx: 0.088, rzFront: 0.062, rzBack: 0.066, square: 0.22 }
      ], 22);
      addCadPart(rig.waist, waistCore, 'darkCarbon', 'atorso', {
        layer: 'internal', edges: false
      });
      [-1, 1].forEach((s) => {
        const wCable = createTendonGeo([
          [s * 0.098, 0.12, 0.015], [s * 0.082, 0.06, 0.032], [s * 0.094, 0.0, 0.020]
        ], 0.006);
        addCadPart(rig.waist, wCable, 'copperCoil', 'atorso', {
          layer: 'shell', explode: [s * 0.05, 0, 0.02], edges: false
        });
      });

      const t = rig.torso;
      // Internal dark flight-compute core
      const ribCore = createAnatomicalLoft([
        { y: 0.345, rx: 0.126, rzFront: 0.072, rzBack: 0.076, square: 0.28 },
        { y: 0.265, rx: 0.158, rzFront: 0.098, rzBack: 0.092, square: 0.32 },
        { y: 0.165, rx: 0.138, rzFront: 0.090, rzBack: 0.084, square: 0.28 },
        { y: 0.010, rx: 0.092, rzFront: 0.066, rzBack: 0.068, square: 0.22 }
      ], 26);
      addCadPart(t, ribCore, 'darkCarbon', 'atorso', {
        layer: 'internal', edges: false
      });

      // Sculpted Pearl-White Angelic Breastplate Carapace
      const chestShell = createAnatomicalLoft([
        { y: 0.340, rx: 0.124, rzFront: 0.078, rzBack: 0.080, square: 0.30 },
        { y: 0.282, rx: 0.166, rzFront: 0.112, rzBack: 0.096, square: 0.36 },
        { y: 0.215, rx: 0.156, rzFront: 0.114, rzBack: 0.092, square: 0.34 },
        { y: 0.140, rx: 0.128, rzFront: 0.094, rzBack: 0.084, square: 0.28 }
      ], 28);
      addCadPart(t, chestShell, 'shellArmor', 'atorso', {
        layer: 'shell', explode: [0, 0.04, 0.10], edges: false
      });

      // Winged V-Chevron Gold/Pearl Sternum Crest & Glowing Cyan Flight Core Emblem!
      const chestEmblem = createCurvedPlateGeo([
        [0, 0.055], [0.062, 0.025], [0.044, -0.055], [0, -0.082], [-0.044, -0.055], [-0.062, 0.025]
      ], 0.014, 0.004, 0.28);
      addCadPart(t, chestEmblem, 'shellSecondary', 'atorso', {
        layer: 'shell', pos: [0, 0.235, 0.106], rot: [-0.08, 0, 0], explode: [0, 0.02, 0.15]
      });
      // Glowing cyan diamond core in center of chest
      addCadPart(t, new THREE.OctahedronGeometry(0.026, 0), 'glowLed', 'atorso', {
        layer: 'shell', pos: [0, 0.238, 0.120], scale: [0.85, 1.35, 0.45], explode: [0, 0.02, 0.18], edges: false, castShadow: false
      });

      // Golden Collarbone Wing Filigree Trim
      [-1, 1].forEach((s) => {
        const collarGold = createCurvedPlateGeo([
          [s * 0.028, 0.016], [s * 0.128, 0.032], [s * 0.120, 0.006], [s * 0.034, -0.008]
        ], 0.012, 0.003, 0.28);
        addCadPart(t, collarGold, 'copperCoil', 'atorso', {
          layer: 'shell', pos: [0, 0.318, 0.080], rot: [-0.28, 0, 0], explode: [s * 0.05, 0.07, 0.07]
        });
      });

      // Dorsal 800V Solid-State Aero Battery Core (AB-04) nestled between wing pylons
      addCadPart(t, new THREE.BoxGeometry(0.155, 0.22, 0.056), 'copperCoil', 'abattery', {
        layer: 'internal', pos: [0, 0.205, -0.098], explode: [0, 0, -0.10]
      });
      const battCover = createCurvedPlateGeo([
        [-0.082, 0.118], [0.082, 0.118], [0.095, 0.03], [0.068, -0.105], [0, -0.135], [-0.068, -0.105], [-0.095, 0.03]
      ], 0.028, 0.006, 0.26);
      addCadPart(t, battCover, 'shellArmor', 'abattery', {
        layer: 'shell', pos: [0, 0.205, -0.116], rot: [0.05, Math.PI, 0], explode: [0, 0.02, -0.17]
      });
      addCadPart(t, new THREE.BoxGeometry(0.014, 0.14, 0.010), 'glowLed', 'abattery', {
        layer: 'shell', pos: [0, 0.21, -0.148], explode: [0, 0.02, -0.20], edges: false, castShadow: false
      });

      registerAnchor('atorso', t, [0.11, 0.24, 0.11]);
      registerAnchor('abattery', t, [-0.09, 0.21, -0.13]);
    }

    // ------------------------------------------------------------------------
    // 3. TWO LUSH, THICK, SOARING 3-TIER SERAPHIC WINGS (2.76m SPAN, 68 FEATHERS!)
    // ------------------------------------------------------------------------
    function buildSeraphWing(sideSign) {
      // Heavy-duty titanium scapular pylon root on upper back
      const rootPivot = new THREE.Group();
      rootPivot.position.set(sideSign * 0.082, 0.270, -0.105);
      rig.torso.add(rootPivot);

      // Circular Glowing Wing-Root QDD Actuator Disc
      addRotaryServoDisc(rootPivot, 'awings', 0.054, 0.048, [0, 0, 0], [Math.PI / 2, 0, 0], [sideSign * 0.04, 0.02, -0.06]);
      addCadPart(rootPivot, new THREE.TorusGeometry(0.036, 0.005, 10, 24), 'glowLed', 'awings', {
        layer: 'shell', pos: [0, 0, -0.026], explode: [sideSign * 0.04, 0.02, -0.07], edges: false, castShadow: false
      });

      // Inner Wing Arm (Sweeps UPWARD & OUTWARD in a soaring V-arch like the angel reference!)
      const innerSpar = new THREE.Group();
      rootPivot.add(innerSpar);

      // Thick curved structural leading-edge spar rising gracefully upward
      const innerCurve = createTendonGeo([
        [0, 0, 0],
        [sideSign * 0.16, 0.16, -0.025],
        [sideSign * 0.34, 0.32, -0.048],
        [sideSign * 0.48, 0.40, -0.065]
      ], 0.022);
      addCadPart(innerSpar, innerCurve, 'titaniumFrame', 'awings', {
        layer: 'internal', edges: false
      });
      const mantleCurve = createTendonGeo([
        [sideSign * 0.02, 0.025, 0.014],
        [sideSign * 0.18, 0.19, -0.012],
        [sideSign * 0.44, 0.41, -0.052]
      ], 0.030);
      addCadPart(innerSpar, mantleCurve, 'shellArmor', 'awings', {
        layer: 'shell', explode: [sideSign * 0.08, 0.06, -0.04], edges: false
      });

      const innerFeathers = [];
      // TIER 1 (Inner Back Layer): 6 Long Overlapping Secondary Flight Feathers
      for (let i = 0; i < 6; i++) {
        const u = i / 5; // 0..1 along inner spar
        const px = 0.08 + u * 0.38;
        const py = 0.05 + u * 0.33;
        const pz = -0.018 - u * 0.048;
        const len = 0.44 + u * 0.30;
        const w = 0.155 + u * 0.025;
        const rz = 0.16 + u * 0.56;
        const f = addFeatherBlade(
          innerSpar,
          sideSign,
          len,
          w,
          [sideSign * px, py, pz],
          [0.08, -sideSign * (0.08 + u * 0.08), sideSign * rz],
          [sideSign * (0.08 + i * 0.025), -0.02, -0.08],
          { matKey: 'shellArmor', thickness: 0.016, withGlow: i % 2 === 1 }
        );
        innerFeathers.push({ grp: f, baseRz: sideSign * rz });
      }

      // TIER 2 (Inner Mid Shingled Coverts): 5 Plush Medium Feathers layered forward for rich volume!
      for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const px = 0.07 + u * 0.37;
        const py = 0.07 + u * 0.32;
        const pz = 0.008 - u * 0.042;
        const len = 0.28 + u * 0.22;
        const w = 0.155;
        const rz = 0.22 + u * 0.54;
        addFeatherBlade(
          innerSpar,
          sideSign,
          len,
          w,
          [sideSign * px, py, pz],
          [0.12, -sideSign * 0.10, sideSign * rz],
          [sideSign * (0.07 + i * 0.025), 0.02, 0.04],
          { matKey: 'shellSecondary', thickness: 0.015 }
        );
      }

      // TIER 3 (Inner Upper Shoulder Covert Plumage — Front & Back for real 3D thickness!)
      for (let i = 0; i < 4; i++) {
        const u = i / 3;
        const px = 0.06 + u * 0.34;
        const py = 0.08 + u * 0.29;
        const pz = 0.026 - u * 0.036;
        const len = 0.19 + u * 0.12;
        const rz = 0.30 + u * 0.50;
        // Front plush covert
        addFeatherBlade(
          innerSpar,
          sideSign,
          len,
          0.140,
          [sideSign * px, py, pz],
          [0.16, -sideSign * 0.08, sideSign * rz],
          [sideSign * (0.06 + i * 0.02), 0.05, 0.08],
          { matKey: 'shellArmor', thickness: 0.014 }
        );
        // Rear dorsal covert (gives thick plumage from back view too!)
        addFeatherBlade(
          innerSpar,
          sideSign,
          len * 1.15,
          0.145,
          [sideSign * px, py, pz - 0.056],
          [-0.08, -sideSign * 0.08, sideSign * rz],
          [sideSign * (0.06 + i * 0.02), 0.04, -0.11],
          { matKey: 'shellSecondary', thickness: 0.014 }
        );
      }

      // Mid-Wing Elbow Joint (Positioned high & outward so outer wing soars above head!)
      const outerPivot = new THREE.Group();
      outerPivot.position.set(sideSign * 0.47, 0.395, -0.065);
      innerSpar.add(outerPivot);

      addRotaryServoDisc(outerPivot, 'awings', 0.038, 0.036, [0, 0, 0], [Math.PI / 2, 0, 0], [sideSign * 0.09, 0.05, -0.05]);
      addCadPart(outerPivot, new THREE.TorusGeometry(0.024, 0.004, 10, 20), 'glowLed', 'awings', {
        layer: 'shell', pos: [0, 0, -0.020], explode: [sideSign * 0.09, 0.05, -0.06], edges: false, castShadow: false
      });

      // Outer Primary Leading-Edge Wing Spar (SOARS UPWARD & OUTWARD to 1.38m span!)
      const outerCurve = createTendonGeo([
        [0, 0, 0],
        [sideSign * 0.24, 0.16, -0.03],
        [sideSign * 0.50, 0.32, -0.07],
        [sideSign * 0.74, 0.46, -0.12]
      ], 0.018);
      addCadPart(outerPivot, outerCurve, 'shellArmor', 'awings', {
        layer: 'shell', explode: [sideSign * 0.14, 0.06, -0.07], edges: false
      });

      const outerFeathers = [];
      // TIER 1 (Outer Back Layer): 8 Long Sweeping Primary Pinion Feathers (Fanning all the way to soaring tips!)
      for (let i = 0; i < 8; i++) {
        const u = i / 7; // 0..1 toward outer soaring tip
        const px = 0.05 + u * 0.66;
        const py = 0.03 + u * 0.42;
        const pz = -0.010 - u * 0.105;
        // Feathers sweep long & lush; outermost 3 curve dramatically upward-outward like the illustration!
        const len = 0.76 + Math.sin(u * Math.PI * 0.85) * 0.20 - (u > 0.75 ? (u - 0.75) * 0.45 : 0);
        const w = 0.165 - u * 0.035;
        const rz = 0.82 + u * 1.18; // Fans from 47° up to 115° (soaring wingtips!)
        const f = addFeatherBlade(
          outerPivot,
          sideSign,
          len,
          w,
          [sideSign * px, py, pz],
          [0.05, -sideSign * (0.12 + u * 0.10), sideSign * rz],
          [sideSign * (0.14 + i * 0.035), 0.04 + u * 0.05, -0.09 - i * 0.01],
          { matKey: 'shellArmor', thickness: 0.015, withGlow: i % 2 === 0 }
        );
        outerFeathers.push({ grp: f, baseRz: sideSign * rz });
      }

      // TIER 2 (Outer Mid Shingled Coverts): 6 Lush Overlapping Mid-Wing Feathers
      for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const px = 0.04 + u * 0.56;
        const py = 0.04 + u * 0.36;
        const pz = 0.016 - u * 0.088;
        const len = 0.48 + Math.sin(u * Math.PI * 0.8) * 0.12 - u * 0.08;
        const w = 0.155 - u * 0.025;
        const rz = 0.88 + u * 1.05;
        const f = addFeatherBlade(
          outerPivot,
          sideSign,
          len,
          w,
          [sideSign * px, py, pz],
          [0.10, -sideSign * (0.10 + u * 0.08), sideSign * rz],
          [sideSign * (0.13 + i * 0.03), 0.05, 0.05],
          { matKey: 'shellSecondary', thickness: 0.014 }
        );
        outerFeathers.push({ grp: f, baseRz: sideSign * rz });
      }

      // TIER 3 (Outer Leading-Edge Coverts — Front & Back): 5 Dense Upper Plumage Feathers
      for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const px = 0.04 + u * 0.44;
        const py = 0.04 + u * 0.29;
        const pz = 0.032 - u * 0.068;
        const len = 0.28 - u * 0.04;
        const rz = 0.96 + u * 0.92;
        addFeatherBlade(
          outerPivot,
          sideSign,
          len,
          0.135,
          [sideSign * px, py, pz],
          [0.14, -sideSign * 0.09, sideSign * rz],
          [sideSign * (0.12 + i * 0.025), 0.07, 0.09],
          { matKey: 'shellArmor', thickness: 0.013 }
        );
      }

      if (sideSign === 1) {
        registerAnchor('awings', outerPivot, [0.42, 0.06, -0.06]);
      }

      return { rootPivot, innerSpar, outerPivot, innerFeathers, outerFeathers };
    }

    rig.wings.left = buildSeraphWing(1);
    rig.wings.right = buildSeraphWing(-1);

    // ------------------------------------------------------------------------
    // 4. NECK, SERAPHIC HELM & FLOATING CELESTIAL HALO (AH-01)
    // ------------------------------------------------------------------------
    rig.neck.position.set(0, 0.342, 0.002);
    rig.torso.add(rig.neck);
    {
      const n = rig.neck;
      const neckGeo = createAnatomicalLoft([
        { y: 0.105, rx: 0.038, rzFront: 0.042, rzBack: 0.044 },
        { y: 0.050, rx: 0.042, rzFront: 0.044, rzBack: 0.046 },
        { y: -0.006, rx: 0.052, rzFront: 0.052, rzBack: 0.054 }
      ], 18);
      addCadPart(n, neckGeo, 'darkCarbon', 'ahead', { layer: 'internal', edges: false });
      [-1, 1].forEach((s) => {
        const tend = createTendonGeo([
          [s * 0.042, 0.10, -0.01], [s * 0.038, 0.048, 0.018], [s * 0.022, -0.005, 0.042]
        ], 0.006);
        addCadPart(n, tend, 'copperCoil', 'ahead', { layer: 'shell', edges: false });
      });
    }

    rig.head.position.set(0, 0.100, 0.006);
    rig.neck.add(rig.head);
    {
      const h = rig.head;
      // Sleek Sculpted Seraphic Cranium & Faceless Visor Mask
      const crownGeo = createAnatomicalLoft([
        { y: 0.205, rx: 0.034, rzFront: 0.042, rzBack: 0.046 },
        { y: 0.175, rx: 0.068, rzFront: 0.082, rzBack: 0.088 },
        { y: 0.120, rx: 0.076, rzFront: 0.094, rzBack: 0.094 },
        { y: 0.058, rx: 0.060, rzFront: 0.084, rzBack: 0.066 },
        { y: 0.006, rx: 0.030, rzFront: 0.064, rzBack: 0.032 },
        { y: -0.008, rx: 0.016, rzFront: 0.048, rzBack: 0.018 }
      ], 26);
      addCadPart(h, crownGeo, 'shellArmor', 'ahead', {
        layer: 'shell', explode: [0, 0.07, 0.02], edges: false
      });

      // Glowing Cyan Seraphic Optical Visor Ribbon
      const visorRibbon = createAnatomicalLoft([
        { y: 0.118, rx: 0.077, rzFront: 0.096, rzBack: 0.060 },
        { y: 0.096, rx: 0.074, rzFront: 0.095, rzBack: 0.058 }
      ], 24);
      addCadPart(h, visorRibbon, 'visorGlass', 'ahead', {
        layer: 'visor', explode: [0, 0.01, 0.08], edges: false
      });
      const cyanSlit = createAnatomicalLoft([
        { y: 0.110, rx: 0.078, rzFront: 0.098, rzBack: 0.02 },
        { y: 0.103, rx: 0.077, rzFront: 0.097, rzBack: 0.02 }
      ], 20);
      addCadPart(h, cyanSlit, 'glowLed', 'ahead', {
        layer: 'visor', explode: [0, 0.01, 0.095], edges: false, castShadow: false
      });

      // Angelic Swept Wing-Ear Crest Fins on both temples!
      [-1, 1].forEach((s) => {
        const earFin = createCurvedPlateGeo([
          [0, 0.01], [0.045, 0.065], [0.068, 0.042], [0.020, -0.025], [-0.012, -0.015]
        ], 0.008, 0.0025, 0.18);
        addCadPart(h, earFin, 'copperCoil', 'ahead', {
          layer: 'shell', pos: [s * 0.078, 0.108, -0.012], rot: [0, s * Math.PI * 0.56, 0], explode: [s * 0.08, 0.03, -0.02]
        });
      });

      registerAnchor('ahead', h, [0.09, 0.16, 0.03]);
    }

    // ------------------------------------------------------------------------
    // 5. CELESTIAL ARMS WITH WINGED PAULDRONS & HANDS (AA-05)
    // ------------------------------------------------------------------------
    function buildAngelArm(sideSign) {
      const shPitch = new THREE.Group();
      shPitch.position.set(sideSign * 0.195, 0.292, -0.004);
      rig.torso.add(shPitch);

      const shRoll = new THREE.Group();
      shPitch.add(shRoll);

      // Shoulder mechanical ball & winged angelic pauldron blade
      addCadPart(shRoll, new THREE.SphereGeometry(0.044, 18, 14), 'darkCarbon', 'aarms', { layer: 'internal', edges: false });
      const pauldron = createCurvedPlateGeo([
        [-0.042, 0.048], [0.042, 0.048], [0.054, -0.012], [0.032, -0.062], [-0.032, -0.062], [-0.054, -0.012]
      ], 0.014, 0.004, 0.072);
      addCadPart(shRoll, pauldron, 'shellArmor', 'aarms', {
        layer: 'shell', pos: [sideSign * 0.044, -0.010, 0], rot: [0, sideSign * Math.PI * 0.5, -sideSign * 0.22], explode: [sideSign * 0.10, 0.04, 0]
      });

      // Slender Sculpted Upper Arm
      const upperArm = new THREE.Group();
      upperArm.position.set(sideSign * 0.016, -0.048, 0);
      shRoll.add(upperArm);

      const humGeo = createAnatomicalLoft([
        { y: -0.01, rx: 0.034, rzFront: 0.036, rzBack: 0.036 },
        { y: -0.11, rx: 0.037, rzFront: 0.040, rzBack: 0.038 },
        { y: -0.24, rx: 0.026, rzFront: 0.028, rzBack: 0.028 }
      ], 18);
      addCadPart(upperArm, humGeo, 'shellArmor', 'aarms', {
        layer: 'shell', explode: [sideSign * 0.08, 0, 0.02], edges: false
      });

      // Elbow & Tapered Forearm with Glowing Cyan Wrist Ring
      const elbow = new THREE.Group();
      elbow.position.set(0, -0.246, 0);
      upperArm.add(elbow);

      addRotaryServoDisc(elbow, 'aarms', 0.028, 0.048, [0, 0, 0], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0]);
      const foreGeo = createAnatomicalLoft([
        { y: -0.015, rx: 0.030, rzFront: 0.032, rzBack: 0.034 },
        { y: -0.085, rx: 0.034, rzFront: 0.036, rzBack: 0.038 },
        { y: -0.225, rx: 0.021, rzFront: 0.021, rzBack: 0.022 }
      ], 18);
      addCadPart(elbow, foreGeo, 'shellArmor', 'aarms', {
        layer: 'shell', explode: [sideSign * 0.08, 0, -0.02], edges: false
      });

      // Wrist & Dexterous Hand
      const wrist = new THREE.Group();
      wrist.position.set(0, -0.232, 0);
      elbow.add(wrist);

      addCadPart(wrist, new THREE.TorusGeometry(0.023, 0.004, 8, 20), 'glowLed', 'aarms', {
        layer: 'shell', pos: [0, 0.004, 0], rot: [Math.PI / 2, 0, 0], edges: false, castShadow: false
      });
      const palmGeo = createAnatomicalLoft([
        { y: -0.012, rx: 0.012, rzFront: 0.026, rzBack: 0.026, square: 0.3 },
        { y: -0.075, rx: 0.012, rzFront: 0.034, rzBack: 0.032, square: 0.35 }
      ], 16);
      addCadPart(wrist, palmGeo, 'darkCarbon', 'aarms', { layer: 'internal', edges: false });
      [-0.022, -0.007, 0.008, 0.022].forEach((zOff) => {
        addCadPart(wrist, new THREE.CylinderGeometry(0.0052, 0.0038, 0.062, 8), 'shellArmor', 'aarms', {
          layer: 'shell', pos: [0, -0.105, zOff], rot: [0, 0, -sideSign * 0.14], explode: [0, -0.03, 0], edges: false
        });
      });

      if (sideSign === -1) {
        registerAnchor('aarms', elbow, [-0.04, -0.12, 0.03]);
      }

      return { shPitch, shRoll, elbow, wrist };
    }

    rig.left.arm = buildAngelArm(1);
    rig.right.arm = buildAngelArm(-1);

    // ------------------------------------------------------------------------
    // 6. AGILE FLIGHT-LANDING LEGS & VTOL BOOTS (AL-07) — Grounded at y = 0.000m!
    // ------------------------------------------------------------------------
    function buildAngelLeg(sideSign) {
      const hipPitch = new THREE.Group();
      hipPitch.position.set(sideSign * 0.094, -0.015, 0);
      rig.pelvis.add(hipPitch);

      const hipRoll = new THREE.Group();
      hipPitch.add(hipRoll);

      // Sculpted Aerodynamic Thigh
      const thighGeo = createAnatomicalLoft([
        { y: 0.005, rx: 0.058, rzFront: 0.060, rzBack: 0.062 },
        { y: -0.15, rx: 0.066, rzFront: 0.070, rzBack: 0.066 },
        { y: -0.32, rx: 0.048, rzFront: 0.052, rzBack: 0.050 },
        { y: -0.405, rx: 0.038, rzFront: 0.042, rzBack: 0.042 }
      ], 22);
      addCadPart(hipRoll, thighGeo, 'shellArmor', 'alegs', {
        layer: 'shell', explode: [sideSign * 0.07, 0.02, 0.05], edges: false
      });

      // Knee & Aerodynamic Calf Shroud
      const knee = new THREE.Group();
      knee.position.set(0, -0.420, 0);
      hipRoll.add(knee);

      addRotaryServoDisc(knee, 'alegs', 0.040, 0.068, [0, 0, -0.004], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0]);
      const shinGeo = createAnatomicalLoft([
        { y: -0.03, rx: 0.046, rzFront: 0.046, rzBack: 0.052 },
        { y: -0.12, rx: 0.054, rzFront: 0.048, rzBack: 0.072 },
        { y: -0.28, rx: 0.036, rzFront: 0.038, rzBack: 0.036 },
        { y: -0.40, rx: 0.028, rzFront: 0.030, rzBack: 0.028 }
      ], 22);
      addCadPart(knee, shinGeo, 'shellArmor', 'alegs', {
        layer: 'shell', explode: [sideSign * 0.06, 0, 0.06], edges: false
      });
      // Chrome Achilles shock-absorber rod
      addCadPart(knee, new THREE.CylinderGeometry(0.006, 0.006, 0.28, 10), 'chromeRod', 'alegs', {
        layer: 'internal', pos: [0, -0.22, -0.036], edges: false
      });

      // RAPTOR EAGLE GRASPING TALONS (Anisodactyl: 3 Forward + 1 Rear Opposable Hallux!)
      // Ankle hub at world y = 0.085 m -> gripping sole/talon tips rest cleanly at y = 0.000 m when grounded!
      const ankle = new THREE.Group();
      ankle.position.set(0, -0.420, 0);
      knee.add(ankle);

      // Scaled Avian Tarsus Hub & Circular Cyan Ankle Servo
      addRotaryServoDisc(ankle, 'alegs', 0.028, 0.052, [0, -0.004, -0.004], [0, 0, Math.PI / 2], [sideSign * 0.05, 0, 0]);
      addCadPart(ankle, new THREE.TorusGeometry(0.021, 0.0038, 8, 20), 'glowLed', 'alegs', {
        layer: 'shell', pos: [sideSign * 0.029, -0.004, -0.004], rot: [0, Math.PI / 2, 0], edges: false, castShadow: false
      });

      // Armored Avian Tarsometatarsus Foot Palm (Bronze-Gold & Pearl Raptor Base)
      const tarsusGeo = createAnatomicalLoft([
        { y: -0.006, rx: 0.032, rzFront: 0.036, rzBack: 0.034 },
        { y: -0.042, rx: 0.040, rzFront: 0.048, rzBack: 0.042 },
        { y: -0.068, rx: 0.044, rzFront: 0.050, rzBack: 0.042 }
      ], 18);
      addCadPart(ankle, tarsusGeo, 'copperCoil', 'alegs', {
        layer: 'shell', explode: [0, 0.02, 0], edges: false
      });
      // Central gripping raptor palm pad (sits at -0.078 m)
      addCadPart(ankle, new THREE.SphereGeometry(0.034, 14, 10), 'darkCarbon', 'alegs', {
        layer: 'shell', pos: [0, -0.062, 0.004], scale: [1.1, 0.55, 1.15], edges: false
      });

      // Helper: Builds one 2-Phalanx Articulated Eagle Toe with Curved Razor Hooked Claw!
      function buildEagleTalon(yaw, basePos, len1, len2, isRear) {
        const toeRoot = new THREE.Group();
        toeRoot.position.set(basePos[0], basePos[1], basePos[2]);
        toeRoot.rotation.set(0, yaw, 0);
        ankle.add(toeRoot);

        // Proximal Digit Pivot (clenches around local X axis!)
        const proximal = new THREE.Group();
        toeRoot.add(proximal);

        // Bronze knuckle joint + scaled pearl-white proximal phalanx extending along +Z
        addCadPart(proximal, new THREE.SphereGeometry(0.015, 12, 10), 'copperCoil', 'alegs', {
          layer: 'shell', pos: [0, 0, 0], edges: false
        });
        addCadPart(proximal, new THREE.CylinderGeometry(0.012, 0.015, len1, 12), 'shellArmor', 'alegs', {
          layer: 'shell', pos: [0, -0.006, len1 * 0.5], rot: [Math.PI / 2 + 0.14, 0, 0], explode: [0, 0, 0.03], edges: false
        });
        // Scaled raptor dorsal ridge rings on toe
        addCadPart(proximal, new THREE.BoxGeometry(0.018, 0.010, len1 * 0.55), 'copperCoil', 'alegs', {
          layer: 'shell', pos: [0, 0.007, len1 * 0.45], rot: [0.14, 0, 0], explode: [0, 0.02, 0.03], edges: false
        });

        // Distal Digit Pivot (second clutching knuckle!)
        const distal = new THREE.Group();
        distal.position.set(0, -0.010, len1);
        proximal.add(distal);

        addCadPart(distal, new THREE.SphereGeometry(0.012, 10, 8), 'copperCoil', 'alegs', {
          layer: 'shell', pos: [0, 0, 0], edges: false
        });
        addCadPart(distal, new THREE.CylinderGeometry(0.009, 0.012, len2, 10), 'shellSecondary', 'alegs', {
          layer: 'shell', pos: [0, -0.008, len2 * 0.48], rot: [Math.PI / 2 + 0.28, 0, 0], explode: [0, -0.01, 0.04], edges: false
        });

        // FIERCE CURVED HOOKED EAGLE TALON CLAW (Dark Titanium-Carbide Curved Blade!)
        const clawCurve = createTendonGeo([
          [0, -0.014, len2 * 0.92],
          [0, -0.016, len2 + 0.032],
          [0, -0.044, len2 + 0.050],
          [0, -0.072, len2 + 0.034]
        ], 0.0075);
        addCadPart(distal, clawCurve, 'darkCarbon', 'alegs', {
          layer: 'shell', explode: [0, -0.03, 0.06], edges: false
        });
        // Razor-sharp curved claw tip cone
        addCadPart(distal, new THREE.ConeGeometry(0.0072, 0.032, 8), 'darkCarbon', 'alegs', {
          layer: 'shell', pos: [0, -0.076, len2 + 0.028], rot: [-2.45, 0, 0], explode: [0, -0.04, 0.07], edges: false
        });

        return { proximal, distal, isRear };
      }

      // 3 Forward Grasping Eagle Toes (Inner, Center-Longest, Outer) + 1 Rear Opposable Hallux!
      const talons = [
        buildEagleTalon(sideSign * 0.44, [sideSign * 0.026, -0.056, 0.032], 0.058, 0.050, false),
        buildEagleTalon(0.0, [0, -0.056, 0.040], 0.074, 0.062, false),
        buildEagleTalon(-sideSign * 0.44, [-sideSign * 0.026, -0.056, 0.032], 0.058, 0.050, false),
        buildEagleTalon(Math.PI, [0, -0.054, -0.032], 0.054, 0.046, true)
      ];

      if (sideSign === 1) {
        registerAnchor('alegs', ankle, [0.06, -0.04, 0.08]);
      }

      return { hipPitch, hipRoll, knee, ankle, talons };
    }

    rig.left.leg = buildAngelLeg(1);
    rig.right.leg = buildAngelLeg(-1);

    // ------------------------------------------------------------------------
    // 7. 3D DIMENSION RULERS FOR ARINS (1,820mm HEIGHT × 2,760mm WINGSPAN)
    // ------------------------------------------------------------------------
    const dimGroup = new THREE.Group();
    const hLine = build3DDimensionLine([-1.46, 0.0, 0], [-1.46, 1.82, 0], new THREE.Vector3(1, 0, 0));
    const wLine = build3DDimensionLine([-1.38, 2.38, -0.14], [1.38, 2.38, -0.14], new THREE.Vector3(0, 1, 0));
    dimGroup.add(hLine, wLine);

    return {
      root,
      rig,
      dimGroup,
      dimLines: [hLine, wLine],
      dimAnchors: {
        height: new THREE.Vector3(-1.46, 0.94, 0),
        span: new THREE.Vector3(0.0, 2.42, -0.14)
      }
    };
  }

  /**
   * Real-time Seraphic Kinematics (Wing Hover + Eagle Talon Clench, Full Spread, Aero Swoop, Ref Pose)
   */
  function updateKinematics(rig, t, motionMode, gridHelperMain, isPlaying) {
    // Reset neutral grounded pose
    rig.pelvis.position.set(0, 0.94, 0);
    rig.pelvis.rotation.set(0, 0, 0);
    rig.waist.rotation.set(0, 0, 0);
    rig.torso.rotation.set(0, 0, 0);
    rig.neck.rotation.set(0, 0, 0);
    rig.head.rotation.set(0, 0, 0);

    // Gentle celestial halo spin always active
    rig.halo.rotation.z = t * 0.45;

    const setTalonClench = (leg, clenchAmt) => {
      // clenchAmt: 0 = flat grounded perch, 1 = fierce swooping eagle grasping claw!
      leg.talons.forEach((tl) => {
        tl.proximal.rotation.x = -0.12 + clenchAmt * 0.62;
        tl.distal.rotation.x = -0.22 + clenchAmt * 0.78;
      });
    };

    ['left', 'right'].forEach((side) => {
      const s = side === 'left' ? 1 : -1;
      rig[side].arm.shPitch.rotation.set(0, 0, 0);
      rig[side].arm.shRoll.rotation.set(0, 0, s * 0.14);
      rig[side].arm.elbow.rotation.set(-0.18, 0, 0);
      rig[side].arm.wrist.rotation.set(0, 0, 0);

      rig[side].leg.hipPitch.rotation.set(0, 0, 0);
      rig[side].leg.hipRoll.rotation.set(0, 0, 0);
      rig[side].leg.knee.rotation.set(0, 0, 0);
      rig[side].leg.ankle.rotation.set(0, 0, 0);
      setTalonClench(rig[side].leg, 0.15);

      rig.wings[side].rootPivot.rotation.set(0, 0, 0);
      rig.wings[side].outerPivot.rotation.set(0, 0, 0);
      rig.wings[side].outerFeathers.forEach((f) => {
        f.grp.rotation.z = f.baseRz;
      });
    });

    rig.tassets.forEach(({ pivot, side }) => {
      pivot.rotation.z = side * 0.16;
    });

    if (motionMode === 'walk') {
      // Majestic Seraphic Wing Flap & Low-Altitude Hover with Clenching Eagle Talons!
      const w = t * 2.1;
      const flap = Math.sin(w);
      const lift = Math.cos(w);

      // Gentle levitation hover (0.24 m above floor so left knee bent UP & right knee bent DOWN read clearly!)
      rig.pelvis.position.y = 1.18 + lift * 0.05;
      rig.pelvis.rotation.x = 0.08 + flap * 0.03;
      rig.torso.rotation.x = -0.04;
      rig.head.rotation.x = -0.04 + Math.sin(w * 0.5) * 0.04;
      rig.head.rotation.y = Math.sin(t * 0.65) * 0.14;

      // Sweeping 2-Stage Lush Angelic Wingbeat
      ['left', 'right'].forEach((side) => {
        const s = side === 'left' ? 1 : -1;
        const wing = rig.wings[side];
        wing.rootPivot.rotation.y = -s * (0.22 + flap * 0.30);
        wing.rootPivot.rotation.z = s * (0.02 + flap * 0.14);
        wing.outerPivot.rotation.y = -s * (0.10 + Math.sin(w - 0.75) * 0.24);
        wing.outerPivot.rotation.z = s * (Math.sin(w - 0.75) * 0.12);

        wing.outerFeathers.forEach((f, idx) => {
          f.grp.rotation.z = f.baseRz + s * Math.sin(w - 0.9 - idx * 0.08) * 0.06;
        });

        // Graceful trailing angelic arms
        rig[side].arm.shPitch.rotation.x = -0.10 + lift * 0.08;
        rig[side].arm.shRoll.rotation.z = s * (0.24 + lift * 0.08);
        rig[side].arm.elbow.rotation.x = -0.26;

        // Dynamic Angelic Raptor Legs:
        // Left knee bent UPWARD high (tucked forward-up), Right leg/knee bent DOWNWARD!
        if (side === 'left') {
          rig[side].leg.hipPitch.rotation.x = -1.04 + lift * 0.06;
          rig[side].leg.hipRoll.rotation.z = 0.14;
          rig[side].leg.knee.rotation.x = 1.62 - lift * 0.05;
          rig[side].leg.ankle.rotation.x = 0.28;
        } else {
          rig[side].leg.hipPitch.rotation.x = 0.24 - lift * 0.04;
          rig[side].leg.hipRoll.rotation.z = -0.06;
          rig[side].leg.knee.rotation.x = 0.42 + lift * 0.04;
          rig[side].leg.ankle.rotation.x = 0.36;
        }
        setTalonClench(rig[side].leg, 0.82 + Math.sin(w * 0.8 + (side === 'left' ? 0 : 1.2)) * 0.16);
      });

      rig.tassets.forEach(({ pivot, side }) => {
        pivot.rotation.z = side * (0.22 + lift * 0.06);
      });

      if (isPlaying) {
        gridHelperMain.position.z = ((t * 0.45) % 0.25);
      }

      return {
        x: Math.sin(w * 0.5) * 0.12,
        z: lift * 0.18,
        pitch: 4.5 + flap * 2.0,
        roll: Math.sin(w * 0.5) * 1.1,
        loadPct: Math.round(64 + Math.abs(flap) * 20)
      };
    } else if (motionMode === 'dex') {
      // Heroic Grounded Stance with Full 2.76m Seraphic Wing Spread & Talon Perch
      gridHelperMain.position.z = 0;
      const c = t * 1.4;
      const unfurl = Math.sin(c) * 0.5 + 0.5;

      rig.pelvis.position.y = 0.94;
      rig.neck.rotation.y = Math.sin(c * 0.8) * 0.26;
      rig.head.rotation.x = -0.06 + Math.cos(c * 0.9) * 0.08;

      ['left', 'right'].forEach((side) => {
        const s = side === 'left' ? 1 : -1;
        const wing = rig.wings[side];
        wing.rootPivot.rotation.y = -s * (0.04 + (1 - unfurl) * 0.42);
        wing.rootPivot.rotation.z = s * (0.10 * unfurl);
        wing.outerPivot.rotation.y = -s * ((1 - unfurl) * 0.28);

        wing.outerFeathers.forEach((f, idx) => {
          f.grp.rotation.z = f.baseRz + s * Math.sin(c * 2.4 - idx * 0.25) * 0.05;
        });

        rig[side].arm.shPitch.rotation.x = -0.18 * unfurl;
        rig[side].arm.shRoll.rotation.z = s * (0.16 + unfurl * 0.38);
        rig[side].arm.elbow.rotation.x = -0.22 - unfurl * 0.18;
        setTalonClench(rig[side].leg, 0.12);
      });

      return {
        x: 0,
        z: 0.08,
        pitch: -1.5 * unfurl,
        roll: 0,
        loadPct: Math.round(42 + unfurl * 22)
      };
    } else if (motionMode === 'squat') {
      // High-Speed Raptor Swoop Attack Posture (Talons thrust forward & clenched like a diving eagle!)
      const c = t * 2.0;
      rig.pelvis.position.set(0, 1.18 + Math.sin(c) * 0.03, 0);
      rig.pelvis.rotation.x = 0.34;
      rig.torso.rotation.x = 0.12;
      rig.head.rotation.x = -0.36;

      ['left', 'right'].forEach((side) => {
        const s = side === 'left' ? 1 : -1;
        const wing = rig.wings[side];
        wing.rootPivot.rotation.y = -s * (0.48 + Math.sin(c) * 0.06);
        wing.rootPivot.rotation.z = s * 0.14;
        wing.outerPivot.rotation.y = -s * 0.22;

        rig[side].arm.shPitch.rotation.x = 0.35;
        rig[side].arm.shRoll.rotation.z = s * 0.24;
        rig[side].arm.elbow.rotation.x = -0.20;

        // Forward-reaching swooping eagle talons ready to snatch!
        rig[side].leg.hipPitch.rotation.x = -0.58;
        rig[side].leg.knee.rotation.x = 0.32;
        rig[side].leg.ankle.rotation.x = -0.18;
        setTalonClench(rig[side].leg, 0.95);
      });

      if (isPlaying) {
        gridHelperMain.position.z = ((t * 1.45) % 0.25);
      }

      return {
        x: Math.sin(c) * 0.10,
        z: 0.36,
        pitch: 24.4,
        roll: Math.sin(c) * 3.2,
        loadPct: Math.round(78 + Math.abs(Math.sin(c)) * 14)
      };
    }

    // Grounded Calibration Reference Pose (wide soaring wings + eagle talons perched at y = 0.000m)
    gridHelperMain.position.z = 0;
    ['left', 'right'].forEach((side) => {
      const s = side === 'left' ? 1 : -1;
      rig.wings[side].rootPivot.rotation.y = -s * 0.14;
      rig.wings[side].outerPivot.rotation.y = -s * 0.06;
      rig[side].arm.shRoll.rotation.z = s * 0.24;
      setTalonClench(rig[side].leg, 0.12);
    });
    return { x: 0, z: 0, pitch: 0.0, roll: 0.0, loadPct: 20 };
  }

  window.ARINS_PROTOTYPE = {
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
