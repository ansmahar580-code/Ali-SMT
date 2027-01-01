/* ============================================================
   SIM Owner Details Live - Public site JS  v4.1
   ============================================================ */

/* ── POPUP: Global scope mein — koi bhi call kar sake ── */
window.waOpenPopup = function() {
    var ov = document.getElementById('wa-popup-overlay');
    var pp = document.getElementById('wa-popup');
    if (!ov || !pp) return;
    ov.style.display = 'block';
    pp.style.display = 'block';
    pp.style.animation = 'waSlideUp .4s cubic-bezier(.22,.68,0,1.15) both';
    document.body.style.overflow = 'hidden';
};

window.waClosePopup = function() {
    var ov = document.getElementById('wa-popup-overlay');
    var pp = document.getElementById('wa-popup');
    if (ov) ov.style.display = 'none';
    if (pp) pp.style.display = 'none';
    document.body.style.overflow = '';
};

/* ── POPUP HTML + CSS: Page load hote hi inject karo ── */
(function injectPopup() {
    /* Google Font link tag */
    if (!document.getElementById('nastaliq-font')) {
        var lnk = document.createElement('link');
        lnk.id   = 'nastaliq-font';
        lnk.rel  = 'stylesheet';
        lnk.href = 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap';
        document.head.appendChild(lnk);
    }

    /* Popup CSS */
    if (!document.getElementById('wa-popup-css')) {
        var st = document.createElement('style');
        st.id = 'wa-popup-css';
        st.textContent =
            '@keyframes waSlideUp{from{opacity:0;transform:translate(-50%,-46%) scale(.93)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}' +
            '#wa-popup-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:99998;backdrop-filter:blur(6px)}' +
            '#wa-popup{display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);' +
                'z-index:99999;width:min(92vw,460px);max-height:88vh;overflow-y:auto;' +
                'background:linear-gradient(160deg,#060012,#0f0022,#001a0a);' +
                'border:1.5px solid rgba(37,211,102,.4);border-radius:20px;' +
                'box-shadow:0 0 80px rgba(37,211,102,.2),0 40px 80px rgba(0,0,0,.8);' +
                'font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq",serif;direction:rtl;' +
                'animation:waSlideUp .4s cubic-bezier(.22,.68,0,1.15) both}' +
            '#wa-popup::-webkit-scrollbar{width:3px}' +
            '#wa-popup::-webkit-scrollbar-thumb{background:rgba(37,211,102,.4);border-radius:3px}' +
            '#wa-close-btn{position:absolute;top:12px;left:12px;width:30px;height:30px;' +
                'border-radius:50%;border:none;cursor:pointer;background:rgba(255,255,255,.12);' +
                'color:#fff;font-size:16px;display:flex;align-items:center;justify-content:center;' +
                'z-index:5;transition:background .2s;line-height:1}' +
            '#wa-close-btn:hover{background:rgba(255,255,255,.25)}' +
            '.wa-head{padding:28px 20px 16px;text-align:center}' +
            '.wa-icon-wrap{width:68px;height:68px;background:linear-gradient(135deg,#25d366,#075e54);' +
                'border-radius:50%;display:flex;align-items:center;justify-content:center;' +
                'margin:0 auto 14px;box-shadow:0 0 30px rgba(37,211,102,.45)}' +
            '.wa-icon-wrap svg{width:38px;height:38px;fill:#fff}' +
            '.wa-title{font-size:1.4rem;font-weight:700;color:#25d366;line-height:1.7;margin-bottom:4px}' +
            '.wa-subtitle{font-size:.9rem;color:#8ab89a;line-height:2;margin:0}' +
            '.wa-divider{height:1px;margin:0 20px;background:linear-gradient(90deg,transparent,rgba(37,211,102,.35),transparent)}' +
            '.wa-svc-heading{text-align:center;margin:14px 16px 10px;padding:9px 14px;' +
                'background:rgba(37,211,102,.07);border:1px solid rgba(37,211,102,.18);' +
                'border-radius:10px;font-size:.95rem;color:#e8f5e9;font-weight:700}' +
            '.wa-svc-list{list-style:none;margin:0 12px 6px;padding:0}' +
            '.wa-svc-list li{display:flex;align-items:flex-start;gap:10px;padding:9px 12px;' +
                'margin-bottom:7px;background:rgba(255,255,255,.03);' +
                'border:1px solid rgba(37,211,102,.1);border-radius:10px;' +
                'font-size:.95rem;color:#c8e6c9;line-height:1.9}' +
            '.wa-num{min-width:22px;height:22px;border-radius:50%;background:rgba(37,211,102,.18);' +
                'color:#25d366;font-size:.7rem;font-weight:700;display:flex;align-items:center;' +
                'justify-content:center;flex-shrink:0;margin-top:5px;font-family:monospace}' +
            '.wa-svc-text strong{color:#fff;display:block;font-size:1rem;margin-bottom:1px}' +
            '.wa-svc-text em{font-style:normal;font-size:.78rem;color:#81c784;font-family:sans-serif;direction:ltr;display:block}' +
            '.wa-footer{padding:14px 14px 20px;text-align:center}' +
            '.wa-note{font-size:.8rem;color:#4a7a4a;margin-bottom:12px;line-height:2}' +
            '.wa-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;' +
                'padding:14px 20px;background:linear-gradient(135deg,#25d366,#075e54);' +
                'border:none;border-radius:50px;color:#fff;cursor:pointer;text-decoration:none;' +
                'font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq",serif;' +
                'font-size:1.05rem;font-weight:700;' +
                'box-shadow:0 6px 22px rgba(37,211,102,.45);transition:transform .2s,box-shadow .2s}' +
            '.wa-btn:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(37,211,102,.6);color:#fff;text-decoration:none}' +
            '.wa-btn svg{width:22px;height:22px;fill:#fff;flex-shrink:0}' +
            '@media(max-width:400px){.wa-title{font-size:1.15rem}.wa-svc-list li{font-size:.88rem}}';
        document.head.appendChild(st);
    }

    /* Popup HTML */
    if (document.getElementById('wa-popup')) return;

    var WA_SVG = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

    var services = [
        ['سم مالک کی تفصیل',              'SIM Owner Details'],
        ['شناختی کارڈ پر تمام سم نمبر',    'All SIM Numbers on CNIC'],
        ['سم کی لوکیشن',                   'SimLive Location'],
        ['رنگین شناختی کارڈ کاپی',          'Colored CNIC Copy'],
        ['شناختی کارڈ فیملی ٹری نیٹ ورک',  'CNIC Family Tree Network'],
        ['تین ماہ کا سی ڈی آر',             '3-Month CDR All Networks'],
        ['ایف آئی اے سفری تاریخ',           'FIA Travel History'],
        ['گاڑی کی تفصیل',                   'Vehicle Details'],
        ['ایف آئی آر مجرمانہ ریکارڈ',       'FIR Criminal Record Details'],
        ['موسپ و کالنگ سافٹ ویئر',          'Mosip & Itel Calling Software']
    ];

    var liHtml = services.map(function(s, i) {
        return '<li>' +
            '<span class="wa-num">' + (i+1) + '</span>' +
            '<span class="wa-svc-text">' +
                '<strong>' + s[0] + '</strong>' +
                '<em>' + s[1] + '</em>' +
            '</span>' +
        '</li>';
    }).join('');

    var overlay = document.createElement('div');
    overlay.id = 'wa-popup-overlay';
    overlay.onclick = window.waClosePopup;
    document.body.appendChild(overlay);

    var popup = document.createElement('div');
    popup.id = 'wa-popup';
    popup.innerHTML =
        '<button id="wa-close-btn" onclick="window.waClosePopup()">✕</button>' +
        '<div class="wa-head">' +
            '<div class="wa-icon-wrap">' + WA_SVG + '</div>' +
            '<p class="wa-title">ہماری پریمیم سروسز</p>' +
            '<p class="wa-subtitle">واٹس ایپ پر رابطہ کریں — فوری جواب ملے گا</p>' +
        '</div>' +
        '<div class="wa-divider"></div>' +
        '<p class="wa-svc-heading">✨ دستیاب سروسز کی فہرست ✨</p>' +
        '<ul class="wa-svc-list">' + liHtml + '</ul>' +
        '<div class="wa-footer">' +
            '<p class="wa-note">📲 ابھی میسج کریں — ہم ہمہ وقت حاضر ہیں</p>' +
            '<a href="whatsapp.php?ref=popup" class="wa-btn">' +
                WA_SVG +
                'واٹس ایپ پر رابطہ کریں' +
            '</a>' +
        '</div>';
    document.body.appendChild(popup);
})();

/* ── MAIN SEARCH LOGIC ── */
(function () {
    'use strict';

    var header = document.querySelector('.site-header');
    if (header) {
        var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 10); };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    var nav = document.querySelector('.site-nav');
    var toggle = document.querySelector('.nav-toggle');
    if (nav && toggle) {
        toggle.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
        });
        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                nav.classList.remove('open');
                toggle.classList.remove('open');
            }
        });
    }

    var form   = document.getElementById('search-form');
    if (!form) return;

    var input   = document.getElementById('search-input');
    var btn     = document.getElementById('search-btn');
    var btnText = document.getElementById('search-btn-text');
    var resBox  = document.getElementById('results');
    var typeIn  = document.getElementById('search-type');
    var hint    = null; // hint element removed — auto-detect shown inline in index.php

    /* Auto detect */
    function detectType(val) {
        var d = val.replace(/[^0-9]/g, '');
        if (d.length === 13) {
            typeIn.value = 'cnic';
            if (hint) { hint.style.color = '#f5c842'; hint.textContent = '\uD83E\uDEAA CNIC detect ہوا'; }
        } else if (/^(03\d{9}|923\d{9})$/.test(d)) {
            typeIn.value = 'mobile';
            if (hint) { hint.style.color = '#00d4ff'; hint.textContent = '\uD83D\uDCF1 Mobile Number detect ہوا'; }
        } else {
            typeIn.value = 'mobile';
            if (hint) { hint.style.color = '#7a93b8'; hint.innerHTML = '\uD83D\uDCF1 Mobile <span style="opacity:.4">|</span> \uD83E\uDEAA CNIC — دونوں سرچ ہوتی ہیں'; }
        }
    }

    input.addEventListener('input', function () { detectType(this.value.trim()); });

    function setLoading(on) {
        btn.disabled = on;
        btnText.innerHTML = on ? '<span class="spinner"></span> Searching...' : 'Search Now';
    }

    function escHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
            .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    }

    function renderError(msg) {
        resBox.innerHTML = '<div class="alert alert-warning">' + escHtml(msg) + '</div>';
    }

    /* REPEAT IP — PREMIUM APP SUBSCRIPTION POPUP */
    function showSubPopupModal(count, blocked) {
        var old = document.getElementById('psd-sub-modal');
        if (old) old.remove();

        var c = Number(count || 3);
        var subtitle = blocked
            ? 'آج آپ کی ' + c + ' فری سرچز مکمل ہو چکی ہیں۔ نیچے سے پلان خریدیں اور بغیر کسی رکاوٹ کے لامحدود سرچز کریں۔'
            : 'نیچے سے اپنا پلان خریدیں، آرڈر مکمل کریں اور بغیر کسی اشتہار کے لامحدود سرچز حاصل کریں۔';

        var wrap = document.createElement('div');
        wrap.id = 'psd-sub-modal';
        wrap.setAttribute('dir', 'ltr');
        wrap.style.cssText = 'position:fixed;inset:0;z-index:99997;background:rgba(1,11,8,.84);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;';

        wrap.innerHTML =
          '<div style="width:100%;max-width:400px;border-radius:24px;padding:24px 18px 18px;background:linear-gradient(160deg,#042b21 0%,#07523e 52%,#021d16 100%);border:1.5px solid rgba(212,175,55,.68);color:#f3faf6;box-shadow:0 28px 70px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,235,168,.22);position:relative;box-sizing:border-box;">' +
            '<button type="button" id="psd-sub-close" aria-label="Close" style="position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.32);color:#f3faf6;font-size:19px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;">&times;</button>' +
            '<div style="text-align:center;margin-bottom:16px;">' +
              '<div style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;background:rgba(212,175,55,.15);border:1px solid rgba(212,175,55,.52);color:#f6e3a1;font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px;">👑 PREMIUM SUBSCRIPTION APP</div>' +
              '<h3 style="margin:0 0 6px;font-size:20px;font-weight:800;color:#ffffff;letter-spacing:-.01em;line-height:1.25;">SIM Owner Details</h3>' +
              '<div dir="rtl" style="font-size:13.5px;color:#fde68a;font-weight:800;margin-bottom:6px;">پلان خریدیں اور Unlimited Search کریں</div>' +
              '<p dir="rtl" style="margin:0 auto;max-width:330px;font-size:12.5px;color:#d1fae5;line-height:1.65;">' + escHtml(subtitle) + '</p>' +
            '</div>' +
            '<div dir="ltr" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">' +
              '<a href="whatsapp.php?ref=sub_1m" style="text-decoration:none;background:rgba(0,0,0,.30);border:1px solid rgba(212,175,55,.32);border-radius:15px;padding:13px 10px;text-align:center;color:#fff;display:block;box-sizing:border-box;">' +
                '<div style="font-size:11.5px;color:#a7f3d0;font-weight:700;">1 Month</div>' +
                '<div style="font-size:16.5px;font-weight:800;color:#fde68a;margin:3px 0;white-space:nowrap;">1,000 PKR</div>' +
                '<div style="font-size:10.5px;color:#cbd5e1;">Starter Plan</div>' +
              '</a>' +
              '<a href="whatsapp.php?ref=sub_3m" style="position:relative;text-decoration:none;background:linear-gradient(180deg,rgba(212,175,55,.26),rgba(212,175,55,.11));border:1.5px solid rgba(212,175,55,.88);border-radius:15px;padding:13px 10px;text-align:center;color:#fff;display:block;box-sizing:border-box;box-shadow:0 6px 20px rgba(212,175,55,.18);">' +
                '<div style="position:absolute;top:-9px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#f5de93,#c89d28);color:#141a17;font-size:9px;font-weight:900;letter-spacing:.06em;padding:2px 8px;border-radius:999px;white-space:nowrap;">POPULAR</div>' +
                '<div style="font-size:11.5px;color:#fef3c7;font-weight:800;">3 Months</div>' +
                '<div style="font-size:16.5px;font-weight:800;color:#fde68a;margin:3px 0;white-space:nowrap;">2,500 PKR</div>' +
                '<div style="font-size:10.5px;color:#fef3c7;font-weight:600;">Save 500 PKR</div>' +
              '</a>' +
              '<a href="whatsapp.php?ref=sub_6m" style="text-decoration:none;background:rgba(0,0,0,.30);border:1px solid rgba(212,175,55,.32);border-radius:15px;padding:13px 10px;text-align:center;color:#fff;display:block;box-sizing:border-box;">' +
                '<div style="font-size:11.5px;color:#a7f3d0;font-weight:700;">6 Months</div>' +
                '<div style="font-size:16.5px;font-weight:800;color:#fde68a;margin:3px 0;white-space:nowrap;">4,500 PKR</div>' +
                '<div style="font-size:10.5px;color:#cbd5e1;">Save 1,500 PKR</div>' +
              '</a>' +
              '<a href="whatsapp.php?ref=sub_1y" style="text-decoration:none;background:rgba(0,0,0,.30);border:1px solid rgba(212,175,55,.32);border-radius:15px;padding:13px 10px;text-align:center;color:#fff;display:block;box-sizing:border-box;">' +
                '<div style="font-size:11.5px;color:#a7f3d0;font-weight:700;">1 Year</div>' +
                '<div style="font-size:16.5px;font-weight:800;color:#fde68a;margin:3px 0;white-space:nowrap;">8,000 PKR</div>' +
                '<div style="font-size:10.5px;color:#cbd5e1;">Save 4,000 PKR</div>' +
              '</a>' +
            '</div>' +
            '<div dir="ltr" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:15px;">' +
              '<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:10px;padding:7px 4px;text-align:center;font-size:10.5px;color:#d1fae5;font-weight:700;white-space:nowrap;">&#10003; Ad-Free</div>' +
              '<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:10px;padding:7px 4px;text-align:center;font-size:10.5px;color:#d1fae5;font-weight:700;white-space:nowrap;">&#10003; Unlimited</div>' +
              '<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:10px;padding:7px 4px;text-align:center;font-size:10.5px;color:#d1fae5;font-weight:700;white-space:nowrap;">&#10003; 24/7 Support</div>' +
            '</div>' +
            '<a dir="rtl" href="whatsapp.php?ref=sub_popup" style="display:block;width:100%;text-align:center;text-decoration:none;padding:13px 14px;border-radius:14px;background:linear-gradient(135deg,#f5de93,#c89d28);color:#141a17;font-weight:800;font-size:14px;margin-bottom:9px;box-sizing:border-box;box-shadow:0 8px 22px rgba(212,175,55,.26);">ابھی سبسکرپشن آرڈر کریں ←</a>' +
            '<button dir="rtl" type="button" id="psd-sub-other" style="width:100%;padding:10px 14px;border-radius:13px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07);color:#ecfdf5;font-weight:700;font-size:12.5px;cursor:pointer;box-sizing:border-box;">دیگر تمام سروسز دیکھیں</button>' +
          '</div>';

        document.body.appendChild(wrap);
        document.getElementById('psd-sub-close').onclick = function () { wrap.remove(); };
        wrap.onclick = function (e) { if (e.target === wrap) wrap.remove(); };
        document.getElementById('psd-sub-other').onclick = function () {
            wrap.remove();
            if (window.waOpenPopup) window.waOpenPopup();
        };
    }

    /* NOT FOUND */
    function renderEmpty() {
        if (!document.getElementById('psd-nf-css')) {
            var s = document.createElement('style');
            s.id = 'psd-nf-css';
            s.textContent =
                '@keyframes psdUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}' +
                '.psd-nf{margin-top:18px;background:linear-gradient(160deg,#0d0800,#1c1000);' +
                    'border:1px solid rgba(255,160,0,.25);border-radius:16px;overflow:hidden;' +
                    'box-shadow:0 0 40px rgba(255,160,0,.08);animation:psdUp .4s ease both;' +
                    'font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq",serif;direction:rtl}' +
                '.psd-nf-head{display:flex;align-items:center;gap:12px;padding:15px 18px;' +
                    'background:rgba(255,160,0,.08);border-bottom:1px solid rgba(255,160,0,.12)}' +
                '.psd-nf-icon{font-size:1.8rem}' +
                '.psd-nf-title{font-size:1.1rem;font-weight:700;color:#ffb300}' +
                '.psd-nf-body{padding:18px 20px}' +
                '.psd-nf-msg{font-size:1rem;color:#d4b96a;line-height:2.4;margin-bottom:16px}' +
                '.psd-nf-msg b{color:#fff}' +
                '.psd-nf-cta{background:rgba(37,211,102,.07);border:1px solid rgba(37,211,102,.2);' +
                    'border-radius:12px;padding:14px 16px}' +
                '.psd-nf-cta p{font-size:.95rem;color:#a5d6a7;line-height:2.3;margin:0 0 12px}' +
                '.psd-nf-cta p b{color:#25d366}' +
                '.psd-nf-wa-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;' +
                    'background:linear-gradient(135deg,#25d366,#075e54);border:none;border-radius:50px;' +
                    'color:#fff;font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq",serif;' +
                    'font-size:.95rem;font-weight:700;cursor:pointer;text-decoration:none;' +
                    'box-shadow:0 4px 16px rgba(37,211,102,.35);transition:transform .2s}' +
                '.psd-nf-wa-btn:hover{transform:translateY(-2px);color:#fff;text-decoration:none}' +
                '.psd-nf-foot{text-align:center;padding:9px;border-top:1px solid rgba(255,160,0,.07);' +
                    'font-size:.65rem;color:#3a2e00;font-family:monospace;letter-spacing:.05em}';
            document.head.appendChild(s);
        }

        resBox.innerHTML =
            '<div class="psd-nf">' +
                '<div class="psd-nf-head">' +
                    '<span class="psd-nf-icon">😔</span>' +
                    '<span class="psd-nf-title">ریکارڈ نہیں ملا</span>' +
                '</div>' +
                '<div class="psd-nf-body">' +
                    '<p class="psd-nf-msg">اس <b>نمبر / شناختی کارڈ</b> کا ریکارڈ ہمارے<br>مفت ڈیٹا بیس میں <b>موجود نہیں ہے</b></p>' +
                    '<div class="psd-nf-cta">' +
                        '<p>فریش ڈیٹا اور <b>تمام پریمیم سروسز</b> کے لیے<br>ابھی واٹس ایپ پر رابطہ کریں</p>' +
                        '<button class="psd-nf-wa-btn" onclick="window.waOpenPopup()">📲 پریمیم سروسز دیکھیں</button>' +
                    '</div>' +
                '</div>' +
                '<div class="psd-nf-foot">simownerdetailslive.com</div>' +
            '</div>';
    }

    /* RESULT CARD */
    function renderResult(d) {
        var nums = (d.numbers && d.numbers.length) ? d.numbers : [];
        var copyText = '━━━━━━━━━━━━━━━━━━━━\n SIM RECORD\n━━━━━━━━━━━━━━━━━━━━\n';
        if (d.name)    copyText += 'Name    : ' + d.name + '\n';
        if (d.cnic)    copyText += 'CNIC    : ' + d.cnic + '\n';
        if (d.address) copyText += 'Address : ' + d.address + '\n';
        nums.forEach(function(n){ copyText += 'Number  : ' + n + '\n'; });
        copyText += '━━━━━━━━━━━━━━━━━━━━\nsimownerdetailslive.com';

        var numsHtml = '';
        if (nums.length) {
            numsHtml = '<div class="psd-row"><div class="psd-lbl"><span class="psd-ico">\uD83D\uDCF1</span><span>Numbers</span></div><div class="psd-val psd-nums">';
            nums.forEach(function(n){ numsHtml += '<span class="psd-chip">' + escHtml(n) + '</span>'; });
            numsHtml += '</div></div>';
        }

        if (!document.getElementById('psd-card-css')) {
            var st = document.createElement('style');
            st.id = 'psd-card-css';
            st.textContent =
                '@keyframes psdUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}' +
                '.psd-card{margin-top:18px;background:linear-gradient(160deg,#091526,#0c1d38);border:1px solid rgba(0,212,255,.22);border-radius:18px;overflow:hidden;box-shadow:0 0 40px rgba(0,212,255,.1);animation:psdUp .4s ease both}' +
                '.psd-head{display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:rgba(0,212,255,.07);border-bottom:1px solid rgba(0,212,255,.12);flex-wrap:wrap;gap:8px}' +
                '.psd-head-left{display:flex;align-items:center;gap:8px}' +
                '.psd-dot{width:8px;height:8px;border-radius:50%;background:#00e887;animation:psdPulse 2s infinite;flex-shrink:0}' +
                '@keyframes psdPulse{0%,100%{transform:scale(1)}50%{transform:scale(2.2);opacity:0}}' +
                '.psd-title{font-family:Sora,sans-serif;font-size:.8rem;font-weight:800;color:#00d4ff;text-transform:uppercase;letter-spacing:.1em}' +
                '.psd-badge{font-family:Sora,sans-serif;font-size:.6rem;font-weight:700;color:#00e887;background:rgba(0,232,135,.1);border:1px solid rgba(0,232,135,.25);border-radius:50px;padding:3px 10px}' +
                '.psd-copy{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background:linear-gradient(135deg,#00d4ff,#0088bb);border:none;border-radius:8px;color:#040e20;font-family:Sora,sans-serif;font-size:.75rem;font-weight:800;cursor:pointer;transition:transform .2s}' +
                '.psd-copy:hover{transform:translateY(-1px)}.psd-copy.ok{background:linear-gradient(135deg,#00e887,#00a855)}' +
                '.psd-body{padding:4px 0}' +
                '.psd-row{display:flex;align-items:flex-start;border-bottom:1px solid rgba(255,255,255,.04)}' +
                '.psd-row:last-child{border-bottom:none}.psd-row:hover{background:rgba(0,212,255,.03)}' +
                '.psd-lbl{display:flex;align-items:center;gap:7px;min-width:110px;max-width:110px;padding:13px 6px 13px 16px;flex-shrink:0;border-right:1px solid rgba(0,212,255,.08);font-family:Sora,sans-serif;font-size:.65rem;font-weight:800;color:#4a6a8a;text-transform:uppercase;letter-spacing:.08em}' +
                '.psd-ico{font-size:.9rem;flex-shrink:0}' +
                '.psd-val{flex:1;padding:13px 16px;font-family:Sora,sans-serif;font-size:.92rem;font-weight:700;color:#eaf2ff;line-height:1.5;word-break:break-word}' +
                '.psd-name{font-size:1.05rem;font-weight:800;color:#fff}' +
                '.psd-cnic{color:#f5c842;letter-spacing:.05em}' +
                '.psd-addr{color:#a8c4e0;font-size:.86rem;font-weight:600;line-height:1.6}' +
                '.psd-nums{display:flex;flex-wrap:wrap;gap:7px}' +
                '.psd-chip{padding:4px 12px;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.2);border-radius:50px;font-family:monospace;font-size:.83rem;font-weight:700;color:#7dd8f8}' +
                '.psd-wa-strip{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 16px;background:rgba(37,211,102,.06);border-top:1px solid rgba(37,211,102,.15);flex-wrap:wrap}' +
                '.psd-wa-strip-txt{font-family:"Noto Nastaliq Urdu","Jameel Noori Nastaleeq",serif;font-size:.88rem;color:#a5d6a7;direction:rtl;line-height:1.9}' +
                '.psd-wa-strip-btn{display:inline-flex;align-items:center;gap:7px;padding:7px 16px;background:linear-gradient(135deg,#25d366,#075e54);border:none;border-radius:50px;color:#fff;font-family:Sora,sans-serif;font-size:.75rem;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(37,211,102,.3);transition:transform .2s;white-space:nowrap}' +
                '.psd-wa-strip-btn:hover{transform:translateY(-1px)}' +
                '.psd-foot{display:flex;align-items:center;justify-content:center;gap:6px;padding:9px;background:rgba(0,0,0,.2);border-top:1px solid rgba(0,212,255,.07)}' +
                '.psd-foot-lbl{font-family:Sora,sans-serif;font-size:.65rem;color:#2d4a68;text-transform:uppercase;letter-spacing:.05em}' +
                '.psd-foot-site{font-family:Sora,sans-serif;font-size:.72rem;font-weight:800;color:rgba(0,212,255,.55)}' +
                '@media(max-width:480px){.psd-lbl{min-width:80px;max-width:80px;font-size:.6rem;padding:11px 5px 11px 11px}.psd-val{padding:11px 11px;font-size:.85rem}.psd-wa-strip{flex-direction:column;text-align:center}}';
            document.head.appendChild(st);
        }

        var html =
            '<div class="psd-card">' +
                '<div class="psd-head">' +
                    '<div class="psd-head-left">' +
                        '<span class="psd-dot"></span>' +
                        '<span class="psd-title">Record Found</span>' +
                        '<span class="psd-badge">\u2714 Verified</span>' +
                    '</div>' +
                    '<button class="psd-copy" id="psd-copy-btn" onclick="psdCopy()">\uD83D\uDCCB Copy</button>' +
                '</div>' +
                '<div class="psd-body">';

        if (d.name)    html += '<div class="psd-row"><div class="psd-lbl"><span class="psd-ico">\uD83D\uDC64</span><span>Name</span></div><div class="psd-val psd-name">' + escHtml(d.name) + '</div></div>';
        if (d.cnic)    html += '<div class="psd-row"><div class="psd-lbl"><span class="psd-ico">\uD83E\uDEAA</span><span>CNIC</span></div><div class="psd-val psd-cnic">' + escHtml(d.cnic) + '</div></div>';
        if (d.address) html += '<div class="psd-row"><div class="psd-lbl"><span class="psd-ico">\uD83D\uDCCD</span><span>Address</span></div><div class="psd-val psd-addr">' + escHtml(d.address) + '</div></div>';
        html += numsHtml;
        html +=
                '</div>' +
                '<div class="psd-wa-strip">' +
                    '<span class="psd-wa-strip-txt">مزید پریمیم سروسز کے لیے رابطہ کریں</span>' +
                    '<button class="psd-wa-strip-btn" onclick="window.waOpenPopup()">📲 ہماری سروسز</button>' +
                '</div>' +
                '<div class="psd-foot">' +
                    '<span class="psd-foot-lbl">Searched from</span>' +
                    '<span class="psd-foot-site">\uD83C\uDF10 simownerdetailslive.com</span>' +
                '</div>' +
            '</div>';

        resBox.innerHTML = html;
        window._psdCopyText = copyText;
    }

    window.psdCopy = function () {
        var cb = document.getElementById('psd-copy-btn');
        if (!window._psdCopyText || !cb) return;
        function done() {
            cb.textContent = '\u2705 Copied!'; cb.classList.add('ok');
            setTimeout(function(){ cb.innerHTML = '\uD83D\uDCCB Copy'; cb.classList.remove('ok'); }, 2500);
        }
        if (navigator.clipboard) { navigator.clipboard.writeText(window._psdCopyText).then(done).catch(fb); }
        else fb();
        function fb() {
            var ta = document.createElement('textarea');
            ta.value = window._psdCopyText; ta.style.cssText = 'position:fixed;opacity:0;';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); done(); } catch(e){}
            document.body.removeChild(ta);
        }
    };

    /* FORM SUBMIT */
    form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var value = (input.value || '').trim();
        if (!value) { renderError('Please enter a value to search.'); return; }

        var digits = value.replace(/[^0-9]/g, '');
        // Enforce: only digits, 13 max, minimum 11
        if (digits !== value) { renderError('صرف ہندسے درج کریں — حروف یا خاص علامات قابل قبول نہیں'); return; }
        if (digits.length > 13) { renderError('غلط ان پٹ — زیادہ سے زیادہ 13 ہندسے قابل قبول ہیں'); return; }
        if (digits.length < 11) { renderError('براہ کرم درست موبائل نمبر یا 13 ہندسے کا CNIC داخل کریں'); return; }

        detectType(value);
        setLoading(true);
        resBox.innerHTML = '';

        var fd = new FormData();
        fd.append('type',  typeIn.value);
        fd.append('value', value);

        fetch('search.php', { method:'POST', body:fd, credentials:'same-origin' })
        .then(function(r){ return r.json().catch(function(){ return null; }); })
        .then(function(json) {
            setLoading(false);
            if (typeof gtag === 'function') gtag('event','conversion',{'send_to':'AW-18219885955/4nB6CMuwlLocEIPL9e9D'});

            if (!json) {
                renderError('Server error. Please try again.');
            } else if (!json.success) {
                renderError(json.message || 'Something went wrong.');
            } else if (json.sub_blocked) {
                showSubPopupModal(json.sub_search_count, true);
            } else if (json.not_found || !json.data || Object.keys(json.data).length === 0) {
                renderEmpty();
            } else {
                var d = json.data;
                if (!d.name && !d.cnic && !d.address && (!d.numbers || !d.numbers.length)) {
                    renderEmpty();
                } else {
                    renderResult(d);
                }
            }

            /* ── POPUP: Repeat IP ke liye Subscription Popup, warna normal 5s WA popup ── */
            if (json && json.sub_upsell) {
                if (!json.sub_blocked) {
                    setTimeout(function() { showSubPopupModal(json.sub_search_count, false); }, 1800);
                }
            } else {
                setTimeout(function() {
                    window.waOpenPopup();
                }, 5000);
            }
        })
        .catch(function() {
            setLoading(false);
            renderError('Network error. Please try again.');
            /* Error case mein bhi popup ── */
            setTimeout(function() { window.waOpenPopup(); }, 5000);
        });
    });

})();