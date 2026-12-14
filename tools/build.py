"""Build index.html: inline the styles (tokens, components, page layout) and the app scripts into one file.

Run from the repository root:  python3 tools/build.py
"""
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
tokens = open(f'{SRC}/styles/tokens.css').read()
bundle = re.sub(r'^@import[^\n]*\n', '', open(f'{SRC}/styles/components.css').read(), flags=re.M)
layout = open(f'{SRC}/styles/layout.css').read()
head=f'''<!DOCTYPE html>
<html lang="uk" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orchard English</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@400;500;600;700&family=Ubuntu:wght@400;500;700&family=Charis+SIL:wght@400&display=swap" rel="stylesheet">
<style>
/* ===== src/styles/tokens.css (from the Orchard English design system) ===== */
{tokens}
/* ===== src/styles/components.css (from the Orchard English design system) ===== */
{bundle}
/* ===== src/styles/layout.css ===== */
{layout}
</style>
</head>
<body>
<div id="app"></div>
<div id="layer"></div>
<script>
"use strict";
/* =========================================================
   COURSE DATA
   Source: Course Charter, Curriculum Map A1, Methodology & Lesson Standard, Lesson A1 M1 L1.
   To add a lesson: give it `steps` (same block types as L1) in LESSON_CONTENT.
   ========================================================= */
'''
body = ''.join(open(f'{SRC}/{p}').read() for p in ['data-state.js', 'views.js', 'lesson.js', 'events.js', 'boot.js'])
open(os.path.join(ROOT, 'index.html'), 'w').write(head + body)
print('index.html built,', len(head + body), 'bytes')
