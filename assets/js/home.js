// Trang chính A1demy: slider đầu trang, bảng agent, sơ đồ bộ phận, bảng xếp hạng quảng cáo, biểu đồ dự báo, thư viện ảnh.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* hero slider */
  (function () {
    var hero = document.getElementById('hero'),
      slides = [].slice.call(hero.querySelectorAll('.slide')),
      dots = [].slice.call(hero.querySelectorAll('.dot-btn')),
      cur = 0,
      el = 0,
      last = performance.now(),
      hover = false,
      focus = false,
      userStop = reduce;
    function dur(s) {
      return s.querySelector('video') ? 15000 : 7000;
    }
    function go(i, user) {
      cur = (i + slides.length) % slides.length;
      el = 0;
      slides.forEach(function (s, k) {
        var on = k === cur;
        s.classList.toggle('on', on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
        s.inert = !on;
        var v = s.querySelector('video');
        if (v) {
          if (on && !reduce) {
            v.play().catch(function () {});
          } else v.pause();
        }
      });
      dots.forEach(function (d, k) {
        d.setAttribute('aria-current', k === cur ? 'true' : 'false');
        d.style.setProperty('--p', 0);
        d.setAttribute('aria-label', 'Slide ' + (k + 1) + ': ' + d.textContent);
      });
      if (user) userStop = reduce;
    }
    function frame(now) {
      var dt = now - last;
      last = now;
      if (!userStop && !hover && !focus && !document.hidden) {
        el += dt;
        var D = dur(slides[cur]);
        dots[cur].style.setProperty('--p', Math.min(1, el / D));
        if (el >= D) go(cur + 1);
      }
      requestAnimationFrame(frame);
    }
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () {
        go(k, true);
      });
    });
    document.getElementById('hPrev').addEventListener('click', function () {
      go(cur - 1, true);
    });
    document.getElementById('hNext').addEventListener('click', function () {
      go(cur + 1, true);
    });
    hero.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') hover = true;
    });
    hero.addEventListener('pointerleave', function () {
      hover = false;
    });
    hero.addEventListener('focusin', function () {
      focus = true;
    });
    hero.addEventListener('focusout', function () {
      focus = false;
    });
    hero.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') go(cur + 1, true);
      if (e.key === 'ArrowLeft') go(cur - 1, true);
    });
    var sx = null;
    hero.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') sx = e.clientX;
    });
    hero.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), true);
    });
    go(0);
    requestAnimationFrame(frame);
  })();

  /* agent console */
  (function () {
    var L = [
      ['Agent quảng cáo', '3 chiến dịch dưới ngưỡng hòa vốn, đề xuất tắt', 'wait'],
      ['Agent kho', 'SKU váy linen M còn 4 ngày bán, đề xuất nhập 320 cái', 'wait'],
      ['Agent CSKH', 'Trả lời 46 tin nhắn trên sàn theo đúng chính sách', 'ok'],
      ['Agent kế toán', 'Khớp 1.284 hóa đơn với đơn hàng, 3 hóa đơn lệch', 'ok'],
      ['Agent nhân sự', 'Xếp ca tuần sau cho 3 cửa hàng, thiếu 1 ca tối thứ 7', 'wait'],
      ['Agent báo cáo', 'Gửi báo cáo tuần cho giám đốc: doanh thu, lãi thật, tồn kho', 'ok'],
      ['Agent bán hàng', 'Viết lại 12 trang sản phẩm Shopee theo từ khóa mới', 'ok'],
      ['Agent marketing', 'Tổng hợp 18 video đang lên trend, 5 ý tưởng kịch bản', 'ok'],
      ['Agent tài chính', 'Chi phí quảng cáo tuần này vượt trần 8%, báo quản lý', 'wait']
    ];
    var log = document.getElementById('log'),
      i = 0,
      done = 127,
      wait = 4,
      sD = document.getElementById('sDone'),
      sW = document.getElementById('sWait'),
      clock = document.getElementById('clock'),
      vis = false;
    function tick() {
      var d = new Date();
      clock.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ' hôm nay';
    }
    function add(type) {
      var e = L[i % L.length];
      i++;
      var li = document.createElement('li');
      li.innerHTML =
        '<span class="who">' +
        e[0] +
        '</span><span class="txt"></span><span class="st ' +
        e[2] +
        '">' +
        (e[2] == 'ok' ? 'Đã xong' : 'Chờ duyệt') +
        '</span>';
      log.insertBefore(li, log.firstChild);
      while (log.children.length > 5) log.removeChild(log.lastChild);
      var s = li.querySelector('.txt');
      if (type && !reduce) {
        var k = 0,
          cur = document.createElement('span');
        cur.className = 'caret';
        (function ty() {
          s.textContent = e[1].slice(0, k);
          if (k < e[1].length) {
            s.appendChild(cur);
            k += 2;
            setTimeout(ty, 22);
          }
        })();
      } else s.textContent = e[1];
      if (e[2] == 'ok') done++;
      else wait++;
      sD.textContent = done;
      sW.textContent = wait;
    }
    tick();
    setInterval(tick, 30000);
    for (var n = 0; n < 4; n++) add(false);
    if (!reduce)
      setInterval(function () {
        if (vis && !document.hidden) add(true);
      }, 2600);
    new IntersectionObserver(function (e) {
      vis = e[0].isIntersecting;
    }).observe(log);
  })();

  /* orbit */
  (function () {
    var D = [
      [
        'Marketing',
        'Biết chiến dịch nào lãi thật, nội dung nào nên làm tiếp.',
        [
          [
            'Soát hiệu quả quảng cáo',
            'Xếp hạng chiến dịch theo lãi thật, không chỉ ROAS',
            ['File quảng cáo', 'AI tính lãi', 'Đề xuất tắt, giữ, tăng', 'Quản lý duyệt']
          ],
          [
            'Bắt trend video',
            'Tổng hợp video đang lên, gợi ý kịch bản cho sản phẩm',
            ['Link video', 'AI phân tích', 'Ý tưởng kịch bản']
          ]
        ]
      ],
      [
        'Bán hàng',
        'Chọn đúng sản phẩm, bán đúng giá trên từng sàn.',
        [
          [
            'Chọn sản phẩm, tính lãi',
            'Lãi thật theo từng sàn, điểm hòa vốn, nên bán hay không',
            ['Giá vốn, phí sàn', 'AI tính', 'Kết luận']
          ],
          [
            'Viết trang sản phẩm',
            'Tiêu đề, mô tả, từ khóa cho Shopee, TikTok Shop',
            ['Thông tin sản phẩm', 'AI viết', 'Người duyệt đăng']
          ]
        ]
      ],
      [
        'Chăm sóc khách',
        'Trả lời nhanh, đúng chính sách, ca khó chuyển cho người.',
        [
          [
            'Soạn câu trả lời khách',
            'Nháp đúng giọng thương hiệu và chính sách đổi trả',
            ['Tin nhắn', 'AI soạn', 'Ca khó chuyển người']
          ],
          [
            'Xử lý đánh giá xấu',
            'Phân loại nguyên nhân, nháp phản hồi, việc cần sửa',
            ['Đánh giá 1–3 sao', 'AI phân loại', 'Người gửi']
          ]
        ]
      ],
      [
        'Nhân sự',
        'Xếp ca, tính lương, đào tạo người mới bớt việc tay.',
        [
          [
            'Xếp ca, tính lương thưởng',
            'Lịch ca tuần, bảng lương có diễn giải từng khoản',
            ['Chấm công, doanh số', 'AI tính', 'Kế toán duyệt']
          ],
          [
            'Đào tạo nhân viên mới',
            'Tóm tắt sản phẩm, câu hỏi kiểm tra, trợ lý hỏi đáp',
            ['Tài liệu sản phẩm', 'AI soạn bộ training']
          ]
        ]
      ],
      [
        'Tài chính',
        'Số liệu sạch cho kế toán, phát hiện lệch sớm.',
        [
          [
            'Khớp hóa đơn với sổ',
            'Đối chiếu từng hóa đơn với đơn hàng, danh sách lệch',
            ['Hóa đơn điện tử', 'AI đối chiếu', 'Kế toán kết luận']
          ],
          [
            'Chuẩn bị số cho kế toán',
            'Chuẩn hóa đơn sàn, phí, tiền thực nhận, đơn hoàn',
            ['File đối soát sàn', 'AI chuẩn hóa']
          ]
        ]
      ],
      [
        'Kho, hàng hóa',
        'Nhập đúng lượng, đúng lúc, xả hàng đúng thời điểm.',
        [
          [
            'Dự báo nhập hàng',
            'Số ngày bán còn lại, nên đặt bao nhiêu, khi nào',
            ['Lịch sử bán theo mã', 'AI dự báo', 'Quản lý duyệt nhập']
          ],
          [
            'Báo lô sắp hết hạn',
            'Lô cận hạn, lô không bán kịp, đề xuất combo, giảm giá',
            ['Danh sách lô', 'AI cảnh báo']
          ]
        ]
      ],
      [
        'Quản trị',
        'Lãnh đạo thấy cả công ty trên một màn hình mỗi tuần.',
        [
          [
            'Báo cáo tuần cho lãnh đạo',
            'Doanh thu, lãi thật sau phí, tồn kho, ba việc cần quyết',
            ['Số liệu các agent', 'AI tổng hợp', 'Báo cáo thứ Sáu']
          ],
          [
            'Báo động khi sắp lỗ',
            'Cảnh báo khi chi phí vượt trần, lợi nhuận dưới ngưỡng',
            ['Số liệu hằng ngày', 'AI theo dõi', 'Báo quản lý']
          ]
        ]
      ]
    ];
    var orbit = document.getElementById('orbit'),
      sp = document.getElementById('spokes'),
      panel = document.getElementById('dept'),
      btns = [],
      lines = [];
    D.forEach(function (d, i) {
      var ang = -Math.PI / 2 + (i * 2 * Math.PI) / D.length,
        cx = 50 + 38 * Math.cos(ang),
        cy = 50 + 38 * Math.sin(ang);
      var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      ln.setAttribute('x1', 50);
      ln.setAttribute('y1', 50);
      ln.setAttribute('x2', cx);
      ln.setAttribute('y2', cy);
      sp.appendChild(ln);
      lines.push(ln);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'node';
      b.textContent = d[0];
      b.style.left = cx + '%';
      b.style.top = cy + '%';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        show(i);
      });
      orbit.appendChild(b);
      btns.push(b);
    });
    function show(i) {
      btns.forEach(function (b, j) {
        b.setAttribute('aria-pressed', j === i);
      });
      lines.forEach(function (l, j) {
        l.classList.toggle('on', j === i);
      });
      var d = D[i];
      panel.innerHTML =
        '<h3>' +
        d[0] +
        '</h3><p class="lede">' +
        d[1] +
        '</p><div class="tools">' +
        d[2]
          .map(function (t) {
            return (
              '<div class="tool"><b>' +
              t[0] +
              '</b><span>' +
              t[1] +
              '</span><div class="flow">' +
              t[2]
                .map(function (f) {
                  return '<i' + (/duyệt|Người|Kế toán kết/.test(f) ? ' class="h"' : '') + '>' + f + '</i>';
                })
                .join('') +
              '</div></div>'
            );
          })
          .join('') +
        '</div>';
    }
    show(0);
  })();

  /* board */
  (function () {
    var data = [
      ['NV 01', 466, 12.6, 'A'],
      ['NV 07', 455, 12.0, 'B'],
      ['NV 12', 58, 0.9, 'D'],
      ['NV 02', 347, 11.6, 'A'],
      ['NV 09', 210, 3.1, 'D'],
      ['NV 04', 69, 6.9, 'A'],
      ['NV 08', 350, 23.4, 'B'],
      ['NV 11', 120, 4.0, 'C'],
      ['NV 10', 95, 1.2, 'D'],
      ['NV 06', 183, 20.4, 'A']
    ];
    var order = { A: 0, B: 1, C: 2, D: 3 },
      totals = { A: 6, B: 9, C: 5, D: 18 },
      rowsEl = document.getElementById('rows'),
      st = document.getElementById('status'),
      timers = [];
    function build() {
      rowsEl.innerHTML = '';
      data.forEach(function (d) {
        var r = document.createElement('div');
        r.className = 'row';
        r.dataset.final = d[3];
        r.innerHTML =
          '<span class="tag">' +
          d[3] +
          '</span><span class="who">' +
          d[0] +
          '</span><span class="num">' +
          d[1] +
          '$/ngày</span><span class="num">' +
          d[2].toFixed(1).replace('.', ',') +
          ' đơn</span>';
        rowsEl.appendChild(r);
      });
      document.querySelectorAll('[data-t]').forEach(function (b) {
        b.textContent = '0';
      });
    }
    function count() {
      document.querySelectorAll('[data-t]').forEach(function (b) {
        var T = totals[b.dataset.t];
        if (reduce) {
          b.textContent = T;
          return;
        }
        var s = performance.now();
        (function f(n) {
          var p = Math.min(1, (n - s) / 700);
          b.textContent = Math.round(T * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(f);
        })(s);
      });
    }
    function sort() {
      var rows = [].slice.call(rowsEl.children),
        f = rows.map(function (r) {
          return r.getBoundingClientRect().top;
        });
      rows
        .slice()
        .sort(function (a, b) {
          return order[a.dataset.g] - order[b.dataset.g];
        })
        .forEach(function (r) {
          rowsEl.appendChild(r);
        });
      if (reduce) return;
      rows.forEach(function (r, i) {
        var dy = f[i] - r.getBoundingClientRect().top;
        r.animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], {
          duration: 700,
          easing: 'cubic-bezier(.2,.8,.2,1)'
        });
      });
    }
    function run() {
      timers.forEach(clearTimeout);
      timers = [];
      build();
      var rows = [].slice.call(rowsEl.children);
      if (reduce) {
        rows.forEach(function (r) {
          r.dataset.g = r.dataset.final;
        });
        sort();
        count();
        st.textContent = 'Đã xếp hạng 38 người.';
        return;
      }
      st.textContent = 'AI đang đọc số liệu…';
      rows.forEach(function (r, i) {
        timers.push(
          setTimeout(
            function () {
              rows.forEach(function (x) {
                x.classList.remove('scan');
              });
              r.classList.add('scan');
              r.dataset.g = r.dataset.final;
            },
            400 + i * 230
          )
        );
      });
      timers.push(
        setTimeout(
          function () {
            rows.forEach(function (x) {
              x.classList.remove('scan');
            });
            st.textContent = 'Đang xếp lại theo hạng…';
            sort();
          },
          400 + rows.length * 230 + 300
        )
      );
      timers.push(
        setTimeout(
          function () {
            count();
            st.textContent = 'Xong. 18 trên 38 người nên cắt hoặc dừng.';
          },
          400 + rows.length * 230 + 1000
        )
      );
    }
    build();
    document.getElementById('replay').addEventListener('click', run);
    var go = false;
    new IntersectionObserver(
      function (e) {
        if (e[0].isIntersecting && !go) {
          go = true;
          run();
        }
      },
      { threshold: 0.4 }
    ).observe(rowsEl);
  })();

  /* forecast */
  (function () {
    var box = document.getElementById('chartBox');
    box.querySelectorAll('.draw').forEach(function (p) {
      p.style.setProperty('--len', Math.ceil(p.getTotalLength()));
    });
    if (reduce) {
      box.classList.add('drawn');
      return;
    }
    new IntersectionObserver(
      function (e) {
        if (e[0].isIntersecting) box.classList.add('drawn');
      },
      { threshold: 0.45 }
    ).observe(box);
  })();

  var hub = document.getElementById('hub');
  if (!reduce)
    new IntersectionObserver(
      function (e) {
        hub.classList.toggle('live', e[0].isIntersecting);
      },
      { threshold: 0.3 }
    ).observe(hub);

  var g = document.getElementById('gallery');
  function step(dir) {
    var card = g.querySelector('.prog');
    g.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' });
  }
  document.getElementById('gPrev').addEventListener('click', function () {
    step(-1);
  });
  document.getElementById('gNext').addEventListener('click', function () {
    step(1);
  });
})();
