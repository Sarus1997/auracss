(function (global) {
  'use strict';

  const allowedToastTypes = new Set(['info', 'success', 'warning', 'error']);
  const modalOpeners = new WeakMap();
  const offcanvasOpeners = new WeakMap();
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const supportedLanguages = new Set(['en', 'th']);
  const localizedMessages = [
    { th: 'เฟรมเวิร์ก CSS ที่ให้แสง กระจกฝ้า และการเคลื่อนไหวมาพร้อมกริดและยูทิลิตี้ครบแบบ Bootstrap', en: 'A CSS framework featuring ambient lighting, glass effects, motion, a responsive grid, and Bootstrap-style utilities.' },
    { th: 'ข้ามไปยังเนื้อหาหลัก', en: 'Skip to main content' },
    { th: 'เมนูหลัก', en: 'Main navigation' },
    { th: 'ฟีเจอร์', en: 'Features' },
    { th: 'ระบบ Grid', en: 'Grid system' },
    { th: 'คอมโพเนนต์', en: 'Components' },
    { th: 'สลับธีม', en: 'Toggle theme' },
    { th: 'เปิดหรือปิดเมนูนำทาง', en: 'Toggle navigation menu' },
    { th: 'เว็บที่มี', en: 'A website with' },
    { th: 'แสงและมิติ', en: 'light and depth' },
    { th: 'ในตัว', en: 'built in' },
    { th: 'กริด 12 คอลัมน์และยูทิลิตี้ครบแบบ Bootstrap พร้อมสปอตไลท์ ลำแสงหมุนวน กระจกฝ้า และแอนิเมชันที่ใส่ได้ด้วยคลาสเดียว', en: 'A 12-column grid and Bootstrap-style utilities, paired with spotlights, rotating beams, glass effects, and animations you can add with a single class.' },
    { th: 'เริ่มใช้งาน', en: 'Get started' },
    { th: 'พร้อมใช้งานแล้ว ลองสลับธีมดูได้เลย', en: 'Ready to go! Try switching the theme.' },
    { th: 'ลองแจ้งเตือน', en: 'Try a toast' },
    { th: 'ไม่มี dependency', en: 'No dependencies' },
    { th: 'สีตัวอย่าง', en: 'Color swatches' },
    { th: 'แสงตอบสนองทุกการขยับ', en: 'Light that responds to every move' },
    { th: 'เลื่อนเมาส์ผ่านการ์ดเพื่อดูแสงและมิติ', en: 'Move your cursor over the cards to explore light and depth.' },
    { th: 'แสงไล่ตามพิกัดเมาส์จริงบนการ์ด ใช้ได้ด้วยคลาสเดียวและไม่ต้องใช้ไลบรารีเสริม', en: 'Light follows your cursor across the card. One class does it all, with no extra libraries.' },
    { th: 'เอียงตามเมาส์ เหมือนถือการ์ดจริง', en: 'Tilts with your cursor, like holding a real card.' },
    { th: 'ลำแสงวิ่งรอบกรอบ 360° ต่อเนื่อง', en: 'A beam continuously sweeps around the border.' },
    { th: 'เปิด Offcanvas 🪟', en: 'Open offcanvas 🪟' },
    { th: 'ให้กระจกฝ้าหลายระดับ', en: 'for layered glass effects.' },
    { th: 'เรืองแสงรอบกล่อง ชี้เมาส์แล้วสว่างขึ้น', en: 'adds a glow around the container that brightens on hover.' },
    { th: 'และเคารพโหมดลดการเคลื่อนไหว', en: 'and respects reduced-motion preferences.' },
    { th: 'คลาสยูทิลิตี้', en: 'Utility classes' },
    { th: 'คอลัมน์ต่อแถว', en: 'Columns per row' },
    { th: 'กริดและยูทิลิตี้ ครบมือ', en: 'A complete grid and utility system' },
    { th: 'ย่อหน้าต่างให้เห็นการเรียงตัวใหม่ตาม breakpoint', en: 'Resize the window to see the layout adapt at each breakpoint.' },
    { th: 'ย่อหน้าต่างให้เห็นการเรียงตัวใหม่ตาม breakpoint พร้อม Row-Cols, Offset, Order และ Stack', en: 'Resize the window to see the layout adapt at each breakpoint, with row columns, offsets, ordering, and stack utilities.' },
    { th: 'กำลังแสดง: มือถือ (1 คอลัมน์)', en: 'Showing: Mobile (1 column)' },
    { th: 'กำลังแสดง: แท็บเล็ต (2 คอลัมน์)', en: 'Showing: Tablet (2 columns)' },
    { th: 'กำลังแสดง: เดสก์ท็อป (4 คอลัมน์)', en: 'Showing: Desktop (4 columns)' },
    { th: 'คอมโพเนนต์ใหม่ในชุด', en: 'New components in the kit' },
    { th: 'Stepper และ Pagination', en: 'Stepper and pagination' },
    { th: 'สมัคร', en: 'Sign up' },
    { th: 'ติดตั้ง', en: 'Install' },
    { th: 'ปรับแต่ง', en: 'Customize' },
    { th: 'เปิดตัว', en: 'Launch' },
    { th: 'ก่อนหน้า', en: 'Previous' },
    { th: 'ถัดไป', en: 'Next' },
    { th: 'ชื่อผู้ใช้', en: 'Username' },
    { th: 'ตรวจสอบ', en: 'Check' },
    { th: 'รับข่าวสาร', en: 'Subscribe to updates' },
    { th: 'รายเดือน', en: 'Monthly' },
    { th: 'รายปี', en: 'Yearly' },
    { th: 'คัดลอกคำสั่งติดตั้ง', en: 'Copy installation command' },
    { th: 'พร้อมใช้งาน', en: 'Ready to use' },
    { th: 'พร้อมแล้ว', en: 'Ready?' },
    { th: 'ลงมือเลย', en: 'Let’s get started' },
    { th: 'ติดตั้งในหนึ่งบรรทัด ใช้ได้กับทุกเฟรมเวิร์ก', en: 'Install in one line and use it with any framework.' },
    { th: 'คัดลอก', en: 'Copy' },
    { th: 'วิธีติดตั้ง', en: 'Installation guide' },
    { th: 'คำถามที่พบบ่อย', en: 'Frequently asked questions' },
    { th: 'AuraCSS แตกต่างจาก CSS Framework ทั่วไปอย่างไร?', en: 'How is AuraCSS different from other CSS frameworks?' },
    { th: 'AuraCSS โฟกัสไปที่เอฟเฟกต์แสงไฟ (Ambient Lighting) และ Micro-interactions ยุคใหม่ เช่น แสงไฟสปอร์ตไลท์ตามเมาส์, ขอบลำแสงหมุนวน 360 องศา โดยคุณไม่ต้องเสียเวลาเขียนโค้ด Shader หรือคำนวณคณิตศาสตร์ซับซ้อนเอง', en: 'AuraCSS focuses on ambient lighting and modern micro-interactions, such as cursor-following spotlights and 360-degree border beams, without requiring you to write shaders or handle complex math.' },
    { th: 'รองรับการใช้งานร่วมกับ React, Vue หรือ Next.js หรือไม่?', en: 'Does it work with React, Vue, or Next.js?' },
    { th: 'รองรับ 100% เพราะสร้างขึ้นด้วย Pure CSS และ Vanilla JS ที่เป็นมาตรฐานเว็บแท้ สามารถ Import ไปใช้ได้กับทุกเฟรมเวิร์กในโลก', en: 'Absolutely. Built with standard CSS and vanilla JavaScript, AuraCSS can be imported into any framework.' },
    { th: 'สร้างขึ้นเพื่อยกระดับสุนทรียภาพแห่งการทำเว็บไซต์ นำเสนอการโต้ตอบที่ลื่นไหลและดีไซน์ระดับโลก', en: 'Made to elevate the craft of web design with fluid interactions and a polished visual style.' },
    { th: 'ลิงก์ด่วน', en: 'Quick links' },
    { th: 'ชุมชน', en: 'Community' },
    { th: 'ติดตามข่าวสารล่าสุด', en: 'Stay up to date' },
    { th: 'รับเทคนิคการดีไซน์ UI และอัปเดตเวอร์ชันใหม่ก่อนใคร', en: 'Get UI design tips and the latest version updates.' },
    { th: 'อีเมลของคุณ', en: 'Your email' },
    { th: 'กรอกอีเมลของคุณ', en: 'Enter your email' },
    { th: 'ตัวอย่างฟอร์ม', en: 'Form demo' },
    { th: 'แบบฟอร์มนี้ยังไม่ได้เชื่อมต่อระบบรับข่าวสาร', en: 'This form is not connected to a mailing list yet.' },
    { th: 'ติดตาม', en: 'Subscribe' },
    { th: 'แบบฟอร์มตัวอย่าง ยังไม่ได้เชื่อมต่อระบบรับข่าวสาร', en: 'Demo form — not connected to a mailing list.' },
    { th: 'เริ่มต้นใช้งาน AuraCSS', en: 'Get started with AuraCSS' },
    { th: 'นำลิงก์ CSS ไปวางในแท็ก <head> ของเว็บคุณ', en: 'Add the CSS link to your website’s <head> tag.' },
    { th: '⚡ เริ่มต้นใช้งาน AuraCSS', en: '⚡ Get started with AuraCSS' },
    { th: 'นำลิงก์ CSS ไปวางในแท็ก', en: 'Add the CSS link to the' },
    { th: 'ของเว็บคุณ', en: 'of your website.' },
    { th: 'ปิด', en: 'Close' },
    { th: 'ตั้งค่าธีม', en: 'Theme settings' },
    { th: 'คัดลอกลงคลิปบอร์ดแล้ว!', en: 'Copied to clipboard!' },
    { th: 'เลือกโหมดแสงที่ต้องการ ระบบจะจำค่าไว้ให้', en: 'Choose your preferred appearance. Your choice will be saved.' },
    { th: 'ตามระบบ', en: 'System' },
    { th: '💻 ตามระบบ', en: '💻 System' },
    { th: 'คอมโพเนนต์ครบชุด พร้อมยกไปใช้งาน', en: 'A complete UI kit, ready to use' },
    { th: 'ปรับแต่งง่ายผ่าน CSS Variables และคลาสสำเร็จรูป', en: 'Easy to customize with CSS variables and utility classes.' },
    { th: 'ปุ่มและเฉดสี (Buttons & Ripple)', en: 'Buttons and colors (Buttons & Ripple)' },
    { th: 'คลิกเพื่อสัมผัสเอฟเฟกต์ Ripple Effect เสมือนหยดน้ำกระจายตัว', en: 'Click to experience a ripple effect, like a drop of water spreading.' },
    { th: 'ป้ายกำกับสถานะ (Badges)', en: 'Status badges' },
    { th: 'ฟอร์มและอินพุตเรืองแสง (Forms)', en: 'Glowing forms and inputs' },
    { th: 'โฟกัสแล้วมีแสง Glow นุ่มนวล สบายสายตา', en: 'A soft, comfortable glow appears on focus.' },
    { th: 'อีเมลผู้ใช้งาน', en: 'Email address' },
    { th: 'เลือกแผนที่ต้องการ', en: 'Choose a plan' },
    { th: 'ยอดนิยม', en: 'Popular' },
    { th: 'Pro Developer (ยอดนิยม)', en: 'Pro Developer (Popular)' },
    { th: 'เปิดรับการแจ้งเตือน', en: 'Enable notifications' },
    { th: 'ตัวเลือกเพิ่มเติม ▾', en: 'More options ▾' },
    { th: 'อ่านคำถามที่พบบ่อย', en: 'Read the FAQ' },
    { th: 'เมนูแบบโต้ตอบพร้อมใช้งาน', en: 'Interactive menu is ready to use.' },
    { th: 'ทดสอบแจ้งเตือน', en: 'Test notification' },
    { th: 'กำลังประมวลผลข้อมูล Real-time...', en: 'Processing data in real time...' },
    { th: 'ตารางข้อมูลสไตล์กระจกฝ้า (Glass Table)', en: 'Glass-style data table' },
    { th: 'จัดข้อมูลให้สวยงาม อ่านง่าย และเป็นระเบียบ', en: 'Present data beautifully, clearly, and neatly.' },
    { th: 'สมาชิก', en: 'Member' },
    { th: 'ตำแหน่ง', en: 'Role' },
    { th: 'สถานะ', en: 'Status' },
    { th: 'จัดการ', en: 'Actions' },
    { th: 'แก้ไข', en: 'Edit' },
    { th: 'กล่องแจ้งเตือน (Alerts)', en: 'Alerts' },
    { th: 'ประมวลผล CSS สำเร็จเรียบร้อย', en: 'CSS processed successfully.' },
    { th: 'ปิดการแจ้งเตือน', en: 'Dismiss alert' },
    { th: 'มีการอัปเดตเวอร์ชันใหม่ 3.2.0', en: 'A new version is available: 3.2.0' },
    { th: 'เกิดข้อผิดพลาดในการเชื่อมต่อ API', en: 'An error occurred while connecting to the API.' },
    { th: 'ฟีเจอร์เด่น', en: 'Featured capabilities' },
    { th: 'Grid 12 คอลัมน์', en: '12-column grid' },
    { th: 'Utility นับพัน', en: 'Thousands of utilities' },
    { th: 'เข้าถึงได้', en: 'Accessible' },
    { th: '⚡ Grid 12 คอลัมน์', en: '⚡ 12-column grid' },
    { th: '🎛 Utility นับพัน', en: '🎛 Thousands of utilities' },
    { th: '♿ เข้าถึงได้', en: '♿ Accessible' },
    { th: 'สี & เอฟเฟกต์', en: 'Color & effects' },
    { th: 'คอมมูนิตี้', en: 'Community' },
    { th: '📋 คัดลอก', en: '📋 Copy' },
    { th: '🎨 ปุ่ม เฉดสี ขนาด และ Group', en: '🎨 Buttons, colors, sizes, and groups' },
    { th: '📝 ฟอร์ม อินพุต และ Validation', en: '📝 Forms, inputs, and validation' },
    { th: '📑 ตารางข้อมูลสไตล์กระจกฝ้า (Glass & Striped Table)', en: '📑 Glass and striped data table' },
    { th: '🎨 ธีมและตัวแปรสี', en: '🎨 Themes and color variables' },
    { th: 'กริดและเลย์เอาต์ ครบมือ', en: 'A complete grid and layout system' },
    { th: 'พร้อม Row-Cols, Offset, Order และ Stack', en: 'with row columns, offsets, ordering, and stack utilities.' },
    { th: '1 (ย้ายไปท้ายบน md+)', en: '1 (moves to the end at md and above)' },
    { th: 'ตัวอักษร เฉดสี และแอนิเมชัน', en: 'Typography, colors, and animation' },
    { th: 'ครบทั้ง Typography, Palette, Subtle Background, Glow และ Motion', en: 'Explore typography, palettes, subtle backgrounds, glow, and motion.' },
    { th: 'ตัวอย่างการใช้', en: 'Usage example' },
    { th: 'สำหรับตัดข้อความยาวเกิน 2', en: 'to truncate text longer than two' },
    { th: 'บรรทัดให้จบด้วยจุดไขปลา (...) โดยอัตโนมัติ', en: 'lines with an ellipsis (...).' },
    { th: 'เหมาะกับการ์ดบทความหรือสินค้าที่ต้องการความสูงเท่ากันทุกใบ', en: 'Ideal for article or product cards that need a consistent height.' },
    { th: 'ครบทั้ง Typography, Palette, Subtle Background, Glow และ Motion Utilities', en: 'Explore typography, palettes, subtle backgrounds, glow, and motion utilities.' },
    { th: 'สำหรับตัดข้อความยาวเกิน 2 บรรทัดให้จบด้วยจุดไข่ปลา (...) โดยอัตโนมัติ เหมาะกับการ์ดบทความหรือสินค้าที่ต้องการความสูงเท่ากันทุกใบ', en: 'Automatically truncate text longer than two lines with an ellipsis (...), ideal for article or product cards that need a consistent height.' },
    { th: 'รองรับขนาด sm/lg, Input Group, Switch, Range Slider และสถานะ Valid/Invalid', en: 'Includes sm/lg sizes, input groups, switches, range sliders, and valid/invalid states.' },
    { th: 'กด', en: 'Press' },
    { th: 'ปุ่ม เฉดสี ขนาด และ Group', en: 'Buttons, colors, sizes, and groups' },
    { th: 'คลิกเพื่อสัมผัสเอฟเฟกต์ Ripple และทดลองสถานะปุ่มทุกรูปแบบ', en: 'Click to experience the ripple effect and explore button states.' },
    { th: 'ไอคอน', en: 'Icon' },
    { th: 'กำลังโหลด', en: 'Loading' },
    { th: 'กลุ่มปุ่ม', en: 'Button group' },
    { th: 'ซ้าย', en: 'Left' },
    { th: 'กลาง', en: 'Center' },
    { th: 'ขวา', en: 'Right' },
    { th: 'กลุ่มปุ่มแนวตั้ง', en: 'Vertical button group' },
    { th: 'บน', en: 'Top' },
    { th: 'ล่าง', en: 'Bottom' },
    { th: 'ฟอร์ม อินพุต และ Validation', en: 'Forms, inputs, and validation' },
    { th: 'รองรับขนาด sm/lg, Input Group, Switch, Range Slider และสถานะ', en: 'Includes sm/lg sizes, input groups, switches, range sliders, and validation states.' },
    { th: 'อีเมล (Valid)', en: 'Email (valid)' },
    { th: 'รูปแบบอีเมลถูกต้อง ✓', en: 'Email format is valid ✓' },
    { th: 'รหัสผ่าน (Invalid)', en: 'Password (invalid)' },
    { th: 'ต้องยาวอย่างน้อย 8 ตัวอักษร', en: 'Must be at least 8 characters long.' },
    { th: 'ข้อความช่วยเหลือ (aura-form-text)', en: 'Help text (aura-form-text)' },
    { th: 'Input เล็ก / ใหญ่', en: 'Small / large input' },
    { th: 'ข้อความ (aura-textarea)', en: 'Message (aura-textarea)' },
    { th: 'เล่าโปรเจกต์ของคุณ...', en: 'Tell us about your project...' },
    { th: 'ความสว่างของแสง (aura-range)', en: 'Light intensity (aura-range)' },
    { th: 'เปิดการแจ้งเตือน', en: 'Enable notifications' },
    { th: 'Card Anatomy ครบส่วน', en: 'Complete card anatomy' },
    { th: 'พร้อม', en: 'Ready' },
    { th: 'อัปเดตเมื่อสักครู่', en: 'Updated just now' },
    { th: 'ดูเพิ่ม', en: 'Learn more' },
    { th: 'เมนูรายการพร้อมสถานะ Active / Disabled', en: 'Menu items with active and disabled states' },
    { th: '⚡ ภาพรวมระบบ (Active)', en: '⚡ System overview (active)' },
    { th: '🎨 ธีมและตัวแปรสี', en: '🎨 Themes and color variables' },
    { th: '🔌 ปลั๊กอินเสริม', en: '🔌 Additional plugins' },
    { th: '🔒 ตั้งค่าขั้นสูง (Disabled)', en: '🔒 Advanced settings (disabled)' },
    { th: 'กล่องแจ้งเตือน Popover, Tooltip, Dropdown และ Collapse', en: 'Feedback with popovers, tooltips, dropdowns, and collapses' },
    { th: 'ℹ ข้อมูล: รองรับระบบธีมอัตโนมัติ', en: 'ℹ Info: automatic theme support' },
    { th: 'ทดสอบ Toast ทั้ง 4 ประเภท:', en: 'Try all four toast types:' },
    { th: 'ข้อมูลทั่วไป', en: 'General information' },
    { th: 'บันทึกข้อมูลแล้ว', en: 'Data saved' },
    { th: 'พื้นที่ใกล้เต็ม', en: 'Storage is almost full' },
    { th: 'ไม่สามารถเชื่อมต่อได้', en: 'Unable to connect' },
    { th: 'คลิกเมนูสำเร็จ', en: 'Menu item clicked successfully' },
    { th: 'ทดสอบคลิก', en: 'Test click' },
    { th: 'กล่องข้อมูลลอยขึ้นมาเมื่อวางเมาส์หรือโฟกัส', en: 'A tooltip appears on hover or focus.' },
    { th: 'เนื้อหาภายใน', en: 'Content inside' },
    { th: 'ที่ย่อ-ขยายได้ด้วย', en: 'that can be collapsed with' },
    { th: 'ใช้', en: 'Use' },
    { th: 'หน้าหลัก', en: 'Home' },
    { th: 'ตารางสมาชิก', en: 'Member table' },
    { th: 'คอมโพเนนต์นำทางและไทม์ไลน์', en: 'Navigation and timeline components' },
    { th: 'วิธีติดตั้ง (Modal ปกติ)', en: 'Installation guide (standard modal)' },
    { th: 'ดูตัวอย่าง Modal ใหญ่', en: 'Preview large modal' },
    { th: 'ตัวอย่าง Modal ขนาดใหญ่ (aura-modal-lg)', en: 'Large modal example (aura-modal-lg)' },
    { th: 'คุณสามารถสลับคลาสเป็น', en: 'You can switch the class to' },
    { th: 'หรือ', en: 'or' },
    { th: 'ได้ทันที', en: 'at any time.' },
    { th: 'ได้ทันที พร้อมรองรับการกด', en: 'at any time. Press' },
    { th: 'เพื่อปิดและล็อก Focus อยู่ภายในกล่องอัตโนมัติ', en: 'to close and keep focus inside the dialog.' },
    { th: 'ที่ย่อ-ขยายได้ด้วย CSS Grid Animation!', en: 'that can be collapsed with CSS Grid animation!' },
    { th: 'และ', en: 'and' },
    { th: '✓ ประมวลผล CSS สำเร็จเรียบร้อย', en: '✓ CSS processed successfully.' },
    { th: '⚠ มีการอัปเดตเวอร์ชันใหม่ 3.2.0', en: '⚠ A new version is available: 3.2.0' },
    { th: '✕ เกิดข้อผิดพลาดในการเชื่อมต่อ API', en: '✕ An error occurred while connecting to the API.' },
    { th: 'พร้อมรองรับการกด', en: 'Press' },
    { th: 'เพื่อปิดและล็อก Focus', en: 'to close and keep focus' },
    { th: 'อยู่ภายในกล่องอัตโนมัติ', en: 'inside the dialog.' },
    { th: 'ยกเลิก', en: 'Cancel' },
    { th: 'ตกลง', en: 'Confirm' },
    { th: 'CSS framework ที่มีแสงรอบทิศ กระจกฝ้า แอนิเมชัน กริด 12 คอลัมน์ และยูทิลิตี้แบบ Bootstrap', en: 'A CSS framework with ambient lighting, frosted glass, animations, a 12-column grid, and Bootstrap-style utilities.' },
    { th: 'เริ่มต้น', en: 'Get started' },
    { th: 'จานสีที่คลิกคัดลอกได้', en: 'A palette you can click to copy' },
    { th: 'เขียนน้อยลง ได้แสงมากขึ้น', en: 'Write less, get more glow' },
    { th: '😩 CSS แบบเดิม', en: '😩 Traditional CSS' },
    { th: '✨ ด้วย AuraCSS', en: '✨ With AuraCSS' },
    { th: '🎨 ปุ่มและเฉดสี (Buttons & Ripple)', en: '🎨 Buttons and colors (Buttons & Ripple)' },
    { th: 'คลิกเพื่อสัมผัสเอฟเฟกต์ Ripple เสมือนหยดน้ำกระจายตัว', en: 'Click to experience the ripple effect, like a drop of water spreading.' },
    { th: '🏷️ ป้ายกำกับสถานะ (Badges)', en: '🏷️ Status badges' },
    { th: '📝 ฟอร์มและอินพุตเรืองแสง (Forms)', en: '📝 Glowing forms and inputs (Forms)' },
    { th: '📑 ตารางข้อมูลสไตล์กระจกฝ้า (Glass Table)', en: '📑 Glass-style data table (Glass Table)' },
    { th: '🔔 กล่องแจ้งเตือน (Alerts)', en: '🔔 Alerts' },
    { th: 'สร้างโปรเจกต์ AuraCSS ในคำสั่งเดียว รองรับหลายเฟรมเวิร์ก', en: 'Create an AuraCSS project in one command, with support for multiple frameworks.' },
    { th: '✔ สร้างโปรเจกต์เรียบร้อย', en: '✔ Project created successfully' },
    { th: '📋 คัดลอกคำสั่ง', en: '📋 Copy command' },
    { th: 'วิธีติดตั้งผ่าน CDN', en: 'CDN installation guide' },
    { th: 'AuraCSS โฟกัสที่เอฟเฟกต์แสงไฟ (Ambient Lighting) และ Micro-interactions ยุคใหม่ เช่น สปอตไลท์ตามเมาส์ และขอบลำแสงหมุนวน 360 องศา โดยไม่ต้องเขียน Shader หรือคำนวณคณิตศาสตร์ซับซ้อนเอง', en: 'AuraCSS focuses on ambient lighting and modern micro-interactions, such as cursor-following spotlights and 360-degree border beams, without requiring you to write shaders or handle complex math.' },
    { th: 'รองรับ React, Vue หรือ Next.js หรือไม่?', en: 'Does it support React, Vue, or Next.js?' },
    { th: 'รองรับ เพราะสร้างด้วย Pure CSS และ Vanilla JS ตามมาตรฐานเว็บ นำไป import ใช้ได้กับทุกเฟรมเวิร์ก', en: 'Yes. It is built with standard CSS and vanilla JavaScript, so you can import it into any framework.' },
    { th: 'สร้างโปรเจกต์ใหม่อย่างไร?', en: 'How do I create a new project?' },
    { th: 'รัน', en: 'Run' },
    { th: 'แล้วเลือกเฟรมเวิร์กที่ต้องการ ตัวช่วยจะสร้างโปรเจกต์พร้อมใช้งานให้ทันที', en: 'and choose your preferred framework. The CLI will scaffold a ready-to-use project.' },
    { th: 'กลับขึ้นด้านบน', en: 'Back to top' },
    { th: 'คัดลอกแล้ว', en: 'Copied!' },
  ];
  const englishByThai = new Map(localizedMessages.map(({ th, en }) => [th, en]));
  const thaiByEnglish = new Map(localizedMessages.map(({ th, en }) => [en, th]));
  let currentLanguage = 'en';
  let generatedId = 0;
  let initialized = false;

  function t({ th, en }) {
    if (typeof th !== 'string' || typeof en !== 'string') {
      throw new TypeError('t expects an object with "th" and "en" strings.');
    }
    return currentLanguage === 'th' ? th : en;
  }

  function localizeText(text) {
    const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return text;
    const content = match[2].replace(/\s+/g, ' ');
    const thai = englishByThai.has(content) ? content : thaiByEnglish.get(content) || content;
    const english = englishByThai.get(thai) || content;
    return `${match[1]}${t({ th: thai, en: english })}${match[3]}`;
  }

  function translatePage() {
    document.documentElement.lang = currentLanguage;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('pre, code')) continue;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      node.nodeValue = localizeText(originalText.get(node));
    }

    const translatableAttributes = ['aria-label', 'placeholder', 'title', 'content', 'data-aura-tooltip'];
    document.querySelectorAll('*').forEach(element => {
      translatableAttributes.forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        let originals = originalAttributes.get(element);
        if (!originals) {
          originals = new Map();
          originalAttributes.set(element, originals);
        }
        if (!originals.has(attribute)) originals.set(attribute, element.getAttribute(attribute));
        element.setAttribute(attribute, localizeText(originals.get(attribute)));
      });
    });

    const languageButton = document.querySelector('[data-aura-language-toggle]');
    if (languageButton) {
      const targetLanguage = currentLanguage === 'en' ? 'th' : 'en';
      languageButton.textContent = targetLanguage === 'th' ? 'ไทย' : 'English';
      languageButton.setAttribute(
        'aria-label',
        targetLanguage === 'th' ? 'Switch language to Thai' : 'เปลี่ยนภาษาเป็นอังกฤษ'
      );
    }
  }

  function getSavedLanguage() {
    try {
      return global.localStorage.getItem('aura-language');
    } catch (error) {
      console.warn('AuraCSS could not read the saved language.', error);
      return null;
    }
  }

  function createId(prefix) {
    let id;
    do {
      id = `${prefix}-${++generatedId}`;
    } while (document.getElementById(id));
    return id;
  }

  function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(element => !element.hidden && element.getAttribute('aria-hidden') !== 'true');
  }

  function trapFocus(container, event) {
    const focusable = getFocusableElements(container);
    if (!focusable.length) {
      event.preventDefault();
      if (!container.hasAttribute('tabindex')) container.setAttribute('tabindex', '-1');
      container.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }

  function getToastContainer() {
    let container = document.querySelector('.aura-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'aura-toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'false');
      document.body.appendChild(container);
    }
    return container;
  }

  function closeModal(backdrop) {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.aura-modal-backdrop.active')) {
      document.body.classList.remove('aura-modal-open');
    }
    const opener = modalOpeners.get(backdrop);
    if (opener && opener.isConnected) opener.focus();
    modalOpeners.delete(backdrop);
  }

  // --- ฟังก์ชันจัดการ Offcanvas Backdrop และ Toggle จากโค้ดชุดที่ 2 ---
  function getOffcanvasBackdrop(panel) {
    const panelId = panel.id || (panel.id = createId('aura-offcanvas'));
    let backdrop = document.querySelector(`.aura-offcanvas-backdrop[data-for="${panelId}"]`);
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'aura-offcanvas-backdrop';
      backdrop.dataset.for = panelId;
      backdrop.addEventListener('click', () => toggleOffcanvas(panel, false));
      document.body.appendChild(backdrop);
    }
    return backdrop;
  }

  function toggleOffcanvas(panel, force) {
    const open = force !== undefined ? force : !panel.classList.contains('show');
    const backdrop = getOffcanvasBackdrop(panel);

    if (open && !panel.classList.contains('show')) {
      offcanvasOpeners.set(panel, document.activeElement);
    }

    panel.classList.toggle('show', open);
    backdrop.classList.toggle('show', open);
    panel.setAttribute('aria-hidden', String(!open));

    const anyOffcanvasOpen = document.querySelector('.aura-offcanvas.show');
    if (open) {
      document.body.classList.add('aura-offcanvas-open');
      if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');
      panel.focus({ preventScroll: true });
    } else if (!anyOffcanvasOpen) {
      document.body.classList.remove('aura-offcanvas-open');
      const opener = offcanvasOpeners.get(panel);
      if (opener && opener.isConnected) opener.focus();
      offcanvasOpeners.delete(panel);
    }
  }

  function getSavedTheme() {
    try {
      return global.localStorage.getItem('aura-theme');
    } catch (error) {
      console.warn('AuraCSS could not read the saved theme.', error);
      return null;
    }
  }

  const Aura = {
    t,

    setLanguage(language) {
      if (!supportedLanguages.has(language)) {
        throw new TypeError('Aura.setLanguage expects "en" or "th".');
      }
      currentLanguage = language;
      translatePage();
      try {
        global.localStorage.setItem('aura-language', language);
      } catch (error) {
        console.warn('AuraCSS could not save the selected language.', error);
      }
      return currentLanguage;
    },

    getLanguage() {
      return currentLanguage;
    },

    toggleLanguage() {
      return Aura.setLanguage(currentLanguage === 'en' ? 'th' : 'en');
    },

    toast({ title = 'Notification', message = '', type = 'info', duration = 3000 } = {}) {
      const toastType = allowedToastTypes.has(type) ? type : 'info';
      const toast = document.createElement('div');
      const content = document.createElement('div');
      const heading = document.createElement('div');
      const detail = document.createElement('div');
      const closeButton = document.createElement('button');

      toast.className = `aura-toast toast-${toastType}`;
      heading.className = 'aura-toast-title';
      heading.textContent = localizeText(String(title));
      detail.className = 'aura-toast-message';
      detail.textContent = localizeText(String(message));
      closeButton.type = 'button';
      closeButton.className = 'aura-toast-close';
      closeButton.setAttribute('aria-label', 'Close notification');
      closeButton.textContent = '×';
      content.append(heading, detail);
      toast.append(content, closeButton);
      getToastContainer().appendChild(toast);

      const close = () => {
        if (toast.dataset.closing === 'true') return;
        toast.dataset.closing = 'true';
        toast.classList.remove('show');
        global.setTimeout(() => toast.remove(), 300);
      };

      closeButton.addEventListener('click', close);
      global.requestAnimationFrame(() => toast.classList.add('show'));
      if (Number.isFinite(duration) && duration > 0) global.setTimeout(close, duration);
      return toast;
    },

    modal(targetSelector) {
      if (typeof targetSelector !== 'string' || !targetSelector.trim()) {
        throw new TypeError('Aura.modal requires a non-empty CSS selector.');
      }
      const modal = document.querySelector(targetSelector);
      if (!modal || !modal.classList.contains('aura-modal-backdrop')) {
        throw new Error(`Aura modal not found: ${targetSelector}`);
      }
      return {
        open() {
          if (!modal.classList.contains('active')) {
            modalOpeners.set(modal, document.activeElement);
          }
          modal.classList.add('active');
          modal.setAttribute('aria-hidden', 'false');
          document.body.classList.add('aura-modal-open');
          const dialog = modal.querySelector('[role="dialog"]') || modal;
          const focusTarget = dialog.querySelector('[autofocus]') || getFocusableElements(dialog)[0] || dialog;
          if (focusTarget === dialog && !dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
          const focusWhenVisible = () => {
            if (!modal.classList.contains('active') || !focusTarget.isConnected) return;
            if (dialog.contains(document.activeElement)) return;
            if (Number(global.getComputedStyle(modal).opacity) < 1) {
              global.requestAnimationFrame(focusWhenVisible);
              return;
            }
            focusTarget.focus();
          };
          global.requestAnimationFrame(focusWhenVisible);
        },
        close() {
          closeModal(modal);
        }
      };
    },

    // --- เพิ่ม API Offcanvas ให้เรียกใช้งานผ่าน JavaScript ได้ ---
    offcanvas(targetSelector) {
      if (typeof targetSelector !== 'string' || !targetSelector.trim()) {
        throw new TypeError('Aura.offcanvas requires a non-empty CSS selector.');
      }
      const panel = document.querySelector(targetSelector);
      if (!panel || !panel.classList.contains('aura-offcanvas')) {
        throw new Error(`Aura offcanvas not found: ${targetSelector}`);
      }
      return {
        open() { toggleOffcanvas(panel, true); },
        close() { toggleOffcanvas(panel, false); },
        toggle() { toggleOffcanvas(panel); }
      };
    },

    setTheme(theme) {
      if (!['dark', 'light', 'system'].includes(theme)) {
        throw new TypeError('Aura.setTheme expects "dark", "light", or "system".');
      }
      document.documentElement.setAttribute('data-aura-theme', theme);
      try {
        global.localStorage.setItem('aura-theme', theme);
      } catch (error) {
        console.warn('AuraCSS could not save the selected theme.', error);
      }
      return theme;
    },

    getTheme() {
      return document.documentElement.getAttribute('data-aura-theme') || 'dark';
    },

    toggleTheme() {
      return Aura.setTheme(Aura.getTheme() === 'light' ? 'dark' : 'light');
    },

    copy(text, successMsg = 'คัดลอกลงคลิปบอร์ดแล้ว!') {
      if (!global.navigator.clipboard || typeof global.navigator.clipboard.writeText !== 'function') {
        const error = new Error('Clipboard access is unavailable. Use HTTPS or a supported browser.');
        Aura.toast({ title: 'Copy failed', message: error.message, type: 'error' });
        return Promise.reject(error);
      }
      return Promise.resolve().then(() => global.navigator.clipboard.writeText(String(text))).then(() => {
        Aura.toast({ title: 'Copy Success', message: successMsg, type: 'success' });
      }).catch(error => {
        const message = error && typeof error.message === 'string'
          ? error.message
          : 'Unable to access the clipboard.';
        Aura.toast({ title: 'Copy failed', message, type: 'error' });
        throw error;
      });
    },

    init() {
      if (initialized) return;
      const savedLanguage = getSavedLanguage();
      currentLanguage = supportedLanguages.has(savedLanguage) ? savedLanguage : 'en';
      translatePage();
      document.querySelectorAll('[data-aura-language-toggle]').forEach(button => {
        button.addEventListener('click', Aura.toggleLanguage);
      });

      const savedTheme = getSavedTheme();
      if (savedTheme === 'dark' || savedTheme === 'light' || savedTheme === 'system') {
        document.documentElement.setAttribute('data-aura-theme', savedTheme);
      }
      document.documentElement.classList.add('aura-motion-ready');

      // Accordion
      document.querySelectorAll('[data-aura-toggle="accordion"]').forEach(header => {
        const content = header.nextElementSibling;
        if (!content || !content.classList.contains('aura-accordion-content')) return;
        if (!header.id) header.id = createId('aura-accordion-trigger');
        if (!content.id) content.id = createId('aura-accordion-panel');
        if (header.tagName === 'BUTTON' && !header.hasAttribute('type')) header.type = 'button';
        header.setAttribute('aria-controls', content.id);
        content.setAttribute('role', 'region');
        content.setAttribute('aria-labelledby', header.id);
        const initiallyOpen = header.getAttribute('aria-expanded') === 'true';
        header.setAttribute('aria-expanded', String(initiallyOpen));
        content.setAttribute('aria-hidden', String(!initiallyOpen));
        if (initiallyOpen) content.style.maxHeight = `${content.scrollHeight}px`;
        header.addEventListener('click', () => {
          const isOpen = header.getAttribute('aria-expanded') === 'true';
          const parent = header.closest('.aura-accordion');
          if (parent) {
            parent.querySelectorAll('[data-aura-toggle="accordion"]').forEach(item => {
              item.setAttribute('aria-expanded', 'false');
              const panel = item.nextElementSibling;
              if (panel) {
                panel.style.maxHeight = null;
                panel.setAttribute('aria-hidden', 'true');
              }
            });
          }
          if (!isOpen) {
            header.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = `${content.scrollHeight}px`;
            content.setAttribute('aria-hidden', 'false');
          }
        });
      });

      // Modals
      document.querySelectorAll('.aura-modal-backdrop').forEach(backdrop => {
        backdrop.setAttribute('aria-hidden', backdrop.classList.contains('active') ? 'false' : 'true');
      });
      document.querySelectorAll('[data-aura-toggle="modal"]').forEach(button => {
        button.addEventListener('click', () => {
          const selector = button.getAttribute('data-aura-target');
          if (selector) Aura.modal(selector).open();
        });
      });
      document.querySelectorAll('[data-aura-dismiss="modal"]').forEach(button => {
        button.addEventListener('click', () => {
          const backdrop = button.closest('.aura-modal-backdrop');
          if (backdrop) closeModal(backdrop);
        });
      });
      document.querySelectorAll('.aura-modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', event => {
          if (event.target === backdrop) closeModal(backdrop);
        });
      });

      // --- Offcanvas Init & Events (นำเข้ามาจากโค้ดชุดที่ 2) ---
      document.querySelectorAll('.aura-offcanvas').forEach(panel => {
        panel.setAttribute('aria-hidden', panel.classList.contains('show') ? 'false' : 'true');
      });
      document.querySelectorAll('[data-aura-toggle="offcanvas"]').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const selector = trigger.getAttribute('data-aura-target');
          if (selector) {
            const panel = document.querySelector(selector);
            if (panel) toggleOffcanvas(panel);
          }
        });
      });
      document.querySelectorAll('[data-aura-dismiss="offcanvas"]').forEach(button => {
        button.addEventListener('click', () => {
          const panel = button.closest('.aura-offcanvas');
          if (panel) toggleOffcanvas(panel, false);
        });
      });

      // Global Keydown Handler (รองรับทั้ง Modal และ Offcanvas ปิดด้วย Escape)
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          // ปิด Offcanvas ที่เปิดอยู่
          document.querySelectorAll('.aura-offcanvas.show').forEach(panel => {
            toggleOffcanvas(panel, false);
          });

          // ปิด Modal ที่เปิดอยู่
          const openModal = document.querySelector('.aura-modal-backdrop.active');
          if (openModal) {
            closeModal(openModal);
            return;
          }
        }

        // Keep keyboard focus within the active dialog or offcanvas.
        const openModal = document.querySelector('.aura-modal-backdrop.active');
        if (openModal && event.key === 'Tab') {
          const dialog = openModal.querySelector('[role="dialog"]') || openModal;
          trapFocus(dialog, event);
        } else if (event.key === 'Tab') {
          const openOffcanvas = document.querySelector('.aura-offcanvas.show');
          if (openOffcanvas) trapFocus(openOffcanvas, event);
        }
      });

      // Collapse
      document.querySelectorAll('[data-aura-toggle="collapse"]').forEach(trigger => {
        const selector = trigger.getAttribute('data-aura-target');
        const target = selector ? document.querySelector(selector) : null;
        if (!target) return;
        const isOpen = target.classList.contains('show');
        trigger.setAttribute('aria-expanded', String(isOpen));
        target.setAttribute('aria-hidden', String(!isOpen));
        trigger.addEventListener('click', () => {
          const isOpen = target.classList.toggle('show');
          trigger.setAttribute('aria-expanded', String(isOpen));
          target.setAttribute('aria-hidden', String(!isOpen));
        });
      });

      // Alert Dismiss
      document.querySelectorAll('[data-aura-dismiss="alert"]').forEach(button => {
        button.addEventListener('click', () => {
          const alert = button.closest('.aura-alert');
          if (alert) alert.remove();
        });
      });

      // Tabs
      document.querySelectorAll('[data-aura-tabs]').forEach(tabList => {
        const tabs = Array.from(tabList.querySelectorAll('[data-aura-tab]'));
        if (!tabs.length) return;
        const selectedIndex = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
        const activeIndex = selectedIndex < 0 ? 0 : selectedIndex;
        tabList.setAttribute('role', 'tablist');
        tabs.forEach((tab, index) => {
          const selector = tab.getAttribute('data-aura-target') || tab.getAttribute('aria-controls');
          const panel = selector
            ? (selector.startsWith('#') ? document.getElementById(selector.slice(1)) : document.querySelector(selector))
            : null;
          if (!panel) return;
          if (!tab.id) tab.id = createId('aura-tab');
          if (!panel.id) panel.id = createId('aura-panel');
          tab.setAttribute('aria-controls', panel.id);
          panel.setAttribute('aria-labelledby', tab.id);
          const selected = index === activeIndex;
          tab.setAttribute('role', 'tab');
          tab.setAttribute('aria-selected', String(selected));
          tab.setAttribute('tabindex', selected ? '0' : '-1');
          panel.setAttribute('role', 'tabpanel');
          panel.setAttribute('aria-hidden', String(!selected));
          panel.hidden = !selected;

          const activate = () => {
            tabs.forEach(item => {
              const itemSelector = item.getAttribute('data-aura-target') || item.getAttribute('aria-controls');
              const itemPanel = itemSelector
                ? (itemSelector.startsWith('#') ? document.getElementById(itemSelector.slice(1)) : document.querySelector(itemSelector))
                : null;
              const isSelected = item === tab;
              item.setAttribute('aria-selected', String(isSelected));
              item.setAttribute('tabindex', isSelected ? '0' : '-1');
              if (itemPanel) {
                itemPanel.hidden = !isSelected;
                itemPanel.setAttribute('aria-hidden', String(!isSelected));
              }
            });
          };

          tab.addEventListener('click', activate);
          tab.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const currentIndex = tabs.indexOf(tab);
            const nextIndex = event.key === 'Home'
              ? 0
              : event.key === 'End'
                ? tabs.length - 1
                : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
            tabs[nextIndex].focus();
            tabs[nextIndex].click();
          });
        });
      });

      // Dropdowns
      document.querySelectorAll('[data-aura-toggle="dropdown"]').forEach(trigger => {
        const dropdown = trigger.closest('.aura-dropdown');
        const menu = dropdown && dropdown.querySelector('.aura-dropdown-menu');
        if (!dropdown || !menu) return;
        trigger.setAttribute('aria-haspopup', 'true');
        trigger.setAttribute('aria-expanded', 'false');
        const close = () => {
          dropdown.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        };
        trigger.addEventListener('click', () => {
          const shouldOpen = !dropdown.classList.contains('open');
          document.querySelectorAll('.aura-dropdown.open').forEach(openDropdown => {
            openDropdown.classList.remove('open');
            const openTrigger = openDropdown.querySelector('[data-aura-toggle="dropdown"]');
            if (openTrigger) openTrigger.setAttribute('aria-expanded', 'false');
          });
          dropdown.classList.toggle('open', shouldOpen);
          trigger.setAttribute('aria-expanded', String(shouldOpen));
        });
        menu.querySelectorAll('a, button').forEach(item => item.addEventListener('click', close));
      });

      document.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('.aura-dropdown')) return;
        document.querySelectorAll('.aura-dropdown.open').forEach(dropdown => {
          dropdown.classList.remove('open');
          const trigger = dropdown.querySelector('[data-aura-toggle="dropdown"]');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const dropdown = document.querySelector('.aura-dropdown.open');
        if (!dropdown) return;
        dropdown.classList.remove('open');
        const trigger = dropdown.querySelector('[data-aura-toggle="dropdown"]');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      });

      // Navbar Burger
      document.querySelectorAll('.aura-burger').forEach(burger => {
        const nav = burger.closest('.aura-navbar')?.querySelector('.aura-nav-menu');
        if (!nav) return;
        burger.setAttribute('aria-expanded', 'false');
        const close = () => {
          nav.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
          burger.focus();
        };
        burger.addEventListener('click', () => {
          const isOpen = nav.classList.toggle('open');
          burger.setAttribute('aria-expanded', String(isOpen));
        });
        nav.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => {
            nav.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
          });
        });
        document.addEventListener('keydown', event => {
          if (event.key === 'Escape' && nav.classList.contains('open')) close();
        });
      });

      // Card Spotlight
      document.querySelectorAll('.aura-card-spotlight').forEach(card => {
        card.addEventListener('pointermove', event => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
          card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
        });
      });

      // Card Tilt
      document.querySelectorAll('[data-aura-tilt]').forEach(card => {
        card.addEventListener('pointermove', event => {
          if (event.pointerType === 'touch') return;
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          const rotateX = (0.5 - y) * 16;
          const rotateY = (x - 0.5) * 16;
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });

      // Hero pointer shift
      document.querySelectorAll('[data-aura-pointer-shift]').forEach(stage => {
        const reducedMotion = global.matchMedia('(prefers-reduced-motion: reduce)');
        const reset = () => {
          stage.style.setProperty('--hero-shift-x', '0px');
          stage.style.setProperty('--hero-shift-y', '0px');
        };
        const update = (clientX, clientY) => {
          if (reducedMotion.matches) {
            reset();
            return;
          }
          const rect = stage.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2));
          const y = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2));
          stage.style.setProperty('--hero-shift-x', `${x * 14}px`);
          stage.style.setProperty('--hero-shift-y', `${y * 10}px`);
        };

        stage.addEventListener('pointermove', event => {
          if (event.pointerType !== 'touch') update(event.clientX, event.clientY);
        });
        stage.addEventListener('pointerleave', event => {
          if (event.pointerType !== 'touch') reset();
        });
        stage.addEventListener('touchstart', event => {
          if (event.touches.length === 1) {
            update(event.touches[0].clientX, event.touches[0].clientY);
          }
        }, { passive: true });
        stage.addEventListener('touchmove', event => {
          if (event.touches.length === 1) {
            update(event.touches[0].clientX, event.touches[0].clientY);
          }
        }, { passive: true });
        stage.addEventListener('touchend', event => {
          if (event.touches.length === 1) {
            update(event.touches[0].clientX, event.touches[0].clientY);
          } else {
            reset();
          }
        }, { passive: true });
        stage.addEventListener('touchcancel', reset, { passive: true });
        reducedMotion.addEventListener('change', event => {
          if (event.matches) reset();
        });
      });

      // Ripple Effect
      document.querySelectorAll('.aura-btn').forEach(button => {
        button.addEventListener('click', event => {
          if (button.disabled || global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const circle = document.createElement('span');
          const diameter = Math.max(button.clientWidth, button.clientHeight);
          const radius = diameter / 2;
          const rect = button.getBoundingClientRect();
          const x = event.detail === 0 ? rect.width / 2 : event.clientX - rect.left;
          const y = event.detail === 0 ? rect.height / 2 : event.clientY - rect.top;
          circle.style.width = circle.style.height = `${diameter}px`;
          circle.style.left = `${x - radius}px`;
          circle.style.top = `${y - radius}px`;
          circle.className = 'aura-ripple';
          button.querySelector('.aura-ripple')?.remove();
          button.appendChild(circle);
          global.setTimeout(() => circle.remove(), 700);
        });
      });

      // Number Counter
      const animateCounter = counter => {
        const target = Number(counter.getAttribute('data-aura-counter'));
        if (!Number.isFinite(target)) {
          throw new TypeError('data-aura-counter must contain a finite number.');
        }
        const formatter = new Intl.NumberFormat();
        if (global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          counter.textContent = formatter.format(target);
          return;
        }
        const configuredDuration = Number(counter.getAttribute('data-aura-duration'));
        const duration = Number.isFinite(configuredDuration) && configuredDuration > 0
          ? configuredDuration
          : 1200;
        const startTime = global.performance.now();
        const update = now => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = formatter.format(Math.round(target * eased));
          if (progress < 1) global.requestAnimationFrame(update);
        };
        global.requestAnimationFrame(update);
      };
      document.querySelectorAll('[data-aura-counter]').forEach(counter => {
        if ('IntersectionObserver' in global) {
          const observer = new IntersectionObserver(entries => {
            if (!entries[0].isIntersecting) return;
            observer.disconnect();
            animateCounter(counter);
          });
          observer.observe(counter);
        } else {
          animateCounter(counter);
        }
      });

      // Tooltip
      let tooltipBox = document.querySelector('.aura-tooltip-box');
      if (!tooltipBox) {
        tooltipBox = document.createElement('div');
        tooltipBox.className = 'aura-tooltip-box';
        tooltipBox.setAttribute('role', 'tooltip');
        document.body.appendChild(tooltipBox);
      }
      document.querySelectorAll('[data-aura-tooltip]').forEach(element => {
        const show = () => {
          const rect = element.getBoundingClientRect();
          tooltipBox.textContent = element.getAttribute('data-aura-tooltip');
          const left = Math.min(Math.max(rect.left + rect.width / 2, 8), global.innerWidth - 8);
          tooltipBox.style.top = `${Math.max(rect.top, 8)}px`;
          tooltipBox.style.left = `${left}px`;
          element.setAttribute('aria-describedby', 'aura-tooltip');
          tooltipBox.id = 'aura-tooltip';
          tooltipBox.classList.add('visible');
        };
        element.addEventListener('mouseenter', show);
        element.addEventListener('focus', show);
        element.addEventListener('mouseleave', () => tooltipBox.classList.remove('visible'));
        element.addEventListener('blur', () => tooltipBox.classList.remove('visible'));
      });

      // Scroll Reveal
      const revealItems = document.querySelectorAll('.aura-reveal');
      if ('IntersectionObserver' in global) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          });
        }, { threshold: 0.12 });
        revealItems.forEach(item => observer.observe(item));
      } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
      }
      initialized = true;
    }
  };

  global.t = t;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', Aura.init, { once: true });
  } else {
    Aura.init();
  }

  global.Aura = Aura;
})(window);