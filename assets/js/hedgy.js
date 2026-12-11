// Trang Trợ lý Hedgy: hội thoại mẫu tự chạy trong điện thoại, 7 tab video demo.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICON = {
    'file-text': ['M6 3h8l4 4v14H6z', 'M14 3v4h4', 'M9 12h6', 'M9 16h6'],
    chart: ['M3 20h18', 'M7 20v-6', 'M12 20V8', 'M17 20v-9'],
    users: [
      'M16 19v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V19',
      'M9.5 9.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
      'M21 19v-1.5a4 4 0 0 0-3-3.87',
      'M16.5 2.75a3.5 3.5 0 0 1 0 6.78'
    ],
    calculator: [
      'M5 3h14v18H5z',
      'M8 7h8v3H8z',
      'M8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01'
    ],
    bolt: ['M13 2 4 14h7l-1 8 9-12h-7l1-8z'],
    database: [
      'M12 7.5c4.42 0 8-1.23 8-2.75S16.42 2 12 2 4 3.23 4 4.75 7.58 7.5 12 7.5z',
      'M20 4.75v14.5C20 20.77 16.42 22 12 22s-8-1.23-8-2.75V4.75',
      'M20 12c0 1.52-3.58 2.75-8 2.75S4 13.52 4 12'
    ],
    chat: ['M4 5h16v11H9.5L5 19.5V16H4z'],
    user: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M4.5 21a7.5 7.5 0 0 1 15 0']
  };
  function icon(n) {
    return (
      '<svg class="ic" viewBox="0 0 24 24">' +
      (ICON[n] || [])
        .map(function (d) {
          return '<path d="' + d + '"/>';
        })
        .join('') +
      '</svg>'
    );
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function rich(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  /* Màu chữ sáng hơn cho cùng một màu khi nằm trên nền tối. */
  function light(hex) {
    var n = parseInt(hex.slice(1), 16),
      r = n >> 16,
      g = (n >> 8) & 255,
      b = n & 255,
      m = function (c) {
        return Math.round(c + (255 - c) * 0.45);
      };
    return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')';
  }

  /* ---------- Hội thoại tự chạy trong điện thoại (giống khối BaseChatHero của Hedgy) ---------- */
  var BOT = 'An Phát Bot';
  var SCENARIOS = [
    {
      label: 'Báo giá',
      icon: 'file-text',
      color: '#B9552F',
      time: '09:41',
      image: '../assets/img/hedgy/hero-bao-gia.png',
      script:
        '> /baogia Anh Minh cần 10 ghế AP-G05, 1 bàn họp AP-H240, 1 sofa da, giao Quận 7\n< Đang lập báo giá, khoảng 20 giây.\n< [file] bao-gia-anh-minh.xlsx | 8,8 KB\n**Báo giá cho Anh Minh**\n3 dòng, 1 dòng chưa có giá\nTổng cộng (gồm VAT): 56.760.000 đ\n< Sofa da chưa có trong bảng giá. Anh/chị hỏi lại khách cần loại mấy chỗ, chất liệu gì nhé.'
    },
    {
      label: 'Báo cáo',
      icon: 'chart',
      color: '#16606A',
      time: '08:00',
      image: '',
      script:
        '< **Báo cáo bán hàng tuần 24/11 – 30/11**\nDoanh thu: 174.900.000 đ (−31,7%)\nSố đơn: 19 (−45,7%)\nGiá trị TB mỗi đơn: 9.205.263 đ (+25,7%)\nBán chạy nhất: Bàn làm việc AP-B140\n< **Việc nên làm:** số đơn giảm mạnh dù mỗi đơn lớn hơn. Xem lại khuyến mãi cho 5 sản phẩm bán chạy tuần trước.'
    },
    {
      label: 'Lọc CV',
      icon: 'users',
      color: '#4D7C0F',
      time: '10:15',
      image: '../assets/img/hedgy/hero-cv.png',
      script:
        '> [file] CV_NguyenHoangPhuc.pdf | 186 KB\n/cv\n< **Nguyễn Hoàng Phúc · 90/100 · Nên phỏng vấn**\nKhớp: 6,5 năm bán nội thất, khoảng 35 dự án văn phòng B2B\nCòn thiếu: CV chưa nói rõ lập báo giá Excel đến đâu\nĐã thêm vào danh sách, xếp thứ 1/3.\n< [file] sang-loc-ung-vien-20261204.xlsx | 9 KB'
    },
    {
      label: 'Kiểm hoá đơn',
      icon: 'calculator',
      color: '#8A5A44',
      time: '14:02',
      image: '../assets/img/hedgy/hero-hoa-don.png',
      script:
        '> [file] hd-08-dien-lanh.jpg | 1,4 MB\n/hoadon\n< **Hoá đơn 00000561 · 5.785.000 đ**\n⚠️ Tiền hàng + thuế = 4.785.000 đ, lệch 1.000.000 đ so với tổng ghi trên hoá đơn.\nNên hỏi lại nhà cung cấp trước khi thanh toán.\n< [file] bang-ke-hoa-don-00000561.xlsx | 8 KB'
    }
  ];
  function parse(script) {
    var out = [];
    script.split('\n').forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      var a = line[0];
      if (a !== '>' && a !== '<') {
        var last = out[out.length - 1];
        if (last) last.text = last.text ? last.text + '\n' + line : line;
        return;
      }
      var body = line.slice(1).trim(),
        f = body.match(/^\[file\]\s*([^|]+?)\s*(?:\|\s*(.+))?$/i);
      out.push(
        f ? { out: a === '>', text: '', file: { name: f[1], size: f[2] || '' } } : { out: a === '>', text: body }
      );
    });
    return out;
  }
  var TYPING_TEXT = 1100,
    TYPING_FILE = 1700,
    GAP = 650,
    HOLD = 5200;
  var demo = document.getElementById('chat-demo'),
    msgs = demo.querySelector('.msgs'),
    sub = demo.querySelector('.sub'),
    clock = demo.querySelector('.clock'),
    result = demo.querySelector('.result'),
    resultImg = result.querySelector('img'),
    tabsEl = demo.querySelector('.tabs'),
    timers = [],
    active = 0,
    manual = false;
  var CHECK =
    '<svg viewBox="0 0 18 10" width="16" height="10" aria-hidden="true"><path d="M1 5.5 3.8 8.3 10 1.7M7.2 8.3 13.5 1.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function bubble(m, time) {
    var stamp = '<span class="stamp">' + time + (m.out ? CHECK : '') + '</span>';
    var h =
      '<div class="row' +
      (m.out ? ' out' : '') +
      '">' +
      (m.out ? '' : '<span class="bot-ava" aria-hidden="true">' + BOT[0] + '</span>') +
      '<div class="bubble">';
    if (!m.out) h += '<p class="who">' + BOT + '</p>';
    if (m.file)
      h +=
        '<div class="file"><i>' +
        icon('file-text') +
        '</i><span><b>' +
        esc(m.file.name) +
        '</b><small>' +
        esc(m.file.size) +
        '</small></span></div>';
    h += m.text ? '<p>' + rich(m.text) + stamp + '</p>' : '<p style="text-align:right">' + stamp + '</p>';
    return h + '</div></div>';
  }
  function setTyping(kind) {
    if (kind) {
      sub.innerHTML =
        BOT +
        ' ' +
        (kind === 'file' ? 'đang gửi tệp' : 'đang soạn tin') +
        '<span class="dots" aria-hidden="true"></span>';
      sub.classList.add('typing');
    } else {
      sub.textContent = '14 thành viên';
      sub.classList.remove('typing');
    }
  }
  function play(i) {
    timers.forEach(clearTimeout);
    timers = [];
    active = i;
    var sc = SCENARIOS[i],
      list = parse(sc.script),
      time = sc.time,
      lastBot = -1;
    list.forEach(function (m, k) {
      if (!m.out) lastBot = k;
    });
    msgs.innerHTML = '';
    setTyping(null);
    clock.textContent = time;
    result.classList.remove('on');
    if (sc.image) {
      resultImg.src = sc.image;
      result.style.visibility = '';
    } else result.style.visibility = 'hidden';
    [].forEach.call(tabsEl.children, function (t, k) {
      t.setAttribute('aria-selected', k === i ? 'true' : 'false');
      t.tabIndex = k === i ? 0 : -1;
    });
    function show(k) {
      msgs.insertAdjacentHTML('beforeend', bubble(list[k], time));
      if (k >= lastBot && sc.image) result.classList.add('on');
    }
    if (reduce) {
      list.forEach(function (m, k) {
        show(k);
      });
      return;
    }
    var at = 450;
    list.forEach(function (m, k) {
      if (!m.out) {
        var kind = m.file ? 'file' : 'text';
        timers.push(
          setTimeout(function () {
            setTyping(kind);
          }, at)
        );
        at += kind === 'file' ? TYPING_FILE : TYPING_TEXT + Math.min(m.text.length * 6, 900);
      }
      timers.push(
        setTimeout(function () {
          setTyping(null);
          show(k);
        }, at)
      );
      at += GAP;
    });
    if (!manual)
      timers.push(
        setTimeout(function () {
          play((active + 1) % SCENARIOS.length);
        }, at + HOLD)
      );
  }
  SCENARIOS.forEach(function (sc, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'chat-demo-panel');
    b.style.setProperty('--c', sc.color);
    b.innerHTML = icon(sc.icon) + esc(sc.label);
    b.addEventListener('click', function () {
      manual = true;
      play(i);
    });
    tabsEl.appendChild(b);
  });
  play(0);

  /* ---------- Xem trợ lý làm việc: 7 tab, mỗi tab một video ---------- */
  var CASES = [
    {
      label: 'Báo giá',
      icon: 'bolt',
      color: '#B9552F',
      title: 'Báo giá trong một tin nhắn',
      video: 'v1-bao-gia',
      rows: 'Bạn làm | Gõ /baogia cho bot Telegram của công ty, kèm yêu cầu của khách: gõ chữ, gửi file hay ảnh chụp đều được.\nBạn nhận | File báo giá Excel theo mẫu của bạn: từng dòng hàng, đơn giá lấy đúng từ bảng giá, thành tiền, VAT, tổng cộng. Món chưa có trong bảng giá được ghi "chưa có giá" và hỏi lại, không tự đoán.\nCần chuẩn bị | Bảng giá hiện tại và mẫu báo giá có logo của bạn.\nThời gian | 15–21 giây từ lúc gửi đến lúc có file.'
    },
    {
      label: 'Báo cáo',
      icon: 'chart',
      color: '#16606A',
      title: 'Báo cáo tự đến mỗi sáng',
      video: 'v2-bao-cao',
      rows: 'Bạn làm | Không cần làm gì.\nBạn nhận | Đúng giờ bạn chọn, nhóm Telegram nhận báo cáo: doanh thu, số đơn, giá trị đơn trung bình, 5 sản phẩm bán chạy, so với kỳ trước, kèm nhận xét và một việc nên làm. Tồn kho dưới mức, doanh thu tụt hay lâu không có đơn thì báo ngay trong giờ làm việc.\nCần chuẩn bị | Dữ liệu bán hàng trên Google Sheet hoặc phần mềm có cơ sở dữ liệu.\nThời gian | Báo cáo đến đúng giờ đã hẹn, mỗi ngày.'
    },
    {
      label: 'Hỏi số liệu',
      icon: 'database',
      color: '#3D6E9E',
      title: 'Hỏi số liệu, ai thấy phần người đó',
      video: 'v3-so-lieu',
      rows: 'Bạn làm | Hỏi trong Claude, ChatGPT hay Gemini bằng câu bình thường: "Doanh số tháng này theo từng nhân viên?"\nBạn nhận | Câu trả lời lấy từ dữ liệu khách hàng, đơn hàng, tồn kho của công ty. Giám đốc thấy số cả công ty; nhân viên kinh doanh hỏi cùng câu chỉ thấy số của mình. Số điện thoại khách được che, mọi lần tra cứu đều được ghi lại.\nCần chuẩn bị | Danh sách khách hàng, đơn hàng (nhập từ Excel được) và mỗi người một tài khoản. Trong ứng dụng AI đó chỉ cần thêm một đường kết nối (MCP) và đăng nhập.\nThời gian | Vài giây mỗi câu hỏi.'
    },
    {
      label: 'Chat website',
      icon: 'chat',
      color: '#2A8C99',
      title: 'Khung chat trả lời khách trên website',
      video: 'v4-chat-website',
      rows: 'Bạn làm | Dán một dòng mã vào website, hoặc bật một công tắc nếu website làm cùng chúng tôi.\nBạn nhận | Khách hỏi giá, chính sách, sản phẩm, trợ lý trả lời theo tài liệu của bạn; không có thông tin thì nói chưa có. Khách cần tư vấn thì để lại tên và số điện thoại.\nCần chuẩn bị | Tài liệu bạn vẫn gửi khách: bảng giá, chính sách, câu hỏi thường gặp.'
    },
    {
      label: 'Người thật',
      icon: 'user',
      color: '#B7791F',
      title: 'Khách cần người thật, bạn biết ngay',
      video: 'v7-nguoi-that',
      rows: 'Bạn làm | Không cần làm gì, chỉ cần một tài khoản Telegram để nhận tin.\nBạn nhận | Khách hỏi một việc đặc thù hoặc muốn gặp người, trợ lý không chối mà hẹn chuyên viên và xin số điện thoại hoặc Zalo. Ngay sau đó bạn nhận tin trên Telegram: khách là ai, cần gì, số để gọi lại.\nCần chuẩn bị | Người nhận tin (một người hoặc cả nhóm sale) và giờ bạn hẹn gọi lại khách.\nThời gian | Khoảng 10 giây từ lúc khách để lại số đến lúc tin tới Telegram.'
    },
    {
      label: 'Nhân sự',
      icon: 'users',
      color: '#4D7C0F',
      title: 'Lọc CV theo đúng JD của bạn',
      video: 'v5-nhan-su',
      rows: 'Bạn làm | Gửi JD một lần bằng /jd, rồi gửi từng CV bằng /cv: file PDF, Word hay ảnh chụp đều được.\nBạn nhận | Điểm phù hợp, điểm khớp và điểm còn thiếu so với JD, 3 câu hỏi phỏng vấn gợi ý; danh sách Excel tự xếp theo điểm. Xin nghỉ phép bằng /dexuat: người duyệt bấm Duyệt hoặc Từ chối ngay trong nhóm.\nCần chuẩn bị | JD của vị trí cần tuyển; quy chế nghỉ phép nếu muốn trợ lý trả lời câu hỏi của nhân viên.\nThời gian | Khoảng 20 giây mỗi CV.'
    },
    {
      label: 'Kế toán',
      icon: 'calculator',
      color: '#8A5A44',
      title: 'Kiểm hóa đơn, rà hợp đồng nhà cung cấp',
      video: 'v6-ke-toan',
      rows: 'Bạn làm | Chụp hóa đơn hoặc gửi file PDF, gõ /hoadon; gửi hợp đồng kèm /hopdong.\nBạn nhận | Bảng kê Excel của hóa đơn; cảnh báo ngay khi tổng tiền lệch, tiền thuế sai thuế suất hay mã số thuế sai dạng. Với hợp đồng: tóm tắt, các điều khoản bất lợi và đề xuất sửa (bản rà soát tự động, không thay tư vấn pháp lý).\nCần chuẩn bị | Không cần gì thêm, gửi đúng chứng từ bạn đang nhận.\nThời gian | Khoảng 20–35 giây mỗi hóa đơn.'
    }
  ];
  var ucTabs = document.querySelector('.uc-tabs'),
    ucPanels = document.getElementById('uc-panels');
  CASES.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab';
    b.id = 'uc-tab-' + i;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'uc-' + i);
    b.style.setProperty('--c', c.color);
    b.style.setProperty('--cl', light(c.color));
    b.innerHTML = icon(c.icon) + esc(c.label);
    b.addEventListener('click', function () {
      selectCase(i);
    });
    ucTabs.appendChild(b);
    var rows = c.rows
      .split('\n')
      .map(function (r) {
        var p = r.split(' | ');
        return '<dt>' + esc(p[0]) + '</dt><dd>' + esc(p.slice(1).join(' | ')) + '</dd>';
      })
      .join('');
    var d = document.createElement('div');
    d.className = 'uc';
    d.id = 'uc-' + i;
    d.setAttribute('role', 'tabpanel');
    d.setAttribute('aria-labelledby', 'uc-tab-' + i);
    d.style.setProperty('--cl', light(c.color));
    d.innerHTML =
      '<div><h3>' +
      esc(c.title) +
      '</h3><dl>' +
      rows +
      '</dl></div>' +
      '<video controls playsinline preload="none" poster="../assets/img/hedgy/' +
      c.video +
      '.jpg" src="../assets/video/hedgy/' +
      c.video +
      '.mp4" aria-label="Video: ' +
      esc(c.title) +
      '"></video>';
    ucPanels.appendChild(d);
  });
  function selectCase(i) {
    [].forEach.call(ucTabs.children, function (t, k) {
      t.setAttribute('aria-selected', k === i ? 'true' : 'false');
      t.tabIndex = k === i ? 0 : -1;
    });
    [].forEach.call(ucPanels.children, function (p, k) {
      p.hidden = k !== i;
      if (k !== i) p.querySelector('video').pause();
    });
  }
  selectCase(0);

  /* Mũi tên trái / phải chuyển tab trong cả hai dải tab. */
  [tabsEl, ucTabs].forEach(function (list) {
    list.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var tabs = [].slice.call(list.children),
        i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      n.focus();
      n.click();
      e.preventDefault();
    });
  });

  /* Khung chat thật với Hedgy. Bot phải cho phép origin của trang này (tab Nhúng của bot). */
})();
