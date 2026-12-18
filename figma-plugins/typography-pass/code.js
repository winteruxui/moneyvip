// MoneyVIP typography pass (AI DD02): content text = 16px 55 Roman, labels = 12px 55 Roman.
// Runs on the current page. Undo with Ctrl+Z if needed.
(async () => {
  const FAMILY = 'Helvetica Neue World';
  const ROMAN = { family: FAMILY, style: '55 Roman' };
  const BOLD = { family: FAMILY, style: '75 Bold' };
  await figma.loadFontAsync(ROMAN);
  await figma.loadFontAsync(BOLD);

  const page = figma.currentPage;
  const plain = t => t.fontSize !== figma.mixed && t.fontName !== figma.mixed;
  const isRoman = t => /Roman|Regular/.test(t.fontName.style);
  const isBold = t => /Bold/.test(t.fontName.style);
  const set = async (t, font, size, lh) => {
    await figma.loadFontAsync(t.fontName);
    t.fontName = font;
    t.fontSize = size;
    t.lineHeight = { unit: 'PIXELS', value: lh };
  };
  const count = { pairs: 0, rows: 0, title: 0, skipped: 0 };
  const twoTexts = n => 'children' in n && n.visible && n.children.length === 2 &&
    n.children.every(c => c.type === 'TEXT' && plain(c));

  // Components first so instances inherit; then everything else.
  const frames = page.findAll(n => ['FRAME', 'COMPONENT', 'INSTANCE'].includes(n.type) && twoTexts(n))
    .sort((a, b) => (a.type === 'COMPONENT' ? -1 : 0) - (b.type === 'COMPONENT' ? -1 : 0));

  for (const f of frames) {
    const [a, b] = f.children;
    try {
      // 1) Stacked label/value (like the profile info block): label 12 Roman, value 16 Roman.
      if (f.layoutMode === 'VERTICAL' && a.fontSize === 12 && isRoman(a) && b.fontSize >= 14 && b.fontSize <= 16) {
        await set(a, ROMAN, 12, 16);
        await set(b, ROMAN, 16, 24);
        count.pairs++;
      // 2) Key-value rows (key left, bold value right): value becomes 16 Roman; key stays 14 Roman.
      } else if (f.layoutMode === 'HORIZONTAL' && isRoman(a) && isBold(b) && a.fontSize <= 16 && b.fontSize <= 16) {
        await set(b, ROMAN, 16, 24);
        count.rows++;
      }
    } catch (e) { count.skipped++; console.log('skip', f.name, e.message); }
  }

  // 3) My Asset summary title matches other page titles (24 Bold).
  const title = await figma.getNodeByIdAsync('1933:6735');
  if (title && title.type === 'TEXT') { await set(title, BOLD, 24, 32); count.title++; }

  figma.closePlugin(`Typography pass: ${count.pairs} label/value pairs, ${count.rows} key-value rows, ${count.title} title, ${count.skipped} skipped`);
})().catch(e => figma.closePlugin('Error: ' + e.message));
