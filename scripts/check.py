#!/usr/bin/env python3
"""Kiểm tra site tĩnh trước khi đưa lên web. Chỉ dùng thư viện chuẩn của Python.

Chạy từ thư mục gốc repo:  python3 scripts/check.py

Lỗi (thoát mã 1):
  - đường dẫn tới file trong repo (src, href, poster, srcset, url(...)) mà file không tồn tại
  - ảnh nhúng base64 lớn hơn 4 KB (ảnh phải là file trong assets/img/)
  - khối <style> hoặc <script> viết thẳng trong trang (CSS/JS phải nằm trong assets/)
  - <img> thiếu thuộc tính alt
Cảnh báo (không làm hỏng):
  - file trong assets/ không trang, CSS hay JS nào nhắc tới
"""
import pathlib
import re
import sys
from urllib.parse import unquote, urlsplit

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP_DIRS = {'.git', '.claude', 'node_modules', 'scripts'}
REF_ATTR = re.compile(r'\b(?:src|href|poster)\s*=\s*"([^"]*)"', re.I)
SRCSET = re.compile(r'\bsrcset\s*=\s*"([^"]*)"', re.I)
CSS_URL = re.compile(r'url\(\s*[\'"]?([^\'")]+)[\'"]?\s*\)')
BASE64 = re.compile(r'data:[\w/+.-]+;base64,([A-Za-z0-9+/=]+)')
INLINE_STYLE = re.compile(r'<style\b', re.I)
INLINE_SCRIPT = re.compile(r'<script\b(?![^>]*\bsrc=)(?![^>]*type="application/ld\+json")[^>]*>', re.I)
IMG_TAG = re.compile(r'<img\b[^>]*>', re.I)


def files(pattern):
    return [p for p in ROOT.rglob(pattern) if not SKIP_DIRS.intersection(p.relative_to(ROOT).parts)]


def is_local(url):
    if not url or url.startswith(('#', 'mailto:', 'tel:', 'data:', 'javascript:')):
        return False
    parts = urlsplit(url)
    return not parts.scheme and not parts.netloc


def resolve(base_file, url):
    path = unquote(urlsplit(url).path)
    target = (ROOT / path.lstrip('/')) if path.startswith('/') else (base_file.parent / path)
    if path.endswith('/') or target.is_dir():
        target = target / 'index.html'
    return target


def main():
    errors, warnings = [], []
    texts = {}

    for page in files('*.html'):
        rel = page.relative_to(ROOT)
        html = page.read_text(encoding='utf-8')
        texts[page] = html
        urls = REF_ATTR.findall(html)
        for srcset in SRCSET.findall(html):
            urls += [item.strip().split(' ')[0] for item in srcset.split(',') if item.strip()]
        for url in urls:
            if is_local(url) and not resolve(page, url).exists():
                errors.append(f'{rel}: không thấy file cho "{url}"')
        for b64 in BASE64.findall(html):
            if len(b64) * 3 // 4 > 4096:
                errors.append(f'{rel}: ảnh base64 {len(b64) * 3 // 4 // 1024} KB, hãy để thành file trong assets/img/')
        if INLINE_STYLE.search(html):
            errors.append(f'{rel}: có khối <style> trong trang, chuyển sang assets/css/')
        if INLINE_SCRIPT.search(html):
            errors.append(f'{rel}: có khối <script> viết thẳng trong trang, chuyển sang assets/js/')
        for tag in IMG_TAG.findall(html):
            if not re.search(r'\balt\s*=', tag):
                errors.append(f'{rel}: <img> thiếu alt: {tag[:80]}')

    for sheet in files('*.css'):
        rel = sheet.relative_to(ROOT)
        css = sheet.read_text(encoding='utf-8')
        texts[sheet] = css
        for url in CSS_URL.findall(css):
            if is_local(url) and not url.startswith('#') and not resolve(sheet, url).exists():
                errors.append(f'{rel}: không thấy file cho url({url})')

    for script in files('*.js'):
        texts[script] = script.read_text(encoding='utf-8')

    # JS ghép đường dẫn video từ tên (vd. 'v1-bao-gia'), nên coi một file là được dùng khi tên của nó (bỏ đuôi) xuất hiện ở đâu đó.
    corpus = '\n'.join(texts.values())
    assets = ROOT / 'assets'
    for asset in sorted(p for p in assets.rglob('*') if p.is_file() and p.suffix not in {'.css', '.js'}):
        if asset.name == '.DS_Store':
            continue
        if asset.name not in corpus and asset.stem not in corpus:
            warnings.append(f'{asset.relative_to(ROOT)}: không trang nào dùng')

    for w in warnings:
        print('CẢNH BÁO', w)
    for e in errors:
        print('LỖI', e)
    pages = len([p for p in texts if p.suffix == '.html'])
    print(f'{pages} trang, {len(errors)} lỗi, {len(warnings)} cảnh báo')
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
