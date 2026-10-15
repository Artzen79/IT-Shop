-- Migration 002: Seed Data from JSON files

-- Seed Categories (15 items)
INSERT INTO categories (id, name, icon) VALUES
(1, 'CPU & Processors', '💻'),
(2, 'Graphics Cards', '🎮'),
(3, 'Motherboards', '⚙️'),
(4, 'Memory (RAM)', '🧠'),
(5, 'Storage', '💾'),
(6, 'Power Supplies', '⚡'),
(7, 'Cases', '📦'),
(8, 'Cooling Systems', '❄️'),
(9, 'Peripherals', '🖱️'),
(10, 'Monitors', '🖥️'),
(11, 'Notebooks & Laptops', '💻'),
(12, 'Pre-Built & Custom PC', '🏗️'),
(13, 'Networking', '🌐'),
(14, 'Printers & Scanners', '🖨️'),
(15, 'Accessories', '🔌')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, icon = EXCLUDED.icon;

-- Seed Brands (20 items)
INSERT INTO brands (id, name, logo) VALUES
(1, 'Intel', '🔵'),
(2, 'AMD', '🔴'),
(3, 'NVIDIA', '🟢'),
(4, 'Kingston', '💎'),
(5, 'Corsair', '🛡️'),
(6, 'Samsung', '📱'),
(7, 'Western Digital', '💿'),
(8, 'Seasonic', '⚡'),
(9, 'Fractal Design', '🏠'),
(10, 'Noctua', '🌀'),
(11, 'Logitech', '🎯'),
(12, 'ASUS', '🖥️'),
(13, 'Lenovo', '🔷'),
(14, 'Acer', '🟩'),
(15, 'HP', '🔹'),
(16, 'Dell', '🔲'),
(17, 'MSI', '🐉'),
(18, 'Apple', '🍎'),
(19, 'TP-Link', '🌐'),
(20, 'Epson', '🖨️')
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, logo = EXCLUDED.logo;

-- Seed Banners (4 items)
INSERT INTO banners (id, title, subtitle, image, link, active) VALUES
(1, 'โน้ตบุ๊คเกมมิ่ง 2024 ลดสูงสุด 15%', 'ROG Strix, MSI Raider, Acer Nitro สเปคจัดเต็ม RTX 40 Series', 'https://placehold.co/1200x400/0f172a/3b82f6', '/products?category=11', true),
(2, 'คอมประกอบ สเปคจัดเต็ม ประกอบฟรี!', 'เซ็ตเกมมิ่ง เริ่มต้น ฿12,990 - ฿89,990 ครบชุดพร้อมใช้', 'https://placehold.co/1200x400/0f172a/f59e0b', '/products?category=12', true),
(3, 'GPU ลดราคา! RTX 4060 Ti เริ่มต้น ฿16,990', 'NVIDIA RTX 40 Series & AMD Radeon RX 7000 Series พร้อมส่ง', 'https://placehold.co/1200x400/0f172a/10b981', '/products?category=2', true),
(4, 'อุปกรณ์เกมมิ่ง ครบทุกแบรนด์', 'Logitech G Pro, Corsair K70, หูฟัง เมาส์ คีย์บอร์ด ลดสูงสุด 20%', 'https://placehold.co/1200x400/0f172a/a855f7', '/products?category=9', true)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  image = EXCLUDED.image,
  link = EXCLUDED.link,
  active = EXCLUDED.active;

-- Seed Promotions (5 items)
INSERT INTO promotions (id, title, description, discount, start_date, end_date, active, product_ids) VALUES
(1, 'Flash Sale โน้ตบุ๊ค', 'ลดสูงสุด 18% โน้ตบุ๊คทุกรุ่น ทั้งเกมมิ่งและทำงาน', 18, '2024-06-28', '2024-07-15', true, ARRAY[31, 33, 35, 37, 38]),
(2, 'โปรคอมประกอบ ลดยกเซ็ต', 'ซื้อคอมประกอบครบเซ็ต ลดเพิ่มอีก 10%', 10, '2024-06-15', '2024-07-31', true, ARRAY[39, 40, 41, 42]),
(3, 'GPU Summer Sale', 'การ์ดจอ NVIDIA & AMD ลดราคาต้อนรับกลางปี สูงสุด 15%', 15, '2024-06-01', '2024-07-15', true, ARRAY[6, 7, 8, 9]),
(4, 'อุปกรณ์เสริม ลดกระหน่ำ', 'เมาส์ คีย์บอร์ด หูฟัง อุปกรณ์เสริม ลดสูงสุด 20%', 20, '2024-06-20', '2024-07-20', true, ARRAY[23, 25, 26, 50, 52]),
(5, 'Back to School 2024', 'โน้ตบุ๊คทำงาน + อุปกรณ์เสริม ลดพิเศษสำหรับนักเรียนนักศึกษา', 12, '2024-07-01', '2024-08-31', true, ARRAY[34, 35, 38, 46, 50, 51])
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  discount = EXCLUDED.discount,
  start_date = EXCLUDED.start_date,
  end_date = EXCLUDED.end_date,
  active = EXCLUDED.active,
  product_ids = EXCLUDED.product_ids;

-- Seed Products (53 items)
INSERT INTO products (id, name, category_id, brand_id, price, discount, stock, rating, description, specification, images, featured, "new", best_seller) VALUES
(1, 'Intel Core i9-14900K', 1, 1, 21990.00, 8, 15, 4.8, 'ซีพียูเรือธงรุ่นล่าสุดจาก Intel 24 คอร์ 32 เธรด สำหรับเกมมิ่งและงานหนักระดับมืออาชีพ เร็วแรงที่สุดในซีรีส์ 14th Gen',
 '{"cores": 24, "threads": 32, "baseClock": "3.2 GHz", "boostClock": "6.0 GHz", "tdp": "253W", "socket": "LGA 1700"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=i9-14900K', 'https://placehold.co/500x500/1a1a2e/60a5fa?text=i9-14900K+Box'],
 true, true, true),

(2, 'AMD Ryzen 9 7950X', 1, 2, 19990.00, 12, 10, 4.9, 'โปรเซสเซอร์ 16 คอร์ 32 เธรด สถาปัตยกรรม Zen 4 สำหรับงาน Content Creation และเกมมิ่งระดับสูง ประหยัดไฟด้วยขนาด 5nm',
 '{"cores": 16, "threads": 32, "baseClock": "4.5 GHz", "boostClock": "5.7 GHz", "tdp": "170W", "socket": "AM5"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ef4444?text=Ryzen+9+7950X', 'https://placehold.co/500x500/1a1a2e/f87171?text=Ryzen+9+Box'],
 true, false, true),

(3, 'Intel Core i7-14700K', 1, 1, 15490.00, 10, 22, 4.7, 'ซีพียูคุ้มค่าที่สุดสำหรับเกมเมอร์ 20 คอร์ 28 เธรด ประสิทธิภาพเทียบเท่า i9 รุ่นก่อนในราคาที่ย่อมเยาว์กว่า',
 '{"cores": 20, "threads": 28, "baseClock": "3.4 GHz", "boostClock": "5.6 GHz", "tdp": "253W", "socket": "LGA 1700"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=i7-14700K'],
 false, true, true),

(4, 'AMD Ryzen 7 7800X3D', 1, 2, 13990.00, 5, 18, 4.9, 'CPU เล่นเกมที่ดีที่สุดในโลกด้วยเทคโนโลยี 3D V-Cache 96MB แรงกว่าทุกรุ่นในราคาที่จับต้องได้ แนะนำอย่างยิ่งสำหรับเกมเมอร์',
 '{"cores": 8, "threads": 16, "baseClock": "4.2 GHz", "boostClock": "5.0 GHz", "tdp": "120W", "socket": "AM5"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ef4444?text=Ryzen+7+7800X3D'],
 true, false, true),

(5, 'Intel Core i5-14600K', 1, 1, 10990.00, 15, 30, 4.6, 'ซีพียูระดับกลาง 14 คอร์ 20 เธรด ตัวเลือกยอดนิยมสำหรับคอมประกอบงบ 30,000-40,000 บาท คุ้มค่าที่สุดในเซกเมนต์',
 '{"cores": 14, "threads": 20, "baseClock": "3.5 GHz", "boostClock": "5.3 GHz", "tdp": "181W", "socket": "LGA 1700"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=i5-14600K'],
 false, false, false),

(6, 'NVIDIA GeForce RTX 4090', 2, 3, 62990.00, 5, 5, 4.9, 'กราฟิกการ์ดเรือธง VRAM 24GB GDDR6X สำหรับเกม 4K 120fps และงาน AI/Deep Learning ทรงพลังที่สุดในตลาดผู้บริโภค',
 '{"memory": "24GB GDDR6X", "cudaCores": 16384, "boostClock": "2.52 GHz", "tdp": "450W", "interface": "PCIe 4.0 x16"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/10b981?text=RTX+4090', 'https://placehold.co/500x500/1a1a2e/34d399?text=RTX+4090+Side'],
 true, false, true),

(7, 'NVIDIA GeForce RTX 4070 Ti Super', 2, 3, 28990.00, 10, 12, 4.7, 'การ์ดจอเกมมิ่ง 1440p ประสิทธิภาพสูง 16GB VRAM พร้อม DLSS 3 Frame Generation เล่นทุกเกมได้ลื่นไหล',
 '{"memory": "16GB GDDR6X", "cudaCores": 8448, "boostClock": "2.61 GHz", "tdp": "285W", "interface": "PCIe 4.0 x16"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/10b981?text=RTX+4070Ti+Super'],
 true, true, true),

(8, 'AMD Radeon RX 7900 XTX', 2, 2, 34990.00, 15, 8, 4.6, 'การ์ดจอเรือธงจาก AMD 24GB VRAM ประสิทธิภาพเทียบเท่า RTX 4080 ในราคาที่คุ้มค่ากว่า เหมาะสำหรับเกม 4K',
 '{"memory": "24GB GDDR6", "streamProcessors": 6144, "boostClock": "2.5 GHz", "tdp": "355W", "interface": "PCIe 4.0 x16"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ef4444?text=RX+7900+XTX'],
 true, false, false),

(9, 'NVIDIA GeForce RTX 4060 Ti 8GB', 2, 3, 16990.00, 8, 25, 4.5, 'การ์ดจอระดับกลางยอดนิยม เล่นเกม 1080p สูงสุดได้ทุกเกม รองรับ Ray Tracing และ DLSS 3 ในราคาสุดคุ้ม',
 '{"memory": "8GB GDDR6", "cudaCores": 4352, "boostClock": "2.54 GHz", "tdp": "160W", "interface": "PCIe 4.0 x16"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/10b981?text=RTX+4060Ti'],
 false, false, true),

(10, 'ASUS ROG Strix Z790-E Gaming WiFi', 3, 12, 16990.00, 5, 10, 4.8, 'เมนบอร์ดเกมมิ่งระดับไฮเอนด์ รองรับ DDR5, PCIe 5.0 M.2, WiFi 6E พร้อม VRM 18+1 เฟส สำหรับ Intel Gen 12-14',
 '{"socket": "LGA 1700", "chipset": "Z790", "ramSlots": 4, "maxRAM": "128GB DDR5", "m2Slots": 5, "wifi": "WiFi 6E"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=ROG+Z790-E'],
 true, false, false),

(11, 'MSI MAG B760 Tomahawk WiFi', 3, 17, 7490.00, 10, 20, 4.6, 'เมนบอร์ดคุ้มค่าที่สุดสำหรับ Intel Gen 12-14 DDR5 พร้อม WiFi 6E และ 2.5G LAN ตัวเลือกยอดนิยมสำหรับคอมประกอบ',
 '{"socket": "LGA 1700", "chipset": "B760", "ramSlots": 4, "maxRAM": "128GB DDR5", "m2Slots": 2, "wifi": "WiFi 6E"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ef4444?text=MAG+B760'],
 false, false, true),

(12, 'Kingston Fury Beast DDR5 32GB (2x16GB) 6000MHz', 4, 4, 3290.00, 20, 50, 4.7, 'แรม DDR5 ความเร็วสูง 6000MHz CL30 ออกแบบมาสำหรับเกมมิ่งและมัลติทาสก์ รองรับ Intel XMP 3.0 และ AMD EXPO',
 '{"capacity": "32GB (2x16GB)", "type": "DDR5", "speed": "6000 MHz", "latency": "CL30", "voltage": "1.35V"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=Fury+Beast+DDR5'],
 false, true, true),

(13, 'Corsair Vengeance DDR5 32GB (2x16GB) 6400MHz', 4, 5, 3790.00, 15, 35, 4.8, 'แรมเกมมิ่งพรีเมียม DDR5 6400MHz พร้อม iCUE RGB ปรับไฟได้ ทำความเร็วสูงสุดด้วย Intel XMP 3.0 ดีไซน์สวยงาม',
 '{"capacity": "32GB (2x16GB)", "type": "DDR5", "speed": "6400 MHz", "latency": "CL32", "voltage": "1.40V"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=Vengeance+DDR5'],
 false, false, false),

(14, 'Samsung 990 Pro 2TB NVMe M.2 SSD', 5, 6, 6490.00, 12, 30, 4.8, 'SSD NVMe Gen 4 ความเร็ว 7,450 MB/s อ่าน / 6,900 MB/s เขียน เร็วที่สุดในคลาส สำหรับเกมเมอร์และมืออาชีพ',
 '{"capacity": "2TB", "interface": "PCIe 4.0 NVMe", "readSpeed": "7,450 MB/s", "writeSpeed": "6,900 MB/s", "formFactor": "M.2 2280"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=990+Pro+2TB'],
 true, false, true),

(15, 'Samsung 870 EVO 1TB SATA SSD', 5, 6, 2990.00, 10, 45, 4.7, 'SSD SATA ยอดนิยมอันดับ 1 ความเร็ว 560 MB/s ทนทานสูง เหมาะสำหรับอัพเกรดคอมเก่าหรือใช้เป็นไดรฟ์เก็บข้อมูล',
 '{"capacity": "1TB", "interface": "SATA III", "readSpeed": "560 MB/s", "writeSpeed": "530 MB/s", "formFactor": "2.5 inch"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=870+EVO+1TB'],
 false, false, true),

(16, 'WD Black SN850X 1TB NVMe SSD', 5, 7, 3490.00, 18, 25, 4.6, 'SSD สำหรับเกมมิ่งโดยเฉพาะ ความเร็ว 7,300 MB/s รองรับ PS5 และ DirectStorage บน PC โหลดเกมเร็วกว่าเดิม',
 '{"capacity": "1TB", "interface": "PCIe 4.0 NVMe", "readSpeed": "7,300 MB/s", "writeSpeed": "6,300 MB/s", "formFactor": "M.2 2280"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=SN850X+1TB'],
 false, false, false),

(17, 'Corsair RM1000x 1000W 80+ Gold', 6, 5, 6990.00, 8, 18, 4.9, 'พาวเวอร์ซัพพลาย 1000W Full Modular 80+ Gold เงียบสนิท รองรับ RTX 4090 พร้อมสาย 12VHPWR ในกล่อง',
 '{"wattage": "1000W", "efficiency": "80+ Gold", "modular": "Full Modular", "fan": "135mm", "warranty": "10 Years"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=RM1000x'],
 false, false, true),

(18, 'Seasonic Focus GX-850 850W 80+ Gold', 6, 8, 5490.00, 5, 22, 4.8, 'พาวเวอร์ซัพพลายคุณภาพสูง 850W Full Modular จาก Seasonic แบรนด์อันดับ 1 ด้านความเสถียร รับประกัน 10 ปี',
 '{"wattage": "850W", "efficiency": "80+ Gold", "modular": "Full Modular", "fan": "120mm", "warranty": "10 Years"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=Focus+GX-850'],
 false, false, false),

(19, 'Fractal Design Torrent ATX Case', 7, 9, 5990.00, 10, 12, 4.6, 'เคส ATX ดีไซน์สวย Airflow สุดยอด มาพร้อมพัดลม 180mm x2 + 140mm x3 รองรับ GPU ยาว 423mm และ Cooler สูง 188mm',
 '{"formFactor": "ATX", "maxGPU": "423mm", "maxCooler": "188mm", "fans": "5x Pre-installed", "drivesBays": "2x 3.5\\" + 4x 2.5\\""}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=Torrent+ATX'],
 true, false, false),

(20, 'Corsair 4000D Airflow ATX Case', 7, 5, 3990.00, 15, 28, 4.7, 'เคสเกมมิ่งยอดนิยมอันดับ 1 ฝาข้างกระจก Tempered Glass แผงหน้า Airflow ดีเยี่ยม จัดสายง่าย ราคาคุ้มค่าที่สุด',
 '{"formFactor": "ATX", "maxGPU": "360mm", "maxCooler": "170mm", "fans": "2x 120mm Pre-installed", "drivesBays": "2x 3.5\\" + 2x 2.5\\""}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=4000D+Airflow'],
 false, false, true),

(21, 'Noctua NH-D15 CPU Air Cooler', 8, 10, 3690.00, 0, 20, 4.8, 'พัดลม CPU Air Cooler ระดับตำนาน เงียบสนิท ประสิทธิภาพเทียบเท่าน้ำ 240mm รองรับ LGA 1700 และ AM5',
 '{"tdpRating": "250W", "socket": "LGA1700 / AM5", "fanSize": "2x 140mm NF-A15", "height": "165mm", "noise": "24.6 dBA"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/92400e?text=NH-D15'],
 false, false, true),

(22, 'Corsair iCUE H150i RGB Elite AIO 360mm', 8, 5, 5990.00, 12, 15, 4.7, 'ชุดน้ำปิด AIO 360mm พัดลม RGB สวยงาม ระบายความร้อนดีเยี่ยม เชื่อมต่อ iCUE ควบคุมไฟ RGB ผ่านซอฟต์แวร์',
 '{"radiator": "360mm", "fans": "3x 120mm AF120 RGB", "socket": "LGA1700 / AM5", "pumpSpeed": "2400 RPM", "noise": "36 dBA"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=H150i+RGB'],
 false, true, false),

(23, 'Logitech G Pro X Superlight 2', 9, 11, 4490.00, 10, 40, 4.8, 'เมาส์เกมมิ่งไร้สาย น้ำหนักเบาเพียง 60g เซ็นเซอร์ HERO 2 32,000 DPI ใช้งานได้ 95 ชั่วโมง ตัวเลือกอันดับ 1 ของโปรเกมเมอร์',
 '{"weight": "60g", "sensor": "HERO 2 32K DPI", "wireless": "LIGHTSPEED", "battery": "95 hours", "buttons": 5}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=G+Pro+X+2'],
 true, true, true),

(24, 'Logitech G915 TKL Wireless Keyboard', 9, 11, 6990.00, 15, 20, 4.6, 'คีย์บอร์ดเกมมิ่งไร้สาย Mechanical Low Profile RGB บางเพียง 22mm เชื่อมต่อ LIGHTSPEED + Bluetooth ใช้งานได้ 40 ชม.',
 '{"switch": "GL Tactile", "layout": "TKL", "backlight": "LIGHTSYNC RGB", "connectivity": "LIGHTSPEED + BT", "battery": "40 hours"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=G915+TKL'],
 false, false, false),

(25, 'Corsair K70 RGB Pro Mechanical Keyboard', 9, 5, 4990.00, 10, 30, 4.7, 'คีย์บอร์ดเกมมิ่ง Cherry MX Red พร้อม RGB Per-Key โครงอะลูมิเนียม มาพร้อม PBT Keycaps และ Polling Rate 8,000Hz',
 '{"switch": "Cherry MX Red", "layout": "Full Size", "backlight": "RGB Per-Key", "connectivity": "USB-C", "pollingRate": "8,000Hz"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=K70+RGB+Pro'],
 false, false, true),

(26, 'Logitech G Pro X Headset', 9, 11, 3990.00, 20, 35, 4.5, 'หูฟังเกมมิ่ง 7.1 Surround Sound ไดรเวอร์ PRO-G 50mm ไมค์ Blue VO!CE ตัดเสียงรบกวน เบาสบาย สวมใส่ทั้งวันได้',
 '{"driver": "PRO-G 50mm", "surround": "DTS X 2.0 7.1", "microphone": "Blue VO!CE", "connectivity": "USB / 3.5mm", "weight": "320g"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=G+Pro+X+Headset'],
 false, false, false),

(27, 'ASUS ROG Swift PG27AQN 27" 360Hz IPS', 10, 12, 32990.00, 8, 6, 4.9, 'จอมอนิเตอร์เกมมิ่ง Esports ระดับโปร 27" 1440p 360Hz IPS ตอบสนอง 1ms G-SYNC สำหรับนักแข่งเกมมืออาชีพ',
 '{"size": "27 inch", "resolution": "2560x1440 (QHD)", "refreshRate": "360Hz", "panel": "IPS", "responseTime": "1ms GTG"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=PG27AQN+360Hz'],
 true, true, false),

(28, 'Dell UltraSharp U2723QE 27" 4K USB-C Hub', 10, 16, 18990.00, 12, 14, 4.8, 'จอมอนิเตอร์ทำงานระดับมืออาชีพ 27" 4K IPS สี 98% DCI-P3 พร้อม USB-C 90W PD ต่อชาร์จโน้ตบุ๊คได้เลย',
 '{"size": "27 inch", "resolution": "3840x2160 (4K)", "refreshRate": "60Hz", "panel": "IPS Black", "ports": "USB-C 90W PD + HDMI + DP"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=U2723QE+4K'],
 false, false, true),

(29, 'Samsung Odyssey G5 27" 165Hz VA Curved', 10, 6, 8990.00, 20, 22, 4.5, 'จอเกมมิ่ง Curved 1000R 27" QHD 165Hz VA สีสันสดสว่าง HDR10 ราคาประหยัดที่สุดสำหรับจอเกมมิ่งจอโค้ง',
 '{"size": "27 inch", "resolution": "2560x1440 (QHD)", "refreshRate": "165Hz", "panel": "VA Curved 1000R", "responseTime": "1ms MPRT"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=Odyssey+G5+27'],
 false, false, true),

(30, 'MSI MAG 274QRF-QD 27" 170Hz IPS', 10, 17, 11990.00, 10, 18, 4.7, 'จอเกมมิ่ง 27" QHD 170Hz Rapid IPS สีสด 97% DCI-P3 ด้วย Quantum Dot คุ้มค่าที่สุดในคลาสจอ IPS เกมมิ่ง',
 '{"size": "27 inch", "resolution": "2560x1440 (QHD)", "refreshRate": "170Hz", "panel": "Rapid IPS QD", "responseTime": "1ms GTG"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ef4444?text=MAG+274QRF-QD'],
 false, true, false),

(31, 'ASUS ROG Strix G16 (2024) i9/RTX4070', 11, 12, 54990.00, 8, 8, 4.7, 'โน้ตบุ๊คเกมมิ่ง 16" QHD+ 240Hz Intel i9-14900HX / RTX 4070 8GB / 32GB DDR5 / 1TB SSD พร้อมคีย์บอร์ด RGB Per-Key',
 '{"cpu": "Intel i9-14900HX", "gpu": "RTX 4070 8GB", "ram": "32GB DDR5", "storage": "1TB NVMe SSD", "display": "16\\" QHD+ 240Hz"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=ROG+Strix+G16', 'https://placehold.co/500x500/1a1a2e/c084fc?text=ROG+Strix+Open'],
 true, true, true),

(32, 'MSI Raider GE78 HX 16" i9/RTX4080', 11, 17, 79990.00, 5, 4, 4.8, 'โน้ตบุ๊คเกมมิ่งเรือธง 16" UHD+ 120Hz Mini LED i9-14900HX / RTX 4080 12GB / 64GB DDR5 / 2TB SSD ดีไซน์พรีเมียม',
 '{"cpu": "Intel i9-14900HX", "gpu": "RTX 4080 12GB", "ram": "64GB DDR5", "storage": "2TB NVMe SSD", "display": "16\\" UHD+ 120Hz Mini LED"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ef4444?text=Raider+GE78+HX'],
 true, true, false),

(33, 'Acer Nitro V 15 Ryzen7/RTX4060', 11, 14, 32990.00, 15, 15, 4.5, 'โน้ตบุ๊คเกมมิ่งคุ้มค่าที่สุด 15.6" FHD 144Hz Ryzen 7 8845HS / RTX 4060 8GB / 16GB DDR5 / 512GB SSD งบ 3 หมื่นเล่นเกมได้สบาย',
 '{"cpu": "AMD Ryzen 7 8845HS", "gpu": "RTX 4060 8GB", "ram": "16GB DDR5", "storage": "512GB NVMe SSD", "display": "15.6\\" FHD 144Hz IPS"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/10b981?text=Nitro+V+15'],
 false, true, true),

(34, 'Lenovo ThinkPad X1 Carbon Gen 12', 11, 13, 49990.00, 10, 10, 4.8, 'โน้ตบุ๊คสำหรับนักธุรกิจ 14" 2.8K OLED Ultra i7-1365U / 32GB / 1TB SSD น้ำหนักเพียง 1.08 kg แบตอึดนาน 15 ชม.',
 '{"cpu": "Intel i7-1365U", "gpu": "Intel Iris Xe", "ram": "32GB LPDDR5x", "storage": "1TB NVMe SSD", "display": "14\\" 2.8K OLED"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=ThinkPad+X1'],
 true, false, false),

(35, 'HP Pavilion 15 Ryzen5/Radeon', 11, 15, 18990.00, 12, 25, 4.3, 'โน้ตบุ๊คทำงานทั่วไป 15.6" FHD IPS Ryzen 5 7530U / 16GB / 512GB SSD บาง เบา แบตนาน เหมาะสำหรับนักเรียนและพนักงานออฟฟิศ',
 '{"cpu": "AMD Ryzen 5 7530U", "gpu": "AMD Radeon Graphics", "ram": "16GB DDR4", "storage": "512GB NVMe SSD", "display": "15.6\\" FHD IPS"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=HP+Pavilion+15'],
 false, false, true),

(36, 'Dell Inspiron 16 Plus i7/RTX3050', 11, 16, 29990.00, 10, 12, 4.5, 'โน้ตบุ๊ค Creators 16" 2.5K 120Hz i7-13700H / RTX 3050 6GB / 16GB / 512GB SSD สำหรับตัดต่อวิดีโอและออกแบบกราฟิก',
 '{"cpu": "Intel i7-13700H", "gpu": "RTX 3050 6GB", "ram": "16GB DDR5", "storage": "512GB NVMe SSD", "display": "16\\" 2.5K 120Hz IPS"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=Inspiron+16+Plus'],
 false, false, false),

(37, 'Apple MacBook Air 15" M3', 11, 18, 46900.00, 3, 10, 4.9, 'MacBook Air จอ 15" Liquid Retina ชิป M3 8-Core CPU / 10-Core GPU / 16GB / 256GB SSD แบตนาน 18 ชม. บางเบาที่สุดในรุ่น 15 นิ้ว',
 '{"cpu": "Apple M3 8-Core", "gpu": "10-Core GPU", "ram": "16GB Unified", "storage": "256GB SSD", "display": "15.3\\" Liquid Retina"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/9ca3af?text=MacBook+Air+15'],
 true, true, true),

(38, 'ASUS Vivobook 15 i5/Iris Xe', 11, 12, 16990.00, 18, 30, 4.4, 'โน้ตบุ๊คทำงานราคาประหยัด 15.6" FHD IPS i5-1335U / 16GB / 512GB SSD ดีไซน์สีสันสดใส น้ำหนักเบา พร้อมลุยงานทุกวัน',
 '{"cpu": "Intel i5-1335U", "gpu": "Intel Iris Xe", "ram": "16GB DDR4", "storage": "512GB NVMe SSD", "display": "15.6\\" FHD IPS"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=Vivobook+15'],
 false, false, true),

(39, 'คอมประกอบ Gaming Set i5-14600K / RTX 4060 Ti', 12, 1, 32990.00, 10, 8, 4.6, 'เซ็ตคอมประกอบเกมมิ่งครบชุด i5-14600K / RTX 4060 Ti 8GB / 32GB DDR5 / 1TB NVMe / 650W 80+ Gold / เคส RGB ประกอบฟรี พร้อมใช้งาน',
 '{"cpu": "Intel i5-14600K", "gpu": "RTX 4060 Ti 8GB", "ram": "32GB DDR5 5600MHz", "storage": "1TB NVMe SSD", "psu": "650W 80+ Gold"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=Gaming+Set+i5', 'https://placehold.co/500x500/1a1a2e/fbbf24?text=Gaming+Set+RGB'],
 true, true, true),

(40, 'คอมประกอบ Pro Gaming i7-14700K / RTX 4070 Ti Super', 12, 1, 52990.00, 8, 5, 4.8, 'เซ็ตคอมประกอบเกมมิ่งไฮเอนด์ i7-14700K / RTX 4070 Ti Super 16GB / 32GB DDR5 / 2TB NVMe / 850W Gold / AIO 360mm สตรีมและเล่นเกม 1440p ลื่นทุกเกม',
 '{"cpu": "Intel i7-14700K", "gpu": "RTX 4070 Ti Super 16GB", "ram": "32GB DDR5 6000MHz", "storage": "2TB NVMe SSD", "psu": "850W 80+ Gold"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=Pro+Gaming+i7'],
 true, true, false),

(41, 'คอมประกอบ Office Set i3-14100 / Intel UHD', 12, 1, 12990.00, 5, 15, 4.3, 'เซ็ตคอมประกอบสำนักงาน i3-14100 / Intel UHD 730 / 16GB DDR4 / 512GB SSD / 450W / เคสเรียบ ใช้งาน Office, เปิดเว็บ, ดูหนัง ลื่นไหล',
 '{"cpu": "Intel i3-14100", "gpu": "Intel UHD 730", "ram": "16GB DDR4 3200MHz", "storage": "512GB NVMe SSD", "psu": "450W 80+"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/9ca3af?text=Office+Set+i3'],
 false, false, true),

(42, 'คอมประกอบ Workstation i9-14900K / RTX 4090', 12, 1, 89990.00, 3, 3, 4.9, 'เซ็ตคอมประกอบ Workstation สุดขีด i9-14900K / RTX 4090 24GB / 64GB DDR5 / 4TB NVMe / 1000W Gold / AIO 360mm สำหรับงาน 3D, AI, ตัดต่อ 8K',
 '{"cpu": "Intel i9-14900K", "gpu": "RTX 4090 24GB", "ram": "64GB DDR5 6000MHz", "storage": "4TB NVMe SSD", "psu": "1000W 80+ Gold"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/f59e0b?text=Workstation+i9'],
 true, false, false),

(43, 'TP-Link Archer AX73 WiFi 6 Router', 13, 19, 2990.00, 15, 30, 4.6, 'เราเตอร์ WiFi 6 AX5400 ดูอัลแบนด์ 6 เสาสัญญาณ รองรับ 200+ อุปกรณ์ USB 3.0 ครอบคลุมพื้นที่ 230 ตร.ม.',
 '{"speed": "AX5400 (5GHz: 4804Mbps + 2.4GHz: 574Mbps)", "ports": "1x WAN + 4x LAN Gigabit", "antennas": 6, "coverage": "230 sqm", "standard": "WiFi 6 (802.11ax)"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/10b981?text=Archer+AX73'],
 false, false, true),

(44, 'TP-Link Deco XE75 WiFi 6E Mesh (3-Pack)', 13, 19, 7990.00, 10, 15, 4.7, 'ชุด Mesh WiFi 6E AXE5400 ไตรแบนด์ 3 ตัว ครอบคลุมพื้นที่ 670 ตร.ม. รองรับ 200+ อุปกรณ์ ติดตั้งง่ายผ่านแอป',
 '{"units": "3-Pack", "ports": "3x Gigabit per unit", "speed": "AXE5400 Tri-Band", "coverage": "670 sqm", "standard": "WiFi 6E (802.11axe)"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/10b981?text=Deco+XE75+3Pack'],
 false, true, false),

(45, 'ASUS RT-AX86U Pro Gaming Router WiFi 6', 13, 12, 6990.00, 8, 12, 4.8, 'เราเตอร์เกมมิ่ง WiFi 6 AX5700 Mobile Game Mode ลดแล็ก Ping ต่ำ 2.5G WAN Port พร้อม AiMesh รองรับ VPN',
 '{"lan": "4x Gigabit", "wan": "1x 2.5G + 1x 1G", "speed": "AX5700 Dual-Band", "features": "Game Mode, AiMesh, VPN", "standard": "WiFi 6 (802.11ax)"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/a855f7?text=RT-AX86U+Pro'],
 false, false, false),

(46, 'Epson L3250 EcoTank WiFi All-in-One Printer', 14, 20, 4490.00, 10, 20, 4.5, 'เครื่องปริ้นอิงค์แท็งก์ 3-in-1 (Print/Scan/Copy) พิมพ์ WiFi ไร้สาย หมึกแท้ 1 ชุดพิมพ์ได้ 7,500 แผ่นขาวดำ ประหยัดสุดคุ้ม',
 '{"type": "Ink Tank 3-in-1", "inkYield": "7,500 pages B&W", "printSpeed": "33ppm B&W / 15ppm Color", "resolution": "5760 x 1440 dpi", "connectivity": "WiFi + USB"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=Epson+L3250'],
 false, false, true),

(47, 'HP LaserJet Pro MFP M234dw Laser Printer', 14, 15, 7990.00, 12, 12, 4.6, 'เครื่องปริ้นเลเซอร์ขาวดำ All-in-One พิมพ์ 2 หน้าอัตโนมัติ WiFi / Bluetooth เร็ว 30 แผ่น/นาที เหมาะสำหรับออฟฟิศขนาดเล็ก',
 '{"type": "Laser Mono All-in-One", "duplex": "Auto Duplex", "printSpeed": "30ppm", "tonerYield": "3,000 pages", "connectivity": "WiFi + USB + BT"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/06b6d4?text=LaserJet+M234dw'],
 false, false, false),

(48, 'Epson L6290 WiFi Duplex ADF All-in-One', 14, 20, 8990.00, 8, 10, 4.7, 'เครื่องปริ้นอิงค์แท็งก์ 4-in-1 (Print/Scan/Copy/Fax) พิมพ์ 2 หน้าอัตโนมัติ ADF 30 แผ่น WiFi + Ethernet ระดับสำนักงาน',
 '{"adf": "30 sheets ADF", "type": "Ink Tank 4-in-1", "duplex": "Auto Duplex", "printSpeed": "33ppm B&W / 20ppm Color", "connectivity": "WiFi + Ethernet + USB"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=Epson+L6290'],
 false, true, false),

(49, 'สาย HDMI 2.1 Ultra High Speed 8K 2 เมตร', 15, 5, 590.00, 0, 100, 4.4, 'สาย HDMI 2.1 รองรับ 8K@60Hz / 4K@120Hz / eARC / VRR / ALLM สำหรับจอเกมมิ่ง, PS5, Xbox และ GPU รุ่นใหม่',
 '{"length": "2 meters", "version": "HDMI 2.1", "features": "eARC, VRR, ALLM, HDR", "material": "Nylon Braided", "maxResolution": "8K@60Hz / 4K@120Hz"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/9ca3af?text=HDMI+2.1+Cable'],
 false, false, false),

(50, 'Hub USB-C 7-in-1 Docking Station', 15, 12, 1290.00, 10, 50, 4.5, 'ฮับ USB-C 7-in-1 สำหรับโน้ตบุ๊ค (HDMI 4K + USB 3.0 x3 + SD/TF Card Reader + PD 100W) อะลูมิเนียม กะทัดรัด พกง่าย',
 '{"ports": "HDMI 4K + 3x USB 3.0 + SD + TF + PD 100W", "material": "Aluminum", "hdmiOutput": "4K@30Hz", "pdCharging": "100W Pass-Through", "compatibility": "USB-C / Thunderbolt 3/4"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/9ca3af?text=USB-C+Hub+7in1'],
 false, false, true),

(51, 'กระเป๋าโน้ตบุ๊ค 15.6" กันน้ำ กันกระแทก', 15, 12, 890.00, 20, 60, 4.3, 'กระเป๋าเป้สะพายหลัง ใส่โน้ตบุ๊คได้ถึง 15.6" ผ้ากันน้ำ ซับในกันกระแทก ช่อง USB ชาร์จมือถือ มีช่องเก็บของเยอะ',
 '{"size": "รองรับโน้ตบุ๊ค 15.6\\"", "weight": "0.7 kg", "features": "USB Charging Port", "material": "Polyester กันน้ำ", "compartments": "3 ช่องหลัก + 5 ช่องย่อย"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/9ca3af?text=Laptop+Bag+15.6'],
 false, false, true),

(52, 'Logitech C920 HD Pro Webcam 1080p', 15, 11, 2990.00, 15, 35, 4.6, 'เว็บแคม Full HD 1080p 30fps ออโต้โฟกัส เลนส์แก้ว ไมค์สเตอริโอ สำหรับประชุมออนไลน์และสตรีม ยอดขายอันดับ 1 ทั่วโลก',
 '{"fov": "78° diagonal", "lens": "Full HD Glass Lens", "mount": "Universal Clip + Tripod", "microphone": "Dual Stereo Mic", "resolution": "1080p 30fps"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/3b82f6?text=C920+Webcam'],
 false, false, true),

(53, 'แผ่นรองเมาส์เกมมิ่ง XL 90x40cm RGB', 15, 5, 490.00, 0, 80, 4.4, 'แผ่นรองเมาส์ขนาดใหญ่ 90x40cm ผิวสัมผัส Speed & Control ขอบเย็บป้องกันหลุดลุ่ย ฐานยางกันลื่น พร้อมไฟ RGB รอบแผ่น',
 '{"base": "Anti-Slip Rubber", "size": "900 x 400 x 4mm", "surface": "Micro-Woven Cloth", "lighting": "RGB LED Edge", "connectivity": "USB"}'::jsonb,
 ARRAY['https://placehold.co/500x500/1a1a2e/ec4899?text=Gaming+Mousepad+XL'],
 false, false, false)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  brand_id = EXCLUDED.brand_id,
  price = EXCLUDED.price,
  discount = EXCLUDED.discount,
  stock = EXCLUDED.stock,
  rating = EXCLUDED.rating,
  description = EXCLUDED.description,
  specification = EXCLUDED.specification,
  images = EXCLUDED.images,
  featured = EXCLUDED.featured,
  "new" = EXCLUDED."new",
  best_seller = EXCLUDED.best_seller;

-- Reset sequence IDs to prevent future key collisions
SELECT setval(pg_get_serial_sequence('categories', 'id'), COALESCE((SELECT MAX(id) FROM categories), 1));
SELECT setval(pg_get_serial_sequence('brands', 'id'), COALESCE((SELECT MAX(id) FROM brands), 1));
SELECT setval(pg_get_serial_sequence('banners', 'id'), COALESCE((SELECT MAX(id) FROM banners), 1));
SELECT setval(pg_get_serial_sequence('promotions', 'id'), COALESCE((SELECT MAX(id) FROM promotions), 1));
SELECT setval(pg_get_serial_sequence('products', 'id'), COALESCE((SELECT MAX(id) FROM products), 1));
