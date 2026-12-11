// Trang Private AI Hub: hiện dần khi cuộn, đồng hồ chi phí, tab 3 trụ cột, lộ trình, video có chương, form đăng ký (mở email soạn sẵn).
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onView(el, fn, th) {
    if (!el) return;
    if (reduce) {
      fn();
      return;
    }
    new IntersectionObserver(
      function (es, o) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            fn();
            o.disconnect();
          }
        });
      },
      { threshold: th || 0.3 }
    ).observe(el);
  }

  document.querySelectorAll('.reveal').forEach(function (el) {
    onView(
      el,
      function () {
        el.classList.add('in');
      },
      0.15
    );
  });

  /* cost meter */
  onView(
    document.getElementById('stack'),
    function () {
      var bar = document.getElementById('capBar'),
        txt = document.getElementById('capTxt'),
        target = 640000,
        cap = 1000000;
      bar.style.width = (target / cap) * 100 + '%';
      if (reduce) {
        txt.textContent = '640.000đ / trần 1.000.000đ';
        return;
      }
      var s = performance.now();
      (function f(n) {
        var p = Math.min(1, (n - s) / 1600),
          v = Math.round((target * (1 - Math.pow(1 - p, 3))) / 1000) * 1000;
        txt.textContent = v.toLocaleString('vi-VN') + 'đ / trần 1.000.000đ';
        if (p < 1) requestAnimationFrame(f);
      })(s);
    },
    0.4
  );

  /* tabs */
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function sel(t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      sel(t);
    });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? tabs[(i + 1) % 3] : e.key === 'ArrowLeft' ? tabs[(i + 2) % 3] : null;
      if (n) {
        n.focus();
        sel(n);
      }
    });
  });

  /* roadmap */
  onView(
    document.getElementById('road'),
    function () {
      document.getElementById('road').classList.add('on');
    },
    0.35
  );

  /* package buttons prefill */
  document.querySelectorAll('[data-pkg]').forEach(function (a) {
    a.addEventListener('click', function () {
      document.getElementById('goi').value = a.dataset.pkg;
    });
  });

  /* demo video chapters */
  (function () {
    var last = -1,
      v = document.getElementById('eng'),
      pb = document.getElementById('engPlay'),
      btns = [].slice.call(document.querySelectorAll('#chap button')),
      ts = btns.map(function (b) {
        return +b.dataset.t;
      });
    function play() {
      pb.hidden = true;
      v.play().catch(function () {});
    }
    pb.addEventListener('click', play);
    v.addEventListener('play', function () {
      pb.hidden = true;
    });
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        v.currentTime = +b.dataset.t;
        play();
      });
    });
    v.addEventListener('timeupdate', function () {
      var t = v.currentTime,
        dur = v.duration || 192,
        i = 0;
      for (var k = 0; k < ts.length; k++) if (t >= ts[k]) i = k;
      var end = i + 1 < ts.length ? ts[i + 1] : dur;
      btns.forEach(function (b, k) {
        b.setAttribute('aria-current', k === i ? 'true' : 'false');
        b.style.setProperty('--p', k < i ? 1 : k === i ? Math.min(1, (t - ts[i]) / (end - ts[i])) : 0);
      });
      if (i !== last) {
        last = i;
        var ol = document.getElementById('chap');
        if (ol.scrollWidth > ol.clientWidth) {
          ol.scrollTo({ left: btns[i].parentNode.offsetLeft - ol.offsetLeft, behavior: 'smooth' });
        }
      }
    });
  })();

  /* form: no server yet, open email with filled content */
  var form = document.getElementById('lead'),
    msg = document.getElementById('msg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    if (!f.ten.value.trim() || !f.sdt.value.trim()) {
      msg.hidden = false;
      msg.textContent = 'Anh chị điền giúp họ tên và số điện thoại để đội ngũ liên hệ lại.';
      (f.ten.value.trim() ? f.sdt : f.ten).focus();
      return;
    }
    var body =
      'Họ tên: ' +
      f.ten.value +
      '\nSĐT/Zalo: ' +
      f.sdt.value +
      '\nDoanh nghiệp: ' +
      f.cty.value +
      '\nQuy mô: ' +
      f.quymo.value +
      '\nGói quan tâm: ' +
      f.goi.value +
      '\nViệc muốn AI giải quyết: ' +
      f.baitoan.value;
    window.location.href =
      'mailto:firstcomdigital@gmail.com?subject=' +
      encodeURIComponent('Đăng ký khảo sát Private AI Hub: ' + f.ten.value) +
      '&body=' +
      encodeURIComponent(body);
    msg.hidden = false;
    msg.textContent =
      'Email đã soạn sẵn trong ứng dụng email của anh chị, bấm Gửi là xong. Nếu không thấy email mở ra, gọi 0937 473 976.';
  });
})();
