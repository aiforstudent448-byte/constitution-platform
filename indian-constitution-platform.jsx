import { useState, useEffect, useRef } from "react";

// ── STYLES (injected into head) ───────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Source+Serif+4:wght@300;400;600&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --saffron: #FF9933;
    --navy:    #000080;
    --green:   #138808;
    --gold:    #C9A84C;
    --cream:   #FDF6E3;
    --ink:     #1A1209;
    --muted:   #6B5B3E;
    --paper:   #F5EDD6;
    --shadow:  rgba(26,18,9,0.18);
    --radius:  12px;
  }

  body { font-family: 'Source Serif 4', Georgia, serif; background: var(--cream); color: var(--ink); }

  .app-shell { display: flex; min-height: 100vh; }

  /* ── SIDEBAR ── */
  .sidebar {
    width: 240px; flex-shrink: 0;
    background: var(--navy);
    display: flex; flex-direction: column;
    position: fixed; top: 0; left: 0; height: 100vh;
    z-index: 100; transition: transform .3s ease;
    box-shadow: 4px 0 24px rgba(0,0,128,.4);
  }
  .sidebar-logo {
    padding: 24px 20px 16px;
    border-bottom: 1px solid rgba(201,168,76,.3);
  }
  .sidebar-logo .emblem { font-size: 36px; display: block; text-align: center; margin-bottom: 6px; }
  .sidebar-logo h1 {
    font-family: 'Playfair Display', serif;
    font-size: 14px; color: var(--gold); text-align: center;
    line-height: 1.4; letter-spacing: 0.5px;
  }
  .sidebar-role {
    margin: 12px 16px;
    background: rgba(201,168,76,.15);
    border: 1px solid rgba(201,168,76,.3);
    border-radius: 8px; padding: 8px 12px;
    display: flex; align-items: center; gap: 8px;
  }
  .sidebar-role span { font-size: 11px; color: var(--gold); font-family: 'JetBrains Mono'; }
  .sidebar-nav { flex: 1; overflow-y: auto; padding: 8px 0; }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 11px 20px; cursor: pointer;
    color: rgba(253,246,227,.65); font-size: 13.5px;
    transition: all .2s; border-left: 3px solid transparent;
  }
  .nav-item:hover { background: rgba(255,153,51,.1); color: var(--cream); }
  .nav-item.active { background: rgba(255,153,51,.15); color: var(--saffron); border-left-color: var(--saffron); }
  .nav-item .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .sidebar-footer {
    padding: 16px; border-top: 1px solid rgba(201,168,76,.2);
  }
  .logout-btn {
    width: 100%; padding: 9px; border-radius: 8px;
    background: rgba(255,80,50,.12); border: 1px solid rgba(255,80,50,.3);
    color: #ff7055; cursor: pointer; font-size: 13px; font-family: inherit;
    transition: all .2s;
  }
  .logout-btn:hover { background: rgba(255,80,50,.25); }

  /* ── MAIN ── */
  .main-content { margin-left: 240px; flex: 1; min-height: 100vh; }
  .topbar {
    background: white; border-bottom: 1px solid #e8dfc8;
    padding: 16px 32px; display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 50;
    box-shadow: 0 2px 12px rgba(0,0,0,.06);
  }
  .topbar h2 { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--navy); }
  .tricolor-bar { height: 4px; background: linear-gradient(90deg, var(--saffron) 33.3%, white 33.3% 66.6%, var(--green) 66.6%); }
  .page { padding: 32px; max-width: 1100px; }

  /* ── CARDS ── */
  .card {
    background: white; border-radius: var(--radius);
    border: 1px solid #e8dfc8; padding: 24px;
    box-shadow: 0 2px 12px var(--shadow);
    transition: transform .2s, box-shadow .2s;
  }
  .card:hover { transform: translateY(-2px); box-shadow: 0 6px 24px var(--shadow); }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

  /* ── STAT CARDS ── */
  .stat-card {
    background: white; border-radius: var(--radius); padding: 20px;
    border: 1px solid #e8dfc8; text-align: center;
    box-shadow: 0 2px 8px var(--shadow);
  }
  .stat-num { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; }
  .stat-label { font-size: 12px; color: var(--muted); margin-top: 4px; letter-spacing: .5px; text-transform: uppercase; }

  /* ── SECTION HEADINGS ── */
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px; color: var(--navy); margin-bottom: 6px;
  }
  .section-sub { color: var(--muted); font-size: 14px; margin-bottom: 24px; }
  .divider { height: 1px; background: linear-gradient(90deg, var(--saffron), var(--green)); margin: 28px 0; }

  /* ── PREAMBLE ── */
  .preamble-box {
    background: var(--paper);
    border: 2px solid var(--gold);
    border-radius: var(--radius); padding: 32px;
    font-family: 'Playfair Display', serif;
    font-size: 15px; line-height: 2;
    color: var(--ink); text-align: center;
    position: relative; overflow: hidden;
  }
  .preamble-box::before {
    content: '';
    position: absolute; inset: 0;
    background: repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(201,168,76,.04) 40px, rgba(201,168,76,.04) 41px);
  }
  .preamble-box em { color: var(--navy); font-style: normal; font-weight: 700; }
  
  /* ── PARTS TABLE ── */
  .parts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px,1fr)); gap: 14px; }
  .part-card {
    border-radius: 10px; padding: 16px 18px;
    border-left: 4px solid;
    background: white; box-shadow: 0 2px 8px var(--shadow);
    cursor: pointer; transition: all .2s;
  }
  .part-card:hover { transform: translateX(4px); }
  .part-num { font-family: 'JetBrains Mono'; font-size: 11px; color: var(--muted); }
  .part-title { font-family: 'Playfair Display', serif; font-size: 14px; color: var(--ink); margin: 4px 0; }
  .part-articles { font-size: 12px; color: var(--muted); }

  /* ── RIGHTS ── */
  .right-card {
    background: white; border-radius: var(--radius);
    border: 1px solid #e8dfc8; padding: 22px;
    box-shadow: 0 2px 8px var(--shadow);
  }
  .right-header { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .right-icon { font-size: 28px; }
  .right-article { font-family: 'JetBrains Mono'; font-size: 11px; color: var(--saffron); }
  .right-name { font-family: 'Playfair Display', serif; font-size: 16px; color: var(--navy); }
  .right-desc { font-size: 13.5px; color: #444; line-height: 1.7; margin-bottom: 12px; }
  .case-tag {
    display: inline-block; font-size: 11px;
    background: #f0f4ff; color: var(--navy);
    border: 1px solid #c8d4f0; border-radius: 4px;
    padding: 2px 8px; margin: 2px; font-family: 'JetBrains Mono';
  }

  /* ── DUTIES ── */
  .duty-item {
    display: flex; align-items: flex-start; gap: 14px;
    padding: 14px 18px; border-radius: 10px;
    background: white; border: 1px solid #e8dfc8;
    box-shadow: 0 1px 4px var(--shadow);
    margin-bottom: 10px;
  }
  .duty-icon { font-size: 22px; flex-shrink: 0; margin-top: 2px; }
  .duty-text { font-size: 14px; line-height: 1.6; color: var(--ink); }

  /* ── QUIZ ── */
  .quiz-box {
    background: var(--navy); border-radius: var(--radius);
    padding: 32px; color: var(--cream);
    box-shadow: 0 4px 24px rgba(0,0,128,.4);
  }
  .quiz-progress { font-family: 'JetBrains Mono'; font-size: 12px; color: var(--gold); margin-bottom: 16px; }
  .quiz-q { font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 24px; line-height: 1.5; }
  .quiz-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .quiz-opt {
    padding: 14px 18px; border-radius: 8px;
    border: 1.5px solid rgba(201,168,76,.3);
    background: rgba(255,255,255,.05); cursor: pointer;
    font-size: 14px; font-family: inherit; color: var(--cream);
    text-align: left; transition: all .2s;
  }
  .quiz-opt:hover { background: rgba(255,153,51,.15); border-color: var(--saffron); }
  .quiz-opt.correct { background: rgba(19,136,8,.25); border-color: var(--green); }
  .quiz-opt.wrong { background: rgba(192,57,43,.25); border-color: #e74c3c; }
  .score-display {
    text-align: center; padding: 32px;
    font-family: 'Playfair Display', serif;
  }
  .score-big { font-size: 64px; color: var(--gold); }

  /* ── DISCUSSION ── */
  .disc-item {
    background: white; border-radius: var(--radius);
    border: 1px solid #e8dfc8; padding: 18px 22px;
    box-shadow: 0 1px 6px var(--shadow);
    margin-bottom: 12px; cursor: pointer;
    transition: all .2s;
  }
  .disc-item:hover { border-color: var(--gold); transform: translateX(3px); }
  .disc-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; flex-wrap: wrap; }
  .disc-topic { font-family: 'Playfair Display', serif; font-size: 15px; color: var(--navy); margin-bottom: 8px; }
  .role-badge {
    font-size: 10px; font-family: 'JetBrains Mono';
    padding: 2px 7px; border-radius: 4px;
    text-transform: uppercase; letter-spacing: .5px;
  }
  .disc-stats { display: flex; gap: 16px; font-size: 12px; color: var(--muted); flex-wrap: wrap; }

  /* ── INSIGHTS ── */
  .insight-card {
    background: white; border-radius: var(--radius);
    border-left: 4px solid var(--navy); padding: 20px;
    box-shadow: 0 2px 8px var(--shadow); margin-bottom: 14px;
  }
  .insight-tag {
    font-size: 10px; font-family: 'JetBrains Mono';
    background: var(--navy); color: var(--gold);
    padding: 2px 8px; border-radius: 4px; margin-bottom: 8px; display: inline-block;
  }
  .insight-title { font-family: 'Playfair Display', serif; font-size: 16px; color: var(--navy); margin-bottom: 8px; }
  .insight-desc { font-size: 13.5px; color: #444; line-height: 1.7; }

  /* ── LOGIN ── */
  .login-screen {
    min-height: 100vh;
    background: var(--navy);
    display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden;
  }
  .login-screen::before {
    content: '';
    position: absolute; inset: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(201,168,76,.06) 80px, rgba(201,168,76,.06) 81px),
                repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(201,168,76,.06) 80px, rgba(201,168,76,.06) 81px);
  }
  .login-card {
    position: relative; z-index: 1;
    background: var(--cream); border-radius: 20px;
    padding: 48px 44px; width: 520px;
    box-shadow: 0 24px 80px rgba(0,0,0,.5);
    border: 1px solid var(--gold);
  }
  .login-emblem { text-align: center; font-size: 56px; margin-bottom: 12px; }
  .login-title {
    font-family: 'Playfair Display', serif; font-size: 26px;
    color: var(--navy); text-align: center; margin-bottom: 4px;
  }
  .login-sub { font-size: 13px; color: var(--muted); text-align: center; margin-bottom: 32px; }
  .role-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 28px; }
  .role-btn {
    padding: 16px 12px; border-radius: 10px;
    border: 2px solid #e8dfc8; background: white;
    cursor: pointer; text-align: center;
    transition: all .2s; font-family: inherit;
  }
  .role-btn:hover { border-color: var(--gold); transform: translateY(-2px); }
  .role-btn.selected { border-color: var(--navy); background: var(--navy); color: var(--cream); }
  .role-btn .r-icon { font-size: 28px; margin-bottom: 8px; }
  .role-btn .r-label { font-size: 13px; font-family: 'Playfair Display', serif; }
  .enter-btn {
    width: 100%; padding: 14px;
    background: var(--navy); color: var(--gold);
    border: none; border-radius: 10px;
    font-size: 15px; font-family: 'Playfair Display', serif;
    cursor: pointer; transition: all .2s;
    letter-spacing: .5px;
  }
  .enter-btn:hover { background: #000050; transform: translateY(-1px); }
  .enter-btn:disabled { opacity: .4; cursor: default; transform: none; }

  /* ── ADMIN ── */
  .admin-table { width: 100%; border-collapse: collapse; }
  .admin-table th {
    text-align: left; padding: 12px 16px;
    background: var(--navy); color: var(--gold);
    font-family: 'JetBrains Mono'; font-size: 11px;
    text-transform: uppercase; letter-spacing: .5px;
  }
  .admin-table td { padding: 12px 16px; border-bottom: 1px solid #e8dfc8; font-size: 13.5px; }
  .admin-table tr:hover td { background: #faf5e8; }
  .badge {
    display: inline-block; font-size: 10px;
    padding: 2px 8px; border-radius: 12px; font-family: 'JetBrains Mono';
  }

  /* ── MISC ── */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 18px; border-radius: 8px;
    border: none; cursor: pointer; font-size: 13px;
    font-family: inherit; transition: all .2s;
  }
  .btn-primary { background: var(--navy); color: var(--gold); }
  .btn-primary:hover { background: #000050; }
  .btn-outline { background: white; border: 1.5px solid var(--navy); color: var(--navy); }
  .btn-outline:hover { background: #f0f4ff; }
  .tag-saffron { background: rgba(255,153,51,.15); color: #b35a00; }
  .tag-green   { background: rgba(19,136,8,.12); color: #0a5c05; }
  .tag-navy    { background: rgba(0,0,128,.1); color: var(--navy); }
  .tag-purple  { background: rgba(142,68,173,.12); color: #5b2180; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
  .fade-in { animation: fadeIn .35s ease both; }
  .mb-4 { margin-bottom: 16px; }
  .mb-6 { margin-bottom: 24px; }
  .mt-4 { margin-top: 16px; }
  .flex { display: flex; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .text-muted { color: var(--muted); font-size: 13px; }
  input, textarea, select, button {
    font: inherit;
  }
  input, textarea, select {
    width: 100%; padding: 10px 14px; border-radius: 8px;
    border: 1.5px solid #e8dfc8; font-family: inherit; font-size: 14px;
    background: white; outline: none; transition: border .2s;
  }
  input:focus, textarea:focus, select:focus { border-color: var(--navy); }

  @media (max-width: 1024px) {
    .sidebar { width: 220px; }
    .main-content { margin-left: 220px; }
    .topbar { padding: 16px 24px; flex-wrap: wrap; gap: 10px; }
    .page { padding: 24px; }
    .grid-3, .grid-2, .parts-grid, .role-grid, .quiz-opts { grid-template-columns: 1fr; }
    .login-card { width: min(92vw, 520px); padding: 38px 30px; }
  }
  @media (max-width: 720px) {
    .sidebar { position: relative; width: 100%; height: auto; box-shadow: none; }
    .main-content { margin-left: 0; }
    .topbar { border-radius: 0 0 16px 16px; }
    .page { padding: 20px; }
    .sidebar-footer { padding-bottom: 24px; }
    .nav-item { padding: 14px 18px; }
  }

  /* ── STAT CARDS ── */
  .stat-card {
    background: white; border-radius: var(--radius); padding: 20px;
    border: 1px solid #e8dfc8; text-align: center;
    box-shadow: 0 2px 8px var(--shadow);
  }
  .stat-num { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700; }
  .stat-label { font-size: 12px; color: var(--muted); margin-top: 4px; letter-spacing: .5px; text-transform: uppercase; }

  /* ── SECTION HEADINGS ── */
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px; color: var(--navy); margin-bottom: 6px;
  }
  .section-sub { color: var(--muted); font-size: 14px; margin-bottom: 24px; }
  .divider { height: 1px; background: linear-gradient(90deg, var(--saffron), var(--green)); margin: 28px 0; }

  /* ── PREAMBLE ── */
  .preamble-box {
    background: var(--paper);
    border: 2px solid var(--gold);
    border-radius: var(--radius); padding: 32px;
    font-family: 'Playfair Display', serif;
    font-size: 15px; line-height: 2;
    color: var(--ink); text-align: center;
    position: relative; overflow: hidden;
  }
  .preamble-box::before {
    content: '';
    position: absolute; inset: 0;
    background: repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(201,168,76,.04) 40px, rgba(201,168,76,.04) 41px);
  }
  .preamble-box em { color: var(--navy); font-style: normal; font-weight: 700; }

  /* ── PARTS TABLE ── */
  .parts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px,1fr)); gap: 14px; }
  .part-card {
    border-radius: 10px; padding: 16px 18px;
    border-left: 4px solid;
    background: white; box-shadow: 0 2px 8px var(--shadow);
    cursor: pointer; transition: all .2s;
  }
  .part-card:hover { transform: translateX(4px); }
  .part-num { font-family: 'JetBrains Mono'; font-size: 11px; color: var(--muted); }
  .part-title { font-family: 'Playfair Display', serif; font-size: 14px; color: var(--ink); margin: 4px 0; }
  .part-articles { font-size: 12px; color: var(--muted); }

  /* ── RIGHTS ── */
  .right-card {
    background: white; border-radius: var(--radius);
    border: 1px solid #e8dfc8; padding: 22px;
    box-shadow: 0 2px 8px var(--shadow);
  }
  .right-header { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .right-icon { font-size: 28px; }
  .right-article { font-family: 'JetBrains Mono'; font-size: 11px; color: var(--saffron); }
  .right-name { font-family: 'Playfair Display', serif; font-size: 16px; color: var(--navy); }
  .right-desc { font-size: 13.5px; color: #444; line-height: 1.7; margin-bottom: 12px; }
  .case-tag {
    display: inline-block; font-size: 11px;
    background: #f0f4ff; color: var(--navy);
    border: 1px solid #c8d4f0; border-radius: 4px;
    padding: 2px 8px; margin: 2px; font-family: 'JetBrains Mono';
  }

  /* ── DUTIES ── */
  .duty-item {
    display: flex; align-items: flex-start; gap: 14px;
    padding: 14px 18px; border-radius: 10px;
    background: white; border: 1px solid #e8dfc8;
    box-shadow: 0 1px 4px var(--shadow);
    margin-bottom: 10px;
  }
  .duty-icon { font-size: 22px; flex-shrink: 0; margin-top: 2px; }
  .duty-text { font-size: 14px; line-height: 1.6; color: var(--ink); }

  /* ── QUIZ ── */
  .quiz-box {
    background: var(--navy); border-radius: var(--radius);
    padding: 32px; color: var(--cream);
    box-shadow: 0 4px 24px rgba(0,0,128,.4);
  }
  .quiz-progress { font-family: 'JetBrains Mono'; font-size: 12px; color: var(--gold); margin-bottom: 16px; }
  .quiz-q { font-family: 'Playfair Display', serif; font-size: 20px; margin-bottom: 24px; line-height: 1.5; }
  .quiz-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .quiz-opt {
    padding: 14px 18px; border-radius: 8px;
    border: 1.5px solid rgba(201,168,76,.3);
    background: rgba(255,255,255,.05); cursor: pointer;
    font-size: 14px; font-family: inherit; color: var(--cream);
    text-align: left; transition: all .2s;
  }
  .quiz-opt:hover { background: rgba(255,153,51,.15); border-color: var(--saffron); }
  .quiz-opt.correct { background: rgba(19,136,8,.25); border-color: var(--green); }
  .quiz-opt.wrong { background: rgba(192,57,43,.25); border-color: #e74c3c; }
  .score-display {
    text-align: center; padding: 32px;
    font-family: 'Playfair Display', serif;
  }
  .score-big { font-size: 64px; color: var(--gold); }

  /* ── DISCUSSION ── */
  .disc-item {
    background: white; border-radius: var(--radius);
    border: 1px solid #e8dfc8; padding: 18px 22px;
    box-shadow: 0 1px 6px var(--shadow);
    margin-bottom: 12px; cursor: pointer;
    transition: all .2s;
  }
  .disc-item:hover { border-color: var(--gold); transform: translateX(3px); }
  .disc-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .disc-topic { font-family: 'Playfair Display', serif; font-size: 15px; color: var(--navy); margin-bottom: 8px; }
  .role-badge {
    font-size: 10px; font-family: 'JetBrains Mono';
    padding: 2px 7px; border-radius: 4px;
    text-transform: uppercase; letter-spacing: .5px;
  }
  .disc-stats { display: flex; gap: 16px; font-size: 12px; color: var(--muted); }

  /* ── INSIGHTS ── */
  .insight-card {
    background: white; border-radius: var(--radius);
    border-left: 4px solid var(--navy); padding: 20px;
    box-shadow: 0 2px 8px var(--shadow); margin-bottom: 14px;
  }
  .insight-tag {
    font-size: 10px; font-family: 'JetBrains Mono';
    background: var(--navy); color: var(--gold);
    padding: 2px 8px; border-radius: 4px; margin-bottom: 8px; display: inline-block;
  }
  .insight-title { font-family: 'Playfair Display', serif; font-size: 16px; color: var(--navy); margin-bottom: 8px; }
  .insight-desc { font-size: 13.5px; color: #444; line-height: 1.7; }

  /* ── LOGIN ── */
  .login-screen {
    min-height: 100vh;
    background: var(--navy);
    display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden;
  }
  .login-screen::before {
    content: '';
    position: absolute; inset: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(201,168,76,.06) 80px, rgba(201,168,76,.06) 81px),
                repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(201,168,76,.06) 80px, rgba(201,168,76,.06) 81px);
  }
  .login-card {
    position: relative; z-index: 1;
    background: var(--cream); border-radius: 20px;
    padding: 48px 44px; width: 520px;
    box-shadow: 0 24px 80px rgba(0,0,0,.5);
    border: 1px solid var(--gold);
  }
  .login-emblem { text-align: center; font-size: 56px; margin-bottom: 12px; }
  .login-title {
    font-family: 'Playfair Display', serif; font-size: 26px;
    color: var(--navy); text-align: center; margin-bottom: 4px;
  }
  .login-sub { font-size: 13px; color: var(--muted); text-align: center; margin-bottom: 32px; }
  .role-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 28px; }
  .role-btn {
    padding: 16px 12px; border-radius: 10px;
    border: 2px solid #e8dfc8; background: white;
    cursor: pointer; text-align: center;
    transition: all .2s; font-family: inherit;
  }
  .role-btn:hover { border-color: var(--gold); transform: translateY(-2px); }
  .role-btn.selected { border-color: var(--navy); background: var(--navy); color: var(--cream); }
  .role-btn .r-icon { font-size: 28px; margin-bottom: 8px; }
  .role-btn .r-label { font-size: 13px; font-family: 'Playfair Display', serif; }
  .enter-btn {
    width: 100%; padding: 14px;
    background: var(--navy); color: var(--gold);
    border: none; border-radius: 10px;
    font-size: 15px; font-family: 'Playfair Display', serif;
    cursor: pointer; transition: all .2s;
    letter-spacing: .5px;
  }
  .enter-btn:hover { background: #000050; transform: translateY(-1px); }
  .enter-btn:disabled { opacity: .4; cursor: default; transform: none; }

  /* ── ADMIN ── */
  .admin-table { width: 100%; border-collapse: collapse; }
  .admin-table th {
    text-align: left; padding: 12px 16px;
    background: var(--navy); color: var(--gold);
    font-family: 'JetBrains Mono'; font-size: 11px;
    text-transform: uppercase; letter-spacing: .5px;
  }
  .admin-table td { padding: 12px 16px; border-bottom: 1px solid #e8dfc8; font-size: 13.5px; }
  .admin-table tr:hover td { background: #faf5e8; }
  .badge {
    display: inline-block; font-size: 10px;
    padding: 2px 8px; border-radius: 12px; font-family: 'JetBrains Mono';
  }

  /* ── MISC ── */
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 18px; border-radius: 8px;
    border: none; cursor: pointer; font-size: 13px;
    font-family: inherit; transition: all .2s;
  }
  .btn-primary { background: var(--navy); color: var(--gold); }
  .btn-primary:hover { background: #000050; }
  .btn-outline { background: white; border: 1.5px solid var(--navy); color: var(--navy); }
  .btn-outline:hover { background: #f0f4ff; }
  .tag-saffron { background: rgba(255,153,51,.15); color: #b35a00; }
  .tag-green   { background: rgba(19,136,8,.12); color: #0a5c05; }
  .tag-navy    { background: rgba(0,0,128,.1); color: var(--navy); }
  .tag-purple  { background: rgba(142,68,173,.12); color: #5b2180; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
  .fade-in { animation: fadeIn .35s ease both; }
  .mb-4 { margin-bottom: 16px; }
  .mb-6 { margin-bottom: 24px; }
  .mt-4 { margin-top: 16px; }
  .flex { display: flex; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .text-muted { color: var(--muted); font-size: 13px; }
  input, textarea {
    width: 100%; padding: 10px 14px; border-radius: 8px;
    border: 1.5px solid #e8dfc8; font-family: inherit; font-size: 14px;
    background: white; outline: none; transition: border .2s;
  }
  input:focus, textarea:focus { border-color: var(--navy); }
`;

// ── NAV CONFIG ─────────────────────────────────────────────────────────────────
const NAV = [
  { id:"dashboard",  label:"Dashboard",         icon:"🏠", roles:["all"] },
  { id:"preamble",   label:"Preamble",           icon:"📜", roles:["all"] },
  { id:"framework",  label:"Framework",          icon:"🏛️", roles:["all"] },
  { id:"rights",     label:"Fundamental Rights", icon:"⚖️", roles:["all"] },
  { id:"duties",     label:"Fundamental Duties", icon:"🤝", roles:["all"] },
  { id:"quiz",       label:"Quiz",               icon:"🧠", roles:["all"] },
  { id:"discussion", label:"Discussions",        icon:"💬", roles:["all"] },
  { id:"insights",   label:"Legal Insights",     icon:"🔍", roles:["legal_expert","admin","educator"] },
  { id:"content",    label:"Content Manager",    icon:"✏️", roles:["educator","admin"] },
  { id:"admin",      label:"Admin Panel",        icon:"🛡️", roles:["admin"] },
];

// ── ROLE BADGE HELPER ─────────────────────────────────────────────────────────
function RoleBadge({ role, roles }) {
  const tagClass = { citizen:"tag-saffron", educator:"tag-green", legal_expert:"tag-navy", admin:"tag-purple" };
  return (
    <span className={`role-badge ${tagClass[role]||""}`}>
      {roles[role]?.icon} {roles[role]?.label || role}
    </span>
  );
}

// ── PAGES ─────────────────────────────────────────────────────────────────────
function Dashboard({ role, roles }) {
  return (
    <div className="page fade-in">
      <div className="mb-6">
        <div className="section-title">Welcome, {roles[role]?.label} {roles[role]?.icon}</div>
        <div className="section-sub">Explore the Constitution of India — the supreme law of the land</div>
      </div>

      <div className="grid-3 mb-6">
        {[
          { num:"448", label:"Articles",      color:"var(--saffron)" },
          { num:"25",  label:"Parts",         color:"var(--navy)"    },
          { num:"12",  label:"Schedules",     color:"var(--green)"   },
          { num:"6",   label:"Fundamental Rights", color:"#8e44ad"  },
          { num:"11",  label:"Fundamental Duties", color:"#d35400"  },
          { num:"104", label:"Amendments",    color:"#1abc9c"        },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-num" style={{color:s.color}}>{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="divider" />

      <div className="preamble-box mb-6">
        <div style={{fontSize:13,fontFamily:"'JetBrains Mono'",color:"var(--muted)",marginBottom:12}}>— PREAMBLE EXCERPT —</div>
        <div>
          WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a{" "}
          <em>SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC</em> and to secure to all its citizens:
          <em> JUSTICE</em>, <em>LIBERTY</em>, <em>EQUALITY</em> and to promote among them all{" "}
          <em>FRATERNITY</em> assuring the dignity of the individual and the unity and integrity of the Nation.
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:10}}>📅 Key Historical Dates</div>
          {[
            ["Nov 26, 1949","Constitution Adopted"],
            ["Jan 26, 1950","Constitution Came into Effect"],
            ["1951","First Constitutional Amendment"],
            ["1976","42nd Amendment — Preamble Changed"],
            ["2023","106th Amendment (Latest)"],
          ].map(([d,e]) => (
            <div key={d} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #f0e8d0",fontSize:13}}>
              <span style={{fontFamily:"'JetBrains Mono'",color:"var(--saffron)",fontSize:11}}>{d}</span>
              <span style={{color:"var(--ink)"}}>{e}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:10}}>🏅 Constitution at a Glance</div>
          {[
            ["Drafting Committee Chair","Dr. B.R. Ambedkar"],
            ["Drafting Period","2 years, 11 months, 18 days"],
            ["Original Language","English & Hindi"],
            ["Longest Written Constitution","Yes, globally"],
            ["Borrowed from","Multiple constitutions worldwide"],
          ].map(([k,v]) => (
            <div key={k} style={{display:"flex",gap:8,padding:"8px 0",borderBottom:"1px solid #f0e8d0",fontSize:13}}>
              <span style={{color:"var(--muted)",minWidth:180,flexShrink:0}}>{k}</span>
              <span style={{fontWeight:600,color:"var(--navy)"}}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PreamblePage() {
  const words = [
    { term:"Sovereign", desc:"India is free from external control and is independent in its internal and external affairs." },
    { term:"Socialist", desc:"The state aims to reduce inequalities of income and status. Added by 42nd Amendment 1976." },
    { term:"Secular", desc:"No state religion; the state treats all religions equally and neutrally." },
    { term:"Democratic", desc:"Government by elected representatives of the people." },
    { term:"Republic", desc:"The Head of State is elected, not hereditary (as opposed to a monarchy)." },
    { term:"Justice", desc:"Social, Economic, and Political justice for all citizens." },
    { term:"Liberty", desc:"Freedom of thought, expression, belief, faith, and worship." },
    { term:"Equality", desc:"Equality of status and opportunity for all citizens." },
    { term:"Fraternity", desc:"A sense of brotherhood ensuring dignity of individual and unity of the nation." },
  ];
  return (
    <div className="page fade-in">
      <div className="section-title">The Preamble</div>
      <div className="section-sub">The soul of the Indian Constitution — Dr. B.R. Ambedkar</div>

      <div className="preamble-box mb-6" style={{fontSize:16,lineHeight:2.2}}>
        <div style={{fontSize:11,fontFamily:"'JetBrains Mono'",letterSpacing:2,color:"var(--gold)",marginBottom:16}}>CONSTITUTION OF INDIA</div>
        WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a{" "}
        <em>SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC</em>
        {" "}and to secure to all its citizens:<br/>
        <em>JUSTICE</em>, Social, Economic and Political;<br/>
        <em>LIBERTY</em> of thought, expression, belief, faith and worship;<br/>
        <em>EQUALITY</em> of status and of opportunity;<br/>
        and to promote among them all <em>FRATERNITY</em> assuring the dignity of the individual
        and the <em>unity and integrity of the Nation</em>;<br/>
        <br/>
        IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do{" "}
        <em>HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION</em>.
      </div>

      <div className="section-title" style={{fontSize:18,marginBottom:16}}>Key Terms Explained</div>
      <div className="grid-2">
        {words.map(w => (
          <div key={w.term} className="card">
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:8}}>
              <span style={{fontFamily:"'JetBrains Mono'",fontSize:11,background:"var(--saffron)",color:"white",padding:"1px 6px",borderRadius:4,marginRight:8}}>{w.term.toUpperCase()}</span>
            </div>
            <div style={{fontSize:13.5,color:"#444",lineHeight:1.7}}>{w.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FrameworkPage({ constitutionParts, loading }) {
  const [selected, setSelected] = useState(null);

  if (loading) {
    return (
      <div className="page fade-in">
        <div className="section-title">Loading Constitutional Framework...</div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <div className="section-title">Constitutional Framework</div>
      <div className="section-sub">The Indian Constitution is divided into {constitutionParts.length}+ Parts with 448 Articles and 12 Schedules</div>

      <div className="card mb-6" style={{background:"linear-gradient(135deg,var(--navy),#1a0080)",color:"white",borderColor:"transparent"}}>
        <div style={{display:"flex",gap:32,flexWrap:"wrap",justifyContent:"space-around",textAlign:"center"}}>
          {[["448","Articles"],["25","Parts"],["12","Schedules"],["5","Appendices"],["106","Amendments"]].map(([n,l])=>(
            <div key={l}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:40,color:"var(--gold)"}}>{n}</div>
              <div style={{fontSize:12,opacity:.8,letterSpacing:.5}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-title" style={{fontSize:18,marginBottom:16}}>Parts of the Constitution</div>
      <div className="parts-grid">
        {constitutionParts.map(p => (
          <div key={p.part} className="part-card" style={{borderLeftColor:p.color}}
            onClick={()=>setSelected(selected?.part===p.part ? null : p)}>
            <div className="part-num">PART {p.part} · {p.articles}</div>
            <div className="part-title">{p.title}</div>
            {selected?.part===p.part && (
              <div style={{marginTop:8,fontSize:12.5,color:"#555",lineHeight:1.6,borderTop:"1px solid #eee",paddingTop:8}}>
                Articles {p.articles} — Click to collapse
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="divider" />
      <div className="section-title" style={{fontSize:18,marginBottom:16}}>The 12 Schedules</div>
      <div className="grid-2">
        {[
          ["1st","Lists of States & Union Territories"],
          ["2nd","Emoluments of Constitutional Authorities"],
          ["3rd","Forms of Oaths & Affirmations"],
          ["4th","Allocation of Seats in Rajya Sabha"],
          ["5th","Provisions relating to Scheduled Areas & Tribes"],
          ["6th","Provisions relating to Tribal Areas in NE India"],
          ["7th","Division of powers — Union, State & Concurrent Lists"],
          ["8th","22 Official Languages of India"],
          ["9th","Acts & Regulations not subject to judicial review"],
          ["10th","Anti-Defection Law"],
          ["11th","Powers of Panchayats (29 subjects)"],
          ["12th","Powers of Municipalities (18 subjects)"],
        ].map(([s,d])=>(
          <div key={s} style={{display:"flex",gap:12,alignItems:"flex-start",padding:"12px 16px",background:"white",borderRadius:8,border:"1px solid #e8dfc8",boxShadow:"0 1px 4px var(--shadow)"}}>
            <span style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:"var(--saffron)",minWidth:36}}>{s}</span>
            <span style={{fontSize:13,color:"var(--ink)",lineHeight:1.6}}>{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RightsPage({ fundamentalRights, loading }) {
  const [open, setOpen] = useState(null);

  if (loading) {
    return (
      <div className="page fade-in">
        <div className="section-title">Loading Fundamental Rights...</div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <div className="section-title">Fundamental Rights</div>
      <div className="section-sub">Part III of the Constitution (Articles 12–35) — The Magna Carta of India</div>

      <div className="card mb-6" style={{background:"#fff8f0",borderColor:"#f0d8b0"}}>
        <div style={{fontSize:13.5,lineHeight:1.8,color:"#444"}}>
          <strong style={{color:"var(--navy)"}}>Originally 7 Fundamental Rights</strong> — The Right to Property (Article 31) was removed by the 44th Amendment in 1978 and made a legal right under Article 300A. The remaining <strong>6 Fundamental Rights</strong> are justiciable and enforceable by the Supreme Court and High Courts.
        </div>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {fundamentalRights.map((r,i) => (
          <div key={i} className="right-card" onClick={()=>setOpen(open===i?null:i)} style={{cursor:"pointer"}}>
            <div className="right-header">
              <div className="right-icon">{r.icon}</div>
              <div>
                <div className="right-article">{r.article}</div>
                <div className="right-name">{r.right}</div>
              </div>
              <div style={{marginLeft:"auto",fontSize:18,color:"var(--muted)"}}>{open===i?"▲":"▼"}</div>
            </div>
            {open===i && (
              <div style={{animation:"fadeIn .2s ease"}}>
                <div className="right-desc">{r.desc}</div>
                <div>
                  <div style={{fontSize:11,fontFamily:"'JetBrains Mono'",color:"var(--muted)",marginBottom:6}}>LANDMARK CASES</div>
                  {r.cases.map(c=><span key={c} className="case-tag">{c}</span>)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DutiesPage({ duties, loading }) {
  if (loading) {
    return (
      <div className="page fade-in">
        <div className="section-title">Loading Fundamental Duties...</div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <div className="section-title">Fundamental Duties</div>
      <div className="section-sub">Article 51A — Added by 42nd Amendment (1976), 11 duties (10 original + 1 added by 86th Amendment 2002)</div>

      <div className="card mb-6" style={{background:"linear-gradient(135deg,#0a5c05 0%,#138808 100%)",color:"white",borderColor:"transparent"}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,marginBottom:8,color:"#a8f0a0"}}>Why Fundamental Duties Matter</div>
        <div style={{fontSize:13.5,lineHeight:1.8,opacity:.9}}>
          Inspired by the Soviet Constitution, Fundamental Duties remind citizens that alongside rights come responsibilities. They are non-justiciable (not directly enforceable by courts), but they serve as a moral code for citizens and can guide judicial interpretation of laws.
        </div>
      </div>

      {duties.map((d,i) => (
        <div key={i} className="duty-item">
          <div className="duty-icon">{d.icon}</div>
          <div>
            <div style={{fontFamily:"'JetBrains Mono'",fontSize:10,color:"var(--muted)",marginBottom:4}}>DUTY {i+1}</div>
            <div className="duty-text">{d.duty}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function QuizPage({ quizQuestions, loading }) {
  const [q, setQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  if (loading) {
    return (
      <div className="page fade-in">
        <div className="section-title">Loading Quiz...</div>
      </div>
    );
  }

  function pick(idx) {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === quizQuestions[q].ans) setScore(s => s+1);
    setTimeout(() => {
      if (q + 1 >= quizQuestions.length) setDone(true);
      else { setQ(q+1); setSelected(null); }
    }, 900);
  }

  function reset() { setQ(0); setSelected(null); setScore(0); setDone(false); }

  if (done) return (
    <div className="page fade-in">
      <div className="quiz-box score-display">
        <div style={{fontFamily:"'JetBrains Mono'",fontSize:12,color:"var(--gold)",marginBottom:8}}>QUIZ COMPLETE</div>
        <div className="score-big">{score}/{quizQuestions.length}</div>
        <div style={{fontSize:20,marginTop:8,color:"var(--cream)"}}>
          {score===quizQuestions.length ? "Perfect! 🏆 Constitutional Scholar!" :
           score >= 6 ? "Great knowledge! 🎓" :
           score >= 4 ? "Good start! Keep reading 📚" : "Review the Constitution modules 📜"}
        </div>
        <button className="btn btn-primary" onClick={reset} style={{marginTop:24,fontSize:14,padding:"12px 28px"}}>
          Try Again
        </button>
      </div>
    </div>
  );

  const curr = quizQuestions[q];
  return (
    <div className="page fade-in">
      <div className="section-title">Constitutional Quiz</div>
      <div className="section-sub">Test your knowledge of the Indian Constitution</div>
      <div className="quiz-box">
        <div className="quiz-progress">Question {q+1} of {quizQuestions.length} · Score: {score}</div>
        <div className="quiz-q">{curr.q}</div>
        <div className="quiz-opts">
          {curr.opts.map((o,i) => (
            <button key={i} className={`quiz-opt${selected!==null ? i===curr.ans?" correct":i===selected?" wrong":"" : ""}`}
              onClick={()=>pick(i)}>
              <span style={{fontFamily:"'JetBrains Mono'",fontSize:11,marginRight:8,opacity:.6}}>
                {["A","B","C","D"][i]}
              </span>
              {o}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DiscussionPage({ role, discussions, loading, addDiscussion, roles }) {
  const [newPost, setNewPost] = useState("");

  if (loading) {
    return (
      <div className="page fade-in">
        <div className="section-title">Loading Discussions...</div>
      </div>
    );
  }

  function handleAddPost() {
    if (!newPost.trim()) return;
    addDiscussion("You", role, newPost);
    setNewPost("");
  }

  return (
    <div className="page fade-in">
      <div className="section-title">Discussion Forum</div>
      <div className="section-sub">Engage with fellow citizens, educators, and legal experts</div>

      <div className="card mb-6">
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,color:"var(--navy)",marginBottom:12}}>Start a Discussion</div>
        <textarea rows={3} placeholder="What constitutional question do you want to explore?"
          value={newPost} onChange={e=>setNewPost(e.target.value)}
          style={{marginBottom:10,resize:"vertical"}} />
        <button className="btn btn-primary" onClick={handleAddPost}>📤 Post Discussion</button>
      </div>

      {discussions.map(d => (
        <div key={d.id} className="disc-item">
          <div className="disc-meta">
            <div style={{fontWeight:600,fontSize:13}}>{d.user}</div>
            <RoleBadge role={d.role} roles={roles} />
            <span className="text-muted">{d.time}</span>
          </div>
          <div className="disc-topic">{d.topic}</div>
          <div className="disc-stats">
            <span>💬 {d.replies} replies</span>
            <span>❤️ {d.likes} likes</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function InsightsPage({ legalInsights, loading }) {
  if (loading) {
    return (
      <div className="page fade-in">
        <div className="section-title">Loading Legal Insights...</div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <div className="section-title">Legal Insights</div>
      <div className="section-sub">Expert analysis of landmark constitutional cases and jurisprudence</div>

      {legalInsights.map((ins, i) => (
        <div key={i} className="insight-card">
          <div className="insight-tag">{ins.tag}</div>
          <div className="insight-title">{ins.title}</div>
          <div className="insight-desc">{ins.desc}</div>
        </div>
      ))}

      <div className="divider" />
      <div className="section-title" style={{fontSize:18,marginBottom:16}}>Constitutional Doctrines</div>
      <div className="grid-2">
        {[
          { d:"Basic Structure Doctrine", desc:"Parliament cannot amend the fundamental framework of the Constitution. Established in Kesavananda Bharati (1973)." },
          { d:"Doctrine of Severability", desc:"If a part of a statute is unconstitutional, the rest remains valid if severable from the invalid part." },
          { d:"Doctrine of Eclipse", desc:"A pre-constitutional law inconsistent with Fundamental Rights is eclipsed (not dead) and can be revived." },
          { d:"Doctrine of Pith and Substance", desc:"To determine whether a law falls under Union or State list, its true nature and substance is examined." },
          { d:"Colourable Legislation", desc:"A legislature cannot do indirectly what it cannot do directly — substance over form." },
          { d:"Harmonious Construction", desc:"Constitutional provisions should be interpreted to give effect to all provisions without conflict." },
        ].map(({d,desc}) => (
          <div key={d} className="card">
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,color:"var(--navy)",marginBottom:8}}>⚖️ {d}</div>
            <div style={{fontSize:13,color:"#444",lineHeight:1.7}}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentPage({ role }) {
  return (
    <div className="page fade-in">
      <div className="section-title">Content Manager</div>
      <div className="section-sub">Create and manage educational content for the platform</div>

      <div className="grid-2 mb-6">
        {[
          { title:"Create Article", icon:"✍️", desc:"Write in-depth articles on constitutional topics" },
          { title:"Add Case Study", icon:"📋", desc:"Document landmark Supreme Court cases" },
          { title:"Upload Resource", icon:"📤", desc:"Add PDFs, videos, and study materials" },
          { title:"Create Quiz", icon:"🧠", desc:"Design interactive quizzes for citizens" },
        ].map(c => (
          <div key={c.title} className="card" style={{cursor:"pointer"}}>
            <div style={{fontSize:28,marginBottom:10}}>{c.icon}</div>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,color:"var(--navy)",marginBottom:6}}>{c.title}</div>
            <div style={{fontSize:13,color:"var(--muted)"}}>{c.desc}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:16}}>Draft New Article</div>
        <input placeholder="Article Title" style={{marginBottom:10}} />
        <div style={{display:"flex",gap:10,marginBottom:10}}>
          <select style={{flex:1,padding:"10px 14px",borderRadius:8,border:"1.5px solid #e8dfc8",fontFamily:"inherit",fontSize:14}}>
            <option>Select Category</option>
            <option>Fundamental Rights</option>
            <option>Directive Principles</option>
            <option>Constitutional History</option>
            <option>Landmark Cases</option>
          </select>
          <select style={{flex:1,padding:"10px 14px",borderRadius:8,border:"1.5px solid #e8dfc8",fontFamily:"inherit",fontSize:14}}>
            <option>Difficulty</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
        <textarea rows={5} placeholder="Write your educational content here..." style={{marginBottom:12,resize:"vertical"}} />
        <div style={{display:"flex",gap:10}}>
          <button className="btn btn-primary">📤 Publish</button>
          <button className="btn btn-outline">💾 Save Draft</button>
        </div>
      </div>
    </div>
  );
}

const MOCK_USERS = [
  { name:"Aarav Sharma",    role:"citizen",      status:"Active",  joined:"Jan 2024" },
  { name:"Dr. Priya Nair",  role:"legal_expert", status:"Active",  joined:"Feb 2024" },
  { name:"Prof. Rao",       role:"educator",     status:"Active",  joined:"Mar 2024" },
  { name:"Sunita Gupta",    role:"citizen",      status:"Inactive",joined:"Apr 2024" },
  { name:"Arjun Mehta",     role:"citizen",      status:"Active",  joined:"May 2024" },
];

function AdminPage() {
  return (
    <div className="page fade-in">
      <div className="section-title">Admin Panel</div>
      <div className="section-sub">Platform management, user roles, and content oversight</div>

      <div className="grid-3 mb-6">
        {[
          { n:"1,248", l:"Total Users",    c:"var(--saffron)" },
          { n:"89",    l:"Active Today",   c:"var(--green)"   },
          { n:"342",   l:"Articles",       c:"var(--navy)"    },
          { n:"96%",   l:"Accuracy Score", c:"#8e44ad"        },
          { n:"18",    l:"Legal Experts",  c:"#d35400"        },
          { n:"56",    l:"Educators",      c:"#1abc9c"        },
        ].map(s=>(
          <div key={s.l} className="stat-card">
            <div className="stat-num" style={{color:s.c}}>{s.n}</div>
            <div className="stat-label">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="card mb-6">
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:16}}>User Management</div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_USERS.map(u=>(
              <tr key={u.name}>
                <td style={{fontWeight:600}}>{u.name}</td>
                <td><RoleBadge role={u.role} /></td>
                <td>
                  <span className={`badge ${u.status==="Active"?"tag-green":"tag-saffron"}`}>{u.status}</span>
                </td>
                <td className="text-muted">{u.joined}</td>
                <td style={{display:"flex",gap:6}}>
                  <button className="btn btn-outline" style={{padding:"4px 10px",fontSize:11}}>Edit</button>
                  <button className="btn" style={{padding:"4px 10px",fontSize:11,background:"#fff0f0",border:"1px solid #f0c0c0",color:"#c0392b"}}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:12}}>⚙️ Platform Settings</div>
          {["Enable Discussion Forum","Allow Guest Access","Require Email Verification","Moderation Mode"].map(s=>(
            <div key={s} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f0e8d0"}}>
              <span style={{fontSize:13}}>{s}</span>
              <div style={{width:36,height:20,borderRadius:10,background:"var(--navy)",position:"relative",cursor:"pointer"}}>
                <div style={{width:16,height:16,borderRadius:"50%",background:"white",position:"absolute",top:2,right:2,transition:".2s"}} />
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:"var(--navy)",marginBottom:12}}>📊 Content Statistics</div>
          {[
            ["Published Articles","342","var(--green)"],
            ["Pending Review","12","var(--saffron)"],
            ["Quiz Questions","96","var(--navy)"],
            ["Legal Insights","28","#8e44ad"],
            ["Discussion Threads","187","#1abc9c"],
          ].map(([l,n,c])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #f0e8d0"}}>
              <span style={{fontSize:13,color:"#444"}}>{l}</span>
              <span style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:c}}>{n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [page, setPage] = useState("dashboard");

  // Data states
  const [roles, setRoles] = useState({});
  const [constitutionParts, setConstitutionParts] = useState([]);
  const [fundamentalRights, setFundamentalRights] = useState([]);
  const [duties, setDuties] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [discussions, setDiscussions] = useState([]);
  const [legalInsights, setLegalInsights] = useState([]);

  // Loading states
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [loadingParts, setLoadingParts] = useState(true);
  const [loadingRights, setLoadingRights] = useState(true);
  const [loadingDuties, setLoadingDuties] = useState(true);
  const [loadingQuiz, setLoadingQuiz] = useState(true);
  const [loadingDiscussions, setLoadingDiscussions] = useState(true);
  const [loadingInsights, setLoadingInsights] = useState(true);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rolesRes, partsRes, rightsRes, dutiesRes, quizRes, discRes, insightsRes] = await Promise.all([
          fetch('http://localhost:3000/api/roles'),
          fetch('http://localhost:3000/api/constitution-parts'),
          fetch('http://localhost:3000/api/fundamental-rights'),
          fetch('http://localhost:3000/api/duties'),
          fetch('http://localhost:3000/api/quiz'),
          fetch('http://localhost:3000/api/discussions'),
          fetch('http://localhost:3000/api/legal-insights')
        ]);

        setRoles(await rolesRes.json());
        setConstitutionParts(await partsRes.json());
        setFundamentalRights(await rightsRes.json());
        setDuties(await dutiesRes.json());
        setQuizQuestions(await quizRes.json());
        setDiscussions(await discRes.json());
        setLegalInsights(await insightsRes.json());
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoadingRoles(false);
        setLoadingParts(false);
        setLoadingRights(false);
        setLoadingDuties(false);
        setLoadingQuiz(false);
        setLoadingDiscussions(false);
        setLoadingInsights(false);
      }
    };

    fetchData();
  }, []);

  // Add new discussion
  const addDiscussion = async (user, role, topic) => {
    try {
      const response = await fetch('http://localhost:3000/api/discussions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user, role, topic })
      });
      if (response.ok) {
        const newDiscussion = await response.json();
        setDiscussions(prev => [newDiscussion, ...prev]);
      }
    } catch (error) {
      console.error('Error adding discussion:', error);
    }
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  if (!role) {
    return (
      <div className="login-screen">
        <div className="login-card">
          <div className="login-emblem">🇮🇳</div>
          <div className="login-title">Samvidhan Setu</div>
          <div className="login-sub">संविधान सेतु · Indian Constitution Education Platform</div>

          <div style={{fontSize:12,fontFamily:"'JetBrains Mono'",color:"var(--muted)",marginBottom:12,textAlign:"center"}}>SELECT YOUR ROLE</div>
          <div className="role-grid">
            {Object.entries(roles).map(([key,r]) => (
              <button key={key} className={`role-btn${selectedRole===key?" selected":""}`}
                onClick={()=>setSelectedRole(key)}>
                <div className="r-icon">{r.icon}</div>
                <div className="r-label">{r.label}</div>
              </button>
            ))}
          </div>
          <button className="enter-btn" disabled={!selectedRole}
            onClick={()=>{ setRole(selectedRole); setPage("dashboard"); }}>
            Enter Platform →
          </button>
          <div style={{textAlign:"center",marginTop:16,fontSize:11,color:"var(--muted)",fontFamily:"'JetBrains Mono'"}}>
            Satyameva Jayate · Truth Alone Triumphs
          </div>
        </div>
      </div>
    );
  }

  const visibleNav = NAV.filter(n => n.roles.includes("all") || n.roles.includes(role));

  const pages = {
    dashboard:  <Dashboard role={role} roles={roles} />,
    preamble:   <PreamblePage />,
    framework:  <FrameworkPage constitutionParts={constitutionParts} loading={loadingParts} />,
    rights:     <RightsPage fundamentalRights={fundamentalRights} loading={loadingRights} />,
    duties:     <DutiesPage duties={duties} loading={loadingDuties} />,
    quiz:       <QuizPage quizQuestions={quizQuestions} loading={loadingQuiz} />,
    discussion: <DiscussionPage role={role} discussions={discussions} loading={loadingDiscussions} addDiscussion={addDiscussion} roles={roles} />,
    insights:   <InsightsPage legalInsights={legalInsights} loading={loadingInsights} />,
    content:    <ContentPage role={role} />,
    admin:      <AdminPage />,
  };

  const pageTitles = {
    dashboard:"Dashboard", preamble:"The Preamble", framework:"Constitutional Framework",
    rights:"Fundamental Rights", duties:"Fundamental Duties", quiz:"Constitutional Quiz",
    discussion:"Discussion Forum", insights:"Legal Insights", content:"Content Manager", admin:"Admin Panel"
  };

  return (
    <div className="app-shell">
      <div className="sidebar">
        <div className="sidebar-logo">
          <span className="emblem">🏛️</span>
          <h1>Samvidhan<br/>Setu</h1>
        </div>
        <div className="sidebar-role">
          <span>{roles[role]?.icon}</span>
          <span>{roles[role]?.label}</span>
        </div>
        <nav className="sidebar-nav">
          {visibleNav.map(n => (
            <div key={n.id} className={`nav-item${page===n.id?" active":""}`}
              onClick={()=>setPage(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={()=>{setRole(null);setSelectedRole(null);}}>
            ← Change Role
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="tricolor-bar" />
        <div className="topbar">
          <h2>{pageTitles[page]}</h2>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <RoleBadge role={role} roles={roles} />
            <span style={{fontSize:12,fontFamily:"'JetBrains Mono'",color:"var(--muted)"}}>
              Art. 1 · India, that is Bharat
            </span>
          </div>
        </div>
        {pages[page] || pages.dashboard}
      </div>
    </div>
  );
}
