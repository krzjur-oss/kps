export function stripMarkdown(text: string): string {
  if (!text) return '';

  let result = text.replace(/\r\n/g, '\n');

  // Zamień linki Markdown [tekst](url) na sam tekst
  result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');

  // Usuń znaki ucieczki (backslashe)
  result = result.replace(/\\([\\`*_{}[\]()#+\-.!>])/g, '$1').replace(/\\/g, '');

  // Usuń nagłówki Markdown, znaczniki cytatów i list na początku linii
  const lines = result.split('\n').map((rawLine) => {
    let line = rawLine.trim();
    if (!line) return '';
    line = line.replace(/^#{1,6}\s+/, '');
    line = line.replace(/^>\s*/, '');
    line = line.replace(/^[-*+]\s+/, '');
    line = line.replace(/^\d+\.\s+/, '');
    // Usuń pogrubienia, kursywy, kod inline
    line = line.replace(/\*\*/g, '').replace(/__/g, '').replace(/[*_`]/g, '');
    return line.trim();
  });

  // Zamień podziały linii na naturalne pauzy (kropka jeśli brak interpunkcji końcowej)
  const joined: string[] = [];
  for (const line of lines) {
    if (!line) continue;
    if (/[.!?:;,…]$/.test(line)) {
      joined.push(line);
    } else {
      joined.push(`${line}.`);
    }
  }

  return joined
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/\.\s*\./g, '.')
    .trim();
}
