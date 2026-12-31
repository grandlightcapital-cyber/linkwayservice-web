(() => {
  'use strict';

  const I18N = {
    en: {
      'brand.sub': 'CERTIFIED STEEL & REBAR SUPPLY · HK',
      'nav.materials': 'Materials',
      'nav.compliance': 'Compliance & QA',
      'nav.calculator': 'Tonnage Calculator',
      'nav.logistics': 'Logistics',
      'nav.rfq': 'RFQ Desk',
      'nav.quoteCta': 'Quote List',
      'hero.eyebrow': 'HONG KONG STATUTORY GRADE MATERIAL SUPPLY',
      'hero.title': 'Certified Rebar & Structural Steel with Full Mill-to-Site Traceability.',
      'hero.lead':
        'Supplying Hong Kong contractors, civil works, and structural fabricators with Construction Standard CS2:2012 Grade 500B/500C reinforcing bars and BS EN 10025 structural steel sections—backed by EN 10204 3.1 mill certificates and HOKLAS laboratory verification.',
      'hero.ctaPrimary': 'Explore Material Specifications',
      'hero.ctaSecondary': 'Calculate Bar & Section Tonnage',
      'hero.panelLabel': 'ACTIVE COMPLIANCE SCOPE',
      'hero.panelStatus': 'READY FOR BD / CEDD',
      'hero.spec1Label': 'Reinforcing Steel',
      'hero.spec2Label': 'Structural Sections',
      'hero.spec3Label': 'Quality & Testing',
      'hero.spec4Label': 'Supply Formats',
      'ribbon.cs2': 'HK Construction Standard Rebar',
      'ribbon.bs4449': 'Grade B500B & Seismic B500C',
      'ribbon.en10025': 'Structural Sections & Heavy Plates',
      'ribbon.en10204': 'Heat-Tracked Mill Test Certificates',
      'ribbon.hoklas': 'Independent Lab Verification',
      'materials.eyebrow': 'CERTIFIED PRODUCT PROGRAMME',
      'materials.title': 'Reinforcing Steel & Structural Material Catalogue',
      'materials.intro':
        'Every batch supplied by Linkway Service carries an unbroken chain of custody from QA-certified rolling mills to your site, formatted for Hong Kong Buildings Department (BD) and CEDD material submissions.',
      'cat.all': 'All Materials',
      'cat.rebar': 'Reinforcing Bars (CS2)',
      'cat.fabrication': 'Cut & Bent / Couplers',
      'cat.sections': 'Structural Sections',
      'cat.plates': 'Plates & Sheet Piles',
      'steelFeature.eyebrow': 'STRUCTURAL STEEL SERVICE',
      'steelFeature.title': 'Class 1 & Class 2 Structural Sections Ready for Code of Practice 2011 (2023 Ed.)',
      'steelFeature.desc':
        'From temporary lateral support systems (ELS) and H-piles to long-span transfer trusses, we source and stock prime hot-rolled Universal Beams, Universal Columns, Channels, Angles, and EN 10210/10219 Hollow Sections with full Charpy V-notch impact certification and ultrasonic lamination inspection where specified.',
      'steelFeature.pt1': 'Grades S275JR, S355JR, S355J0, and S355J2+N with full CE / UKCA & Mill 3.1 traceability',
      'steelFeature.pt2': 'Standard lengths 6m, 9m, 12m, 14m, and custom cut-to-length band-sawing',
      'steelFeature.pt3': 'Dedicated ELS temporary works stock for rapid foundation & excavation turnarounds',
      'steelFeature.cta': 'Request Structural Stock List',
      'compliance.eyebrow': 'STATUTORY ASSURANCE & TESTING',
      'compliance.title': 'Zero-Compromise Compliance for AP / RSE Submissions',
      'compliance.intro':
        'Hong Kong PNAP APP-45 and CS2:2012 require rigorous mill identity, QA stockist segregation, and independent batch sampling. Our documentation desk prepares audit-ready submission dossiers before material reaches your hoist.',
      'qa.step1Title': 'QA Mill & Rolled Bar Pattern Verification',
      'qa.step1Desc':
        'Only sourced from rolling mills holding valid product conformity certification (CARES / HKQAA / CEDD Bar Pattern Code register) with embossed heat-traceable bar markings.',
      'qa.step2Title': 'ISO 9001 QA Stockist Segregation & Tagging',
      'qa.step2Desc':
        'Every incoming consignment is heat-segregated in covered bays with weather-resistant bar tags linking heat/cast numbers, origin, grade, and nominal diameter.',
      'qa.step3Title': 'HOKLAS Independent Laboratory Batch Testing',
      'qa.step3Desc':
        'Coordinated random sampling per CS2 Table 10 and Code of Practice for Structural Use of Steel for tensile yield, Rm/Re ratio, elongation Agt, bend/rebend, and mass per metre.',
      'qa.step4Title': 'Authorized BD / CEDD Digital Submission Dossier',
      'qa.step4Desc':
        'Signed QA Stockist compliance declarations, EN 10204 3.1 mill certificates, and QR-verifiable Product Conformity Certificates bundled per delivery note.',
      'cert.sampleLabel': 'SAMPLE TRACEABILITY RECORD',
      'cert.title': 'Mill & Compliance Certificate Preview',
      'calc.eyebrow': 'QUANTITY SURVEYING & ESTIMATION',
      'calc.title': 'Rebar & Structural Steel Tonnage Estimator',
      'calc.intro':
        'Compute nominal batch weights using Construction Standard CS2:2012 linear mass factors and EN 10025 section profiles, then push line items straight into your RFQ sheet.',
      'calc.tabRebar': 'Reinforcing Bar (CS2:2012)',
      'calc.tabSection': 'Structural Steel & Plates',
      'calc.grade': 'Steel Grade & Standard',
      'calc.diameter': 'Nominal Bar Diameter',
      'calc.barLength': 'Bar Length (metres)',
      'calc.barQty': 'Quantity (bars)',
      'calc.profile': 'Section / Plate Type',
      'calc.steelGrade': 'Material Grade',
      'calc.pieceLength': 'Piece Length (metres)',
      'calc.pieceQty': 'Quantity (pieces)',
      'calc.plateThick': 'Thickness (mm)',
      'calc.plateWidth': 'Width (mm)',
      'calc.unitMass': 'Unit Linear Mass',
      'calc.pieceWeight': 'Single Piece Weight',
      'calc.totalTonnage': 'Estimated Total Tonnage',
      'calc.bundles': 'Est. 2.0 MT Bundles',
      'calc.addRfq': 'Add Line Item to RFQ',
      'logistics.eyebrow': 'TERRITORY-WIDE DISPATCH',
      'logistics.title': 'Scheduled Site Delivery Across Hong Kong',
      'logistics.intro':
        'Coordinated crane-lorry offloading, flat-bed haulage, and marine barging slots aligned to urban site access windows and tower crane hook times.',
      'log.t1Title': 'Ex-Stock Straight Bars & Sections',
      'log.t1Desc':
        'Direct dispatch from New Territories QA stockyard bays for standard 12m straight rebars (T10–T50) and stock UB/UC/ELS sections.',
      'log.t2Title': 'Cut, Bent & Threaded Rebar Schedules',
      'log.t2Desc':
        'Bar bending schedules (BBS) processed via CEDD-approved prefabrication yards, bundled by floor/pour sequence with colour-coded pour tags.',
      'log.t3Title': 'Direct Mill Indent & Marine Barging',
      'log.t3Desc':
        'Bulk project allocations (500+ MT) with mill-direct delivery, Lantau / HKIA / Tseung Kwan O barge coordination, and locked-in batch pricing.',
      'log.zonesLabel': 'ACTIVE DELIVERY CORRIDORS:',
      'rfq.eyebrow': 'PROCUREMENT & TENDER DESK',
      'rfq.title': 'Request for Quotation (RFQ) & Technical Submittal',
      'rfq.intro':
        'Compile your required rebar and structural steel schedule below. Export a structured RFQ specification sheet or send directly to our Hong Kong estimating desk.',
      'rfq.clear': 'Clear List',
      'rfq.estTotal': 'Total Scheduled Weight',
      'rfq.company': 'Company / Contractor Name *',
      'rfq.contactName': 'Contact Person & Title *',
      'rfq.email': 'Work Email *',
      'rfq.phone': 'Telephone / WhatsApp',
      'rfq.project': 'Project Name / Contract No.',
      'rfq.zone': 'Delivery District',
      'rfq.docsLegend': 'Required Certification Package',
      'rfq.notes': 'Bar Bending Schedule / Delivery Notes',
      'rfq.submit': 'Prepare RFQ Package',
      'rfq.downloadCsv': 'Download Schedule (.CSV)',
      'rfq.readyTitle': 'RFQ Summary Prepared',
      'rfq.copyText': 'Copy Summary',
      'rfq.sendEmail': 'Open in Email Client (sales@linkwayservice.com.hk)',
      'footer.desc':
        'Certified supplier of CS2:2012 steel reinforcing bars, cut-and-bent schedules, and BS EN 10025 structural steel materials serving Hong Kong public works, foundation, and building contractors.',
      'footer.standards': 'Applicable Standards',
      'footer.contact': 'Material Desk & Dispatch',
      'footer.region': 'Hong Kong SAR · Territory-Wide Supply',
      'footer.rights': 'All rights reserved.',
      'footer.note': 'Specifications subject to mill certificate verification per batch.',
    },
    zh: {
      'brand.sub': '香港認證鋼筋及結構鋼材供應商',
      'nav.materials': '認證鋼材目錄',
      'nav.compliance': '合規及檢測',
      'nav.calculator': '噸位計算器',
      'nav.logistics': '全港物流配送',
      'nav.rfq': '報價單 (RFQ)',
      'nav.quoteCta': '報價清單',
      'hero.eyebrow': '符合香港法定建築標準之鋼材供應',
      'hero.title': '全溯源認證鋼筋與結構鋼材，直達香港工程地盤。',
      'hero.lead':
        '專注為香港總承建商、土木基建及鋼結構分判商供應符合《香港建築標準 CS2:2012》500B / 500C 級螺紋鋼筋及 BS EN 10025 結構型鋼——每批隨附 EN 10204 3.1 鋼廠質檢證明書及 HOKLAS 認可實驗室測試文件。',
      'hero.ctaPrimary': '瀏覽鋼材規格目錄',
      'hero.ctaSecondary': '計算鋼筋及型鋼噸位',
      'hero.panelLabel': '現行合規認證範圍',
      'hero.panelStatus': '符合 BD / CEDD 呈報',
      'hero.spec1Label': '混凝土鋼筋',
      'hero.spec2Label': '結構型鋼及鋼板',
      'hero.spec3Label': '品質保證及檢測',
      'hero.spec4Label': '供應規格',
      'ribbon.cs2': '香港建築標準螺紋鋼筋',
      'ribbon.bs4449': 'B500B 及高延性 B500C 抗震級',
      'ribbon.en10025': '工字鋼、柱鋼及厚鋼板',
      'ribbon.en10204': '爐號追蹤鋼廠 3.1 質檢書',
      'ribbon.hoklas': '香港實驗所認可計劃獨立檢測',
      'materials.eyebrow': '認證產品線',
      'materials.title': '認證鋼筋及結構鋼材規格目錄',
      'materials.intro':
        '聯威供應之每批鋼材均具備由認可鋼廠至地盤之完整溯源紀錄，可直接配合屋宇署 (BD) 及土木工程拓展署 (CEDD) 材料呈報審批。',
      'cat.all': '全部產品',
      'cat.rebar': '建築鋼筋 (CS2)',
      'cat.fabrication': '預製剪屈及接駁器',
      'cat.sections': '結構型鋼',
      'cat.plates': '鋼板及鋼板樁',
      'steelFeature.eyebrow': '結構鋼材專線',
      'steelFeature.title': '符合香港《鋼結構作業守則 2011 (2023 版)》之 Class 1 及 Class 2 型鋼',
      'steelFeature.desc':
        '涵蓋深層開挖臨時支撐 (ELS)、工字鋼樁至大跨度轉換桁架，我們備有熱軋工字鋼 (UB)、柱鋼 (UC)、槽鋼、角鋼及 EN 10210/10219 空心型鋼現貨，並可按工程要求提供夏比衝擊測試及超聲波探傷報告。',
      'steelFeature.pt1': '備有 S275JR、S355JR、S355J0 及 S355J2+N 級別，具完整 3.1 鋼廠質檢證明',
      'steelFeature.pt2': '標準 6m、9m、12m、14m 定尺及代客精密切割長度',
      'steelFeature.pt3': '特設基建及地基 ELS 臨時支撐常備庫存，配合緊迫工期',
      'steelFeature.cta': '索取結構鋼材現貨表',
      'compliance.eyebrow': '法定品質保證與化驗',
      'compliance.title': '全面支援認可人士 (AP) 及註冊結構工程師 (RSE) 呈報要求',
      'compliance.intro':
        '嚴格執行屋宇署作業備考 PNAP APP-45 及 CS2:2012 規定，落實鋼廠身份核證、QA 分批堆存及獨立抽樣檢測，於發貨前備妥完整技術呈報文件。',
      'qa.step1Title': '鋼廠認證及壓紋代號核驗',
      'qa.step1Desc': '僅採購持有有效產品符合性認證（CARES / HKQAA / CEDD 鋼筋壓紋登記冊）鋼廠出品，確保鋼筋表面壓有清晰可追溯之鋼廠代碼。',
      'qa.step2Title': 'ISO 9001 QA 倉庫分批管理及掛牌',
      'qa.step2Desc': '所有進場鋼材按爐號/批號分區存放於有蓋倉位，並掛附防水溯源標籤，列明產地、鋼廠、級別及直徑。',
      'qa.step3Title': 'HOKLAS 認可實驗室獨立抽樣檢測',
      'qa.step3Desc': '按 CS2 表 10 及鋼結構作業守則協調隨機抽樣，測試屈服強度、強屈比 Rm/Re、最大總伸長率 Agt、冷彎/反彎及每米重量。',
      'qa.step4Title': 'BD / CEDD 電子合規呈報文件套',
      'qa.step4Desc': '隨每張送貨單提供 QA 存貨商簽署聲明、EN 10204 3.1 質檢書及可掃碼核驗之產品合格證書。',
      'cert.sampleLabel': '溯源檔案樣本',
      'cert.title': '鋼廠質檢及合規證明預覽',
      'calc.eyebrow': '工料測量及工程估算',
      'calc.title': '鋼筋與結構鋼材重量計算器',
      'calc.intro':
        '根據 CS2:2012 標準每米理論重量及 EN 10025 型鋼參數快速計算批次噸位，並可一鍵加入報價清單。',
      'calc.tabRebar': '建築鋼筋 (CS2:2012)',
      'calc.tabSection': '結構型鋼及鋼板',
      'calc.grade': '鋼材級別及標準',
      'calc.diameter': '鋼筋公稱直徑',
      'calc.barLength': '單支長度 (米)',
      'calc.barQty': '數量 (支)',
      'calc.profile': '型鋼規格 / 鋼板',
      'calc.steelGrade': '鋼材牌號',
      'calc.pieceLength': '單件長度 (米)',
      'calc.pieceQty': '數量 (件)',
      'calc.plateThick': '板厚 (毫米 mm)',
      'calc.plateWidth': '板寬 (毫米 mm)',
      'calc.unitMass': '每米理論重量',
      'calc.pieceWeight': '單件重量',
      'calc.totalTonnage': '估算總噸位',
      'calc.bundles': '估算 2.0 噸紮數',
      'calc.addRfq': '加入報價清單',
      'logistics.eyebrow': '全港覆蓋配送',
      'logistics.title': '配合地盤施工窗口之準時配送網絡',
      'logistics.intro':
        '協調吊雞車卸貨、平板拖頭及海路躉船駁運，精準對接市區限時卸貨及天秤吊運時段。',
      'log.t1Title': '現貨直條鋼筋及型鋼 (24–48 小時)',
      'log.t1Desc': '由新界 QA 倉庫直接派車，極速供應 12 米標準直條鋼筋 (T10–T50) 及常備工字鋼/ELS 材料。',
      'log.t2Title': '預製剪屈及絞牙鋼筋 (3–5 天)',
      'log.t2Desc': '配合 CEDD 認可鋼筋預製工場按鋼筋表 (BBS) 加工，按樓層及澆築批次分色掛牌配送。',
      'log.t3Title': '大宗直訂及海路躉船運輸',
      'log.t3Desc': '支援 500 噸以上項目鋼廠直訂鎖價，並提供大嶼山、機場三跑及將軍澳海運駁船對接。',
      'log.zonesLabel': '主要配送區域：',
      'rfq.eyebrow': '報價及投標支援部',
      'rfq.title': '鋼材報價申請 (RFQ) 及技術文件清單',
      'rfq.intro':
        '在下方整理您的鋼筋及型鋼採購清單，即可匯出標準報價規格表或直接傳送至香港報價部。',
      'rfq.clear': '清空清單',
      'rfq.estTotal': '已選材料總重量',
      'rfq.company': '公司 / 承建商名稱 *',
      'rfq.contactName': '聯絡人及職稱 *',
      'rfq.email': '電郵地址 *',
      'rfq.phone': '聯絡電話 / WhatsApp',
      'rfq.project': '工程項目 / 合約編號',
      'rfq.zone': '送貨地區',
      'rfq.docsLegend': '所需認證及呈報文件',
      'rfq.notes': '鋼筋表備註 / 送貨要求',
      'rfq.submit': '生成報價申請摘要',
      'rfq.downloadCsv': '下載清單 (.CSV)',
      'rfq.readyTitle': '報價申請摘要已備妥',
      'rfq.copyText': '複製內容',
      'rfq.sendEmail': '開啟電郵傳送 (sales@linkwayservice.com.hk)',
      'footer.desc':
        '香港認證 CS2:2012 建築鋼筋、預製剪屈鋼筋及 BS EN 10025 結構鋼材供應商，長期服務公營基建、地基及樓宇建造工程。',
      'footer.standards': '執行標準及規範',
      'footer.contact': '材料報價及調度中心',
      'footer.region': '香港特別行政區 · 全港配送',
      'footer.rights': '版權所有。',
      'footer.note': '所有規格均以每批隨貨鋼廠質檢證明書為準。',
    },
  };

  const PRODUCTS = [
    {
      id: 'cs2-500b',
      category: 'rebar',
      code: 'RB-500B · CS2:2012',
      badge: 'CARES / HKQAA',
      nameEn: 'Deformed High-Yield Rebar — Grade 500B',
      nameZh: '高拉力變形螺紋鋼筋 — Grade 500B',
      descEn: 'Ribbed carbon steel reinforcing bars for primary RC slabs, columns, core walls, and pile caps.',
      descZh: '適用於主要鋼筋混凝土樓板、柱牆及承台之肋紋高拉力鋼筋。',
      specs: [
        { kEn: 'Standard', kZh: '標準', v: 'CS2:2012 / BS 4449:2005' },
        { kEn: 'Diameters', kZh: '直徑範圍', v: 'T10 – T50 (10–50 mm)' },
        { kEn: 'Yield / Ratio', kZh: '屈服 / 強屈比', v: '≥ 500 MPa · Rm/Re ≥ 1.08' },
        { kEn: 'Lengths', kZh: '長度', v: '6m / 9m / 12m / 18m' },
      ],
      availEn: 'Ex-Stock HK Yard · 24–48h',
      availZh: '香港倉現貨 · 24–48 小時',
      defaultMt: 20,
    },
    {
      id: 'cs2-500c',
      category: 'rebar',
      code: 'RB-500C · SEISMIC',
      badge: 'CLASS 1 PRODUCT CERT',
      nameEn: 'High-Ductility Rebar — Grade 500C',
      nameZh: '高延展性抗震螺紋鋼筋 — Grade 500C',
      descEn: 'Enhanced ductility and cyclic elongation capacity for transfer plates, bridges, and marine works.',
      descZh: '具更高延展率及強屈比，適用於轉換層、橋樑及海事結構工程。',
      specs: [
        { kEn: 'Standard', kZh: '標準', v: 'CS2:2012 Grade 500C' },
        { kEn: 'Diameters', kZh: '直徑範圍', v: 'T12 – T50 (12–50 mm)' },
        { kEn: 'Ductility', kZh: '延展指標', v: 'Rm/Re 1.15–1.35 · Agt ≥ 7.5%' },
        { kEn: 'Traceability', kZh: '溯源認證', v: 'Mill 3.1 + Bar Pattern Code' },
      ],
      availEn: 'Ex-Stock & Indent · HKQA',
      availZh: '現貨及預訂 · 齊備檢驗證',
      defaultMt: 25,
    },
    {
      id: 'cs2-coil',
      category: 'rebar',
      code: 'RB-COIL · T6–T16',
      badge: 'QA COIL PROCESSOR',
      nameEn: 'Rebar in Coil & Decoiled Straight Bars',
      nameZh: '盤條鋼筋及調直定尺鋼筋',
      descEn: 'Grade 500B / 250 wire rod coils and machine-decoiled links for automated stirrup bending.',
      descZh: 'Grade 500B / 250 盤圓鋼筋及 QA 調直定尺材料，適合自動化箍筋加工。',
      specs: [
        { kEn: 'Standard', kZh: '標準', v: 'CS2:2012 (Coil / Decoiled)' },
        { kEn: 'Diameters', kZh: '直徑範圍', v: '6mm / 8mm / 10mm / 12mm / 16mm' },
        { kEn: 'Coil Weight', kZh: '單盤重量', v: '1.8 – 2.4 MT / coil' },
        { kEn: 'Testing', kZh: '檢測要求', v: 'Post-decoiling HOKLAS Verified' },
      ],
      availEn: 'Ex-Stock Yard · 48h',
      availZh: '現貨倉存 · 48 小時發貨',
      defaultMt: 10,
    },
    {
      id: 'fab-cut-bent',
      category: 'fabrication',
      code: 'BBS-PREFAB · CEDD',
      badge: 'APPROVED YARD',
      nameEn: 'Cut & Bent Rebar & Threaded Couplers',
      nameZh: '預製剪屈鋼筋及機械接駁器',
      descEn: 'BS 8666 compliant cut-and-bent schedules, parallel-thread couplers, and prefabricated pile cages.',
      descZh: '按 BS 8666 鋼筋表預製剪屈、平行絞牙接駁及樁基鋼筋籠配套。',
      specs: [
        { kEn: 'Standards', kZh: '標準', v: 'BS 8666 · PNAP APP-45' },
        { kEn: 'Couplers', kZh: '接駁器', v: 'Parallel Thread T16–T50' },
        { kEn: 'Tagging', kZh: '掛牌管理', v: 'Pour / Gridline Barcodes' },
        { kEn: 'Lead Time', kZh: '交期', v: '3–5 Working Days' },
      ],
      availEn: 'BBS Schedule Processing',
      availZh: '按圖加工 · 分批準時送貨',
      defaultMt: 15,
    },
    {
      id: 'sec-ub-uc',
      category: 'sections',
      code: 'ST-UB/UC · EN 10025',
      badge: 'MILL 3.1 + CHARPY',
      nameEn: 'Universal Beams, Columns & H-Piles',
      nameZh: '熱軋工字鋼 (UB)、柱鋼 (UC) 及鋼樁',
      descEn: 'Prime hot-rolled structural sections for permanent frames, transfer trusses, and foundation piles.',
      descZh: '優質熱軋承重型鋼，適用於鋼結構主體、轉換桁架及地基打入鋼樁。',
      specs: [
        { kEn: 'Standard', kZh: '標準', v: 'BS EN 10025-2 / BS 4-1' },
        { kEn: 'Grades', kZh: '牌號', v: 'S275JR · S355J0 · S355J2+N' },
        { kEn: 'Range', kZh: '截面範圍', v: 'UB up to 914mm · UC up to 356mm' },
        { kEn: 'Lengths', kZh: '長度', v: '6m / 12m / 14m / Custom' },
      ],
      availEn: 'Ex-Stock & Mill Indent',
      availZh: '香港現貨及鋼廠直訂',
      defaultMt: 30,
    },
    {
      id: 'plt-sheet-pile',
      category: 'plates',
      code: 'PL-SP · ELS / MARINE',
      badge: 'UT TESTED OPTION',
      nameEn: 'Heavy Structural Plates & Steel Sheet Piles',
      nameZh: '重型結構鋼板及熱軋鋼板樁',
      descEn: 'S355J0/J2+N structural plates (6–150mm) and U/Z-profile sheet piles for ELS cofferdams and seawalls.',
      descZh: 'S355J0/J2+N 厚鋼板 (6–150mm) 及 U/Z 型鋼板樁，適合深基坑及海事圍堰。',
      specs: [
        { kEn: 'Standard', kZh: '標準', v: 'EN 10025-2 · EN 10248-1' },
        { kEn: 'Grades', kZh: '牌號', v: 'S275JR · S355J0 · S355GP' },
        { kEn: 'Plate Thick', kZh: '板厚', v: '6mm – 150mm (max 3.2m W)' },
        { kEn: 'Inspection', kZh: '檢驗', v: 'EN 10204 3.1 + Impact -20°C' },
      ],
      availEn: 'ELS Stock & Project Allocation',
      availZh: 'ELS 常備庫存 · 支援大宗訂貨',
      defaultMt: 24,
    },
  ];

  const SAMPLE_CERTS = {
    'cs2-500c': {
      certNo: 'LW-MTC-2026-08412',
      heatNo: 'HT-26A90418',
      standard: 'CS2:2012 (2026 Amd) Grade 500C',
      size: 'T32 (32.0 mm) × 12,000 mm',
      certBody: 'CARES / HKQAA Product Conformity No. 12048',
      mass: '6.313 kg/m (Deviation -0.8%)',
      rows: [
        ['Yield Strength (Re)', '≥ 500 MPa', '548 MPa', 'PASS'],
        ['Tensile / Yield Ratio (Rm/Re)', '1.15 – 1.35', '1.22', 'PASS'],
        ['Total Elongation (Agt)', '≥ 7.5%', '10.8%', 'PASS'],
        ['Carbon Equivalent (Ceq)', '≤ 0.50%', '0.43%', 'PASS'],
        ['Bend & Rebend Test', 'No cracks', 'Conforms', 'PASS'],
      ],
      statementEn:
        'Certified that the steel reinforcing bars supplied hereon are covered by the manufacturer’s Product Conformity Certificate and Mill Test Certificate referenced above and subjected to traceable ISO 9001 QA Stockist handling.',
      statementZh:
        '茲證明本批鋼筋完全受上述鋼廠產品符合性證書及鋼廠質檢書覆蓋，並已於本公司 ISO 9001 品質保證存貨商體系下完成可追溯分批管理。',
    },
    'cs2-500b': {
      certNo: 'LW-MTC-2026-07955',
      heatNo: 'HT-26B44109',
      standard: 'CS2:2012 Grade 500B / BS 4449 B500B',
      size: 'T16 (16.0 mm) × 12,000 mm',
      certBody: 'HKQAA QS Stockist Scheme · HOKLAS Lab Ref #H-9921',
      mass: '1.578 kg/m (Deviation +0.4%)',
      rows: [
        ['Yield Strength (Re)', '≥ 500 MPa', '534 MPa', 'PASS'],
        ['Tensile / Yield Ratio (Rm/Re)', '≥ 1.08', '1.16', 'PASS'],
        ['Total Elongation (Agt)', '≥ 5.0%', '8.4%', 'PASS'],
        ['Carbon Equivalent (Ceq)', '≤ 0.50%', '0.41%', 'PASS'],
        ['Bond Property (fR)', '≥ 0.056', '0.071', 'PASS'],
      ],
      statementEn:
        'Verified by independent HOKLAS accredited laboratory sampling in accordance with CS2:2012 Table 10 purchaser testing requirements for Hong Kong building works.',
      statementZh:
        '本批材料已按《香港建築標準 CS2:2012》表 10 抽樣規定，經 HOKLAS 認可獨立實驗室完成物理及化學檢測，符合香港樓宇建築呈報要求。',
    },
    'en-s355': {
      certNo: 'LW-MTC-2026-09103',
      heatNo: 'MELT-884120C',
      standard: 'BS EN 10025-2:2019 Grade S355J0',
      size: 'UB 457 × 191 × 82 kg/m × 12,000 mm',
      certBody: 'EN 10204 Type 3.1 Mill Inspection Cert (Class 1 Steel)',
      mass: '82.0 kg/m (Tolerance per EN 10034)',
      rows: [
        ['Upper Yield (ReH)', '≥ 355 MPa', '392 MPa', 'PASS'],
        ['Tensile Strength (Rm)', '470 – 630 MPa', '538 MPa', 'PASS'],
        ['Elongation (A5)', '≥ 22%', '26.5%', 'PASS'],
        ['Charpy V-Notch (0°C)', '≥ 27 J', '68 J avg', 'PASS'],
        ['CEV (IIW)', '≤ 0.45%', '0.38%', 'PASS'],
      ],
      statementEn:
        'Complies with Hong Kong Code of Practice for the Structural Use of Steel 2011 (2023 Edition) Class 1 structural steel requirements with full heat traceability.',
      statementZh:
        '符合香港《鋼結構作業守則 2011 (2023 年版)》Class 1 結構鋼材要求，具備完整爐號追蹤及 0°C 夏比衝擊測試紀錄。',
    },
  };

  // State
  let currentLang = 'en';
  let activeCategory = 'all';
  let activeBatch = 'cs2-500c';
  let calcMode = 'rebar';
  const rfqItems = [
    {
      id: 'init-1',
      name: 'CS2:2012 Grade 500B Rebar — T25 × 12m',
      spec: '400 bars · 3.853 kg/m',
      mt: 18.494,
    },
  ];

  // DOM References
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const catalogueGrid = document.getElementById('catalogue-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const certPills = document.querySelectorAll('.cert-pill');
  const certSheet = document.getElementById('cert-sheet');
  const calcTabs = document.querySelectorAll('.calc-tab');
  const rebarPanel = document.getElementById('calc-rebar-panel');
  const sectionPanel = document.getElementById('calc-section-panel');
  const toastEl = document.getElementById('toast');

  // Calculator inputs
  const rebarGrade = document.getElementById('rebar-grade');
  const rebarDia = document.getElementById('rebar-dia');
  const rebarLength = document.getElementById('rebar-length');
  const rebarQty = document.getElementById('rebar-qty');
  const sectionProfile = document.getElementById('section-profile');
  const sectionGradeWrap = document.getElementById('section-grade-wrap');
  const sectionGrade = document.getElementById('section-grade');
  const sectionLength = document.getElementById('section-length');
  const sectionQty = document.getElementById('section-qty');
  const plateDimsRow = document.getElementById('plate-dims-row');
  const plateThick = document.getElementById('plate-thick');
  const plateWidth = document.getElementById('plate-width');

  // Calculator outputs
  const outUnitMass = document.getElementById('out-unit-mass');
  const outPieceWeight = document.getElementById('out-piece-weight');
  const outTotalMt = document.getElementById('out-total-mt');
  const outExtraLabel = document.getElementById('out-extra-label');
  const outExtraVal = document.getElementById('out-extra-val');
  const calcSummaryLine = document.getElementById('calc-summary-line');
  const addCalcBtn = document.getElementById('add-calc-to-rfq');

  // RFQ DOM
  const rfqBadge = document.getElementById('rfq-badge');
  const rfqItemCount = document.getElementById('rfq-item-count');
  const rfqItemsContainer = document.getElementById('rfq-items-container');
  const rfqTotalMt = document.getElementById('rfq-total-mt');
  const clearRfqBtn = document.getElementById('clear-rfq-btn');
  const rfqForm = document.getElementById('rfq-form');
  const rfqConfirmation = document.getElementById('rfq-confirmation');
  const rfqSummaryPreview = document.getElementById('rfq-summary-preview');
  const mailtoRfqLink = document.getElementById('mailto-rfq-link');
  const copyRfqBtn = document.getElementById('copy-rfq-btn');
  const downloadCsvBtn = document.getElementById('download-csv-btn');

  let latestCalcItem = null;
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function applyTranslations() {
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hant-HK' : 'en';
    langLabel.textContent = currentLang === 'zh' ? 'English' : '繁體中文';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    renderCatalogue();
    renderCertificate();
    updateCalculator();
    renderRfqList();
  }

  function renderCatalogue() {
    const items = activeCategory === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);
    const btnLabel = currentLang === 'zh' ? '加入報價單' : '+ Add to RFQ';

    catalogueGrid.innerHTML = items
      .map((item) => {
        const name = currentLang === 'zh' ? item.nameZh : item.nameEn;
        const desc = currentLang === 'zh' ? item.descZh : item.descEn;
        const avail = currentLang === 'zh' ? item.availZh : item.availEn;

        const specsHtml = item.specs
          .map(
            (s) => `
            <div class="product-spec-row">
              <span>${currentLang === 'zh' ? s.kZh : s.kEn}</span>
              <strong>${s.v}</strong>
            </div>
          `
          )
          .join('');

        return `
          <article class="product-card">
            <div>
              <div class="product-top">
                <span class="product-code">${item.code}</span>
                <span class="product-cert-badge">${item.badge}</span>
              </div>
              <h3>${name}</h3>
              <p class="product-desc">${desc}</p>
            </div>
            <div>
              <div class="product-specs">${specsHtml}</div>
              <div class="product-footer">
                <span class="product-availability">${avail}</span>
                <button type="button" class="btn-add-spec" data-product-id="${item.id}">${btnLabel}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    catalogueGrid.querySelectorAll('.btn-add-spec').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-product-id');
        const product = PRODUCTS.find((p) => p.id === pid);
        if (!product) return;
        const itemName = currentLang === 'zh' ? product.nameZh : product.nameEn;
        rfqItems.push({
          id: `${product.id}-${Date.now()}`,
          name: itemName,
          spec: product.specs[0].v + ' · ' + product.specs[1].v,
          mt: product.defaultMt,
        });
        renderRfqList();
        showToast(currentLang === 'zh' ? `已加入：${itemName}` : `Added to RFQ: ${itemName}`);
      });
    });
  }

  function renderCertificate() {
    const cert = SAMPLE_CERTS[activeBatch];
    if (!cert) return;

    const labels =
      currentLang === 'zh'
        ? {
            certNo: '質檢證明編號',
            heatNo: '爐號 / 批號 (Heat No.)',
            std: '適用標準 / 牌號',
            size: '規格尺寸',
            body: '認可機構 / 方案',
            mass: '實測米重 / 公差',
            param: '檢測項目',
            req: '標準要求',
            actual: '實測結果',
            status: '判定',
            stmt: cert.statementZh,
          }
        : {
            certNo: 'Certificate Ref.',
            heatNo: 'Heat / Cast Number',
            std: 'Standard & Grade',
            size: 'Nominal Dimension',
            body: 'Certification Scheme',
            mass: 'Linear Mass / Tolerance',
            param: 'Test Parameter',
            req: 'Specification',
            actual: 'Measured',
            status: 'Result',
            stmt: cert.statementEn,
          };

    const rowsHtml = cert.rows
      .map(
        (r) => `
        <tr>
          <td>${r[0]}</td>
          <td class="mono">${r[1]}</td>
          <td class="mono">${r[2]}</td>
          <td class="mono cert-pass">${r[3]}</td>
        </tr>
      `
      )
      .join('');

    certSheet.innerHTML = `
      <div class="cert-meta-grid">
        <div class="cert-field"><span>${labels.certNo}</span><strong>${cert.certNo}</strong></div>
        <div class="cert-field"><span>${labels.heatNo}</span><strong>${cert.heatNo}</strong></div>
        <div class="cert-field"><span>${labels.std}</span><strong>${cert.standard}</strong></div>
        <div class="cert-field"><span>${labels.size}</span><strong>${cert.size}</strong></div>
        <div class="cert-field"><span>${labels.body}</span><strong>${cert.certBody}</strong></div>
        <div class="cert-field"><span>${labels.mass}</span><strong>${cert.mass}</strong></div>
      </div>
      <div class="cert-table-wrap">
        <table class="cert-table">
          <thead>
            <tr>
              <th>${labels.param}</th>
              <th>${labels.req}</th>
              <th>${labels.actual}</th>
              <th>${labels.status}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <p class="cert-statement">${labels.stmt}</p>
    `;
  }

  function updateCalculator() {
    if (calcMode === 'rebar') {
      const [diaStr, massStr, areaStr] = rebarDia.value.split('|');
      const dia = Number(diaStr);
      const unitMass = Number(massStr);
      const area = Number(areaStr);
      const len = Math.max(0.1, Number(rebarLength.value) || 0);
      const qty = Math.max(1, Math.round(Number(rebarQty.value) || 0));

      const pieceKg = unitMass * len;
      const totalKg = pieceKg * qty;
      const totalMt = totalKg / 1000;
      const estBundles = Math.max(1, Math.ceil(totalMt / 2.0));

      outUnitMass.textContent = `${unitMass.toFixed(3)} kg/m`;
      outPieceWeight.textContent = `${pieceKg.toFixed(2)} kg`;
      outTotalMt.textContent = `${totalMt.toFixed(3)} MT`;
      outExtraLabel.textContent = currentLang === 'zh' ? '估算 2.0 噸紮數' : 'Est. 2.0 MT Bundles';
      outExtraVal.textContent = currentLang === 'zh' ? `${estBundles} 紮 (截面積 ${area} mm²)` : `${estBundles} bundles (${area} mm²)`;

      const barLabel = dia <= 8 ? `R/T${dia}` : `T${dia}`;
      calcSummaryLine.textContent = `${barLabel} · ${rebarGrade.value} · ${len}m × ${qty} = ${Math.round(totalKg).toLocaleString()} kg`;

      latestCalcItem = {
        name: `${rebarGrade.value} — ${barLabel} × ${len}m`,
        spec: `${qty} bars · ${unitMass.toFixed(3)} kg/m`,
        mt: Number(totalMt.toFixed(3)),
      };
    } else {
      const [profileName, massStr] = sectionProfile.value.split('|');
      const isPlate = profileName === 'plate';
      plateDimsRow.hidden = !isPlate;
      sectionGradeWrap.hidden = !isPlate;

      const len = Math.max(0.5, Number(sectionLength.value) || 0);
      const qty = Math.max(1, Math.round(Number(sectionQty.value) || 0));

      let unitMass = Number(massStr);
      let labelName = profileName;

      if (isPlate) {
        const thick = Math.max(1, Number(plateThick.value) || 0);
        const width = Math.max(50, Number(plateWidth.value) || 0);
        // Steel density = 7.85 g/cm^3 -> mass per metre = thick(mm) * width(mm) * 0.00785 kg/m
        unitMass = thick * width * 0.00785;
        labelName = `Steel Plate ${thick}mm × ${width}mm (${sectionGrade.value})`;
      }

      const pieceKg = unitMass * len;
      const totalKg = pieceKg * qty;
      const totalMt = totalKg / 1000;
      const totalLinearM = len * qty;

      outUnitMass.textContent = `${unitMass.toFixed(2)} kg/m`;
      outPieceWeight.textContent = `${pieceKg.toFixed(1)} kg`;
      outTotalMt.textContent = `${totalMt.toFixed(3)} MT`;
      outExtraLabel.textContent = currentLang === 'zh' ? '總延米長度' : 'Total Linear Length';
      outExtraVal.textContent = `${totalLinearM.toFixed(1)} m`;

      calcSummaryLine.textContent = `${labelName} · ${len}m × ${qty} pcs = ${Math.round(totalKg).toLocaleString()} kg`;

      latestCalcItem = {
        name: `${labelName} × ${len}m`,
        spec: `${qty} pcs · ${unitMass.toFixed(2)} kg/m`,
        mt: Number(totalMt.toFixed(3)),
      };
    }
  }

  function renderRfqList() {
    rfqBadge.textContent = String(rfqItems.length);
    rfqItemCount.textContent = String(rfqItems.length);

    if (rfqItems.length === 0) {
      rfqItemsContainer.innerHTML = `<div class="rfq-empty">${
        currentLang === 'zh'
          ? '尚未加入鋼材項目。您可從上方目錄或噸位計算器一鍵加入規格。'
          : 'No material items scheduled yet. Add items from the catalogue or tonnage calculator above.'
      }</div>`;
      rfqTotalMt.textContent = '0.000 MT';
      return;
    }

    rfqItemsContainer.innerHTML = rfqItems
      .map(
        (item, index) => `
        <div class="rfq-row">
          <div class="rfq-row-info">
            <strong>${item.name}</strong>
            <span>${item.spec}</span>
          </div>
          <div class="rfq-row-controls">
            <input type="number" class="rfq-row-mt" data-index="${index}" value="${item.mt}" min="0.1" step="0.1" aria-label="Tonnage in metric tonnes" />
            <span class="mono" style="font-size:0.78rem;">MT</span>
            <button type="button" class="rfq-remove" data-remove="${index}" aria-label="Remove item">&times;</button>
          </div>
        </div>
      `
      )
      .join('');

    const totalMt = rfqItems.reduce((sum, item) => sum + (Number(item.mt) || 0), 0);
    rfqTotalMt.textContent = `${totalMt.toFixed(3)} MT`;

    rfqItemsContainer.querySelectorAll('.rfq-row-mt').forEach((input) => {
      input.addEventListener('change', (e) => {
        const idx = Number(e.target.getAttribute('data-index'));
        rfqItems[idx].mt = Math.max(0.1, Number(e.target.value) || 0.1);
        renderRfqList();
      });
    });

    rfqItemsContainer.querySelectorAll('.rfq-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const idx = Number(e.target.getAttribute('data-remove'));
        rfqItems.splice(idx, 1);
        renderRfqList();
      });
    });
  }

  function buildRfqSummaryText() {
    const company = document.getElementById('rfq-company').value.trim() || 'N/A';
    const contact = document.getElementById('rfq-contact').value.trim() || 'N/A';
    const email = document.getElementById('rfq-email').value.trim() || 'N/A';
    const phone = document.getElementById('rfq-phone').value.trim() || 'N/A';
    const project = document.getElementById('rfq-project').value.trim() || 'N/A';
    const zone = document.getElementById('rfq-zone').value;
    const notes = document.getElementById('rfq-notes').value.trim() || 'None';
    const certDocs = Array.from(document.querySelectorAll('input[name="certDocs"]:checked')).map((el) => el.value);
    const totalMt = rfqItems.reduce((sum, item) => sum + (Number(item.mt) || 0), 0);

    const lines = [
      '=== LINKWAY SERVICE (linkwayservice.com.hk) — RFQ SUBMISSION ===',
      `Date: ${new Date().toISOString().slice(0, 10)}`,
      `Company: ${company}`,
      `Contact: ${contact} | Email: ${email} | Tel: ${phone}`,
      `Project / Contract: ${project}`,
      `Delivery District: ${zone}`,
      `Required Certifications: ${certDocs.join(', ') || 'Standard Mill Certs'}`,
      '',
      '--- MATERIAL SCHEDULE ---',
      ...(rfqItems.length
        ? rfqItems.map((it, i) => `${i + 1}. ${it.name} (${it.spec}) — ${Number(it.mt).toFixed(3)} MT`)
        : ['(No line items added — general enquiry)']),
      `TOTAL SCHEDULED TONNAGE: ${totalMt.toFixed(3)} MT`,
      '',
      `Notes: ${notes}`,
    ];
    return lines.join('\n');
  }

  // Event Listeners
  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    applyTranslations();
  });

  mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeCategory = tab.getAttribute('data-category');
      renderCatalogue();
    });
  });

  certPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      certPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeBatch = pill.getAttribute('data-batch');
      renderCertificate();
    });
  });

  calcTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      calcTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      calcMode = tab.getAttribute('data-mode');
      rebarPanel.hidden = calcMode !== 'rebar';
      sectionPanel.hidden = calcMode !== 'section';
      updateCalculator();
    });
  });

  [rebarGrade, rebarDia, rebarLength, rebarQty, sectionProfile, sectionGrade, sectionLength, sectionQty, plateThick, plateWidth].forEach(
    (el) => {
      el.addEventListener('input', updateCalculator);
      el.addEventListener('change', updateCalculator);
    }
  );

  addCalcBtn.addEventListener('click', () => {
    if (!latestCalcItem) return;
    rfqItems.push({
      id: `calc-${Date.now()}`,
      name: latestCalcItem.name,
      spec: latestCalcItem.spec,
      mt: latestCalcItem.mt,
    });
    renderRfqList();
    showToast(currentLang === 'zh' ? '已將計算項目加入報價清單' : 'Calculated item added to RFQ list');
  });

  clearRfqBtn.addEventListener('click', () => {
    rfqItems.length = 0;
    renderRfqList();
  });

  rfqForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const summary = buildRfqSummaryText();
    rfqSummaryPreview.textContent = summary;
    const project = document.getElementById('rfq-project').value.trim() || 'Steel & Rebar Supply';
    const subject = encodeURIComponent(`[RFQ] Linkway Service — ${project}`);
    const body = encodeURIComponent(summary);
    mailtoRfqLink.href = `mailto:sales@linkwayservice.com.hk?subject=${subject}&body=${body}`;
    rfqConfirmation.hidden = false;
    showToast(currentLang === 'zh' ? '報價摘要已生成' : 'RFQ package prepared below');
  });

  copyRfqBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(rfqSummaryPreview.textContent);
      showToast(currentLang === 'zh' ? '已複製報價摘要' : 'RFQ summary copied to clipboard');
    } catch {
      showToast('Copy failed — please select text manually');
    }
  });

  downloadCsvBtn.addEventListener('click', () => {
    const rows = [
      ['Item No.', 'Material Specification', 'Details', 'Quantity (MT)'],
      ...rfqItems.map((it, idx) => [idx + 1, `"${it.name.replace(/"/g, '""')}"`, `"${it.spec.replace(/"/g, '""')}"`, Number(it.mt).toFixed(3)]),
    ];
    const csvContent = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkway-service-rfq-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(currentLang === 'zh' ? '已下載 CSV 清單' : 'Schedule CSV downloaded');
  });

  // Init
  document.getElementById('year').textContent = String(new Date().getFullYear());
  applyTranslations();
})();
