from pathlib import Path
path = Path('indian-constitution-platform.jsx')
text = path.read_text(encoding='utf-8')
marker = '/* ── STAT CARDS ── */'
first = text.find(marker)
second = text.find(marker, first + 1)
if second == -1:
    print('no duplicate marker found')
    raise SystemExit(1)
closing = text.find('`;', second)
if closing == -1:
    print('no closing backtick found')
    raise SystemExit(1)
print('first', first, 'second', second, 'closing', closing)
text = text[:second] + text[closing:]
path.write_text(text, encoding='utf-8')
print('duplicate CSS block removed successfully')
