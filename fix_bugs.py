import os

os.chdir(r"C:\Users\Windows 11\Downloads\Antigravity\curriculo_repo\curriculo-main")

# Fix style.css backgrounds
with open('css/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

css = css.replace('background: white;', 'background: var(--card-bg);')
css = css.replace('background-color: white;', 'background-color: var(--card-bg);')

with open('css/style.css', 'w', encoding='utf-8') as f:
    f.write(css)

# Fix index.html mojibake and backgrounds
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

try:
    if "Ã£" in html or "Ã§" in html or "Ã©" in html:
        html = html.encode('latin-1').decode('utf-8')
except Exception as e:
    pass

html = html.replace('style="background: white;"', 'style="background: var(--card-bg);"')
html = html.replace('style="background-color: white;"', 'style="background-color: var(--card-bg);"')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Fixed CSS and HTML")
