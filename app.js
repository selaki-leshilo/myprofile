 document.getElementById("year").textContent = new Date().getFullYear();

    /* ===== WORKING EMAIL CONTACT FORM ===== */
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");
    const btnIcon = document.getElementById("btnIcon");
    const btnText = document.getElementById("btnText");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();

      // UI: Loading State
      submitBtn.disabled = true;
      btnIcon.className = "fa-solid fa-spinner fa-spin";
      btnText.textContent = "Sending...";
      formStatus.className = "form-status";
      formStatus.style.display = "none";

      const formData = new FormData(contactForm);

      // Submit via FormSubmit AJAX endpoint
      fetch("https://formsubmit.co/ajax/selaki198@gmail.com", {
        method: "POST",
        headers: { 
          'Accept': 'application/json'
        },
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        // UI: Success State
        submitBtn.disabled = false;
        btnIcon.className = "fa-solid fa-check";
        btnText.textContent = "Sent!";
        formStatus.className = "form-status success";
        formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message sent successfully! Selaki will get back to you soon.';
        contactForm.reset();

        // Reset button after 4 seconds
        setTimeout(() => {
          btnIcon.className = "fa-solid fa-paper-plane";
          btnText.textContent = "Send message";
          formStatus.style.display = "none";
        }, 4000);
      })
      .catch(error => {
        // UI: Error State
        submitBtn.disabled = false;
        btnIcon.className = "fa-solid fa-triangle-exclamation";
        btnText.textContent = "Try again";
        formStatus.className = "form-status error";
        formStatus.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Something went wrong. Please check your connection.';
      });
    });

    /* ===== MUSIC ===== */
    var audio = document.getElementById("bgMusic");
    var musicWidget = document.getElementById("musicWidget");
    var musicText = document.getElementById("musicText");
    var isMusicStarted = false;

    audio.volume = 0.2;

    function playAudio() {
      audio.play().then(function() {
        musicWidget.classList.add("playing");
        musicText.textContent = "Playing";
        isMusicStarted = true;
      }).catch(function() {
        musicWidget.classList.remove("playing");
        musicText.textContent = "Tap to play";
      });
    }

    function pauseAudio() {
      audio.pause();
      musicWidget.classList.remove("playing");
      musicText.textContent = "Paused";
    }

    musicWidget.addEventListener("click", function() {
      if (audio.paused) { playAudio(); }
      else { pauseAudio(); }
    });

    playAudio();

    function unlockAudio() {
      if (!isMusicStarted) { playAudio(); }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("scroll", unlockAudio);
    }

    window.addEventListener("click", unlockAudio, { once: true });
    window.addEventListener("touchstart", unlockAudio, { once: true });
    window.addEventListener("scroll", unlockAudio, { once: true });

    /* ===== TYPING ===== */
    var phrases = ["Circuit designer.", "Embedded developer.", "Signal enthusiast.", "Problem solver."];
    var pi = 0, ci = 0, isDel = false;
    var te = document.getElementById("typingText");

    function typeLoop() {
      var w = phrases[pi];
      if (isDel) { te.textContent = w.substring(0, ci); ci--; }
      else { te.textContent = w.substring(0, ci); ci++; }
      var sp = isDel ? 35 : 70;
      if (!isDel && ci > w.length) { sp = 2000; isDel = true; }
      if (isDel && ci < 0) { isDel = false; pi = (pi + 1) % phrases.length; ci = 0; sp = 400; }
      setTimeout(typeLoop, sp);
    }
    typeLoop();

    /* ===== MENU ===== */
    var ham = document.getElementById("hamburger");
    var nls = document.getElementById("navLinks");
    var ovr = document.getElementById("navOverlay");

    function togMenu() {
      ham.classList.toggle("active");
      nls.classList.toggle("open");
      ovr.classList.toggle("active");
      document.body.style.overflow = nls.classList.contains("open") ? "hidden" : "";
    }

    function clsMenu() {
      ham.classList.remove("active");
      nls.classList.remove("open");
      ovr.classList.remove("active");
      document.body.style.overflow = "";
    }

    ham.addEventListener("click", togMenu);
    ovr.addEventListener("click", clsMenu);

    var nAs = nls.querySelectorAll("a");
    for (var i = 0; i < nAs.length; i++) { nAs[i].addEventListener("click", clsMenu); }

    /* ===== SCROLL ===== */
    window.addEventListener("scroll", function() {
      var n = document.getElementById("navbar");
      var s = document.getElementById("scrollTop");
      if (window.scrollY > 50) { n.classList.add("scrolled"); } else { n.classList.remove("scrolled"); }
      if (window.scrollY > 400) { s.classList.add("visible"); } else { s.classList.remove("visible"); }
    });

    document.getElementById("scrollTop").addEventListener("click", function() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ===== REVEAL ===== */
    var rEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    var obs = new IntersectionObserver(function(entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("active");

          var bars = entries[j].target.querySelectorAll(".skill-bar-fill");
          for (var b = 0; b < bars.length; b++) {
            bars[b].style.width = bars[b].getAttribute("data-width");
          }

          var ctr = entries[j].target.querySelector(".stat-number");
          if (ctr && !ctr.getAttribute("data-counted")) {
            ctr.setAttribute("data-counted", "true");
            var tgt = parseInt(ctr.getAttribute("data-target"));
            var cur = 0;
            var stp = Math.ceil(tgt / 25);
            var iv = setInterval(function(el, t) {
              return function() {
                cur = cur + stp;
                if (cur >= t) { cur = t; clearInterval(iv); }
                el.innerHTML = cur + '<span class="stat-accent">+</span>';
              };
            }(ctr, tgt), 50);
          }
        }
      }
    }, { threshold: 0.1 });

    for (var k = 0; k < rEls.length; k++) { obs.observe(rEls[k]); }

    /* ===== MOBILE CONTACT SWAP ===== */
    function handleMobileContact() {
      var w = window.innerWidth;
      var cl = document.querySelector(".contact-left");
      var items = cl.querySelectorAll(".contact-item");

      if (w <= 768 && !document.querySelector(".contact-items-row")) {
        var row = document.createElement("div");
        row.className = "contact-items-row";
        for (var m = 0; m < items.length; m++) {
          var ic = items[m].querySelector(".contact-icon");
          var mt = items[m].querySelector(".contact-meta");
          var st = mt.querySelector("strong");
          var sb = mt.querySelector(".contact-meta-sub");
          var card = document.createElement("div");
          card.className = "contact-item-compact";
          card.innerHTML = '<div class="c-icon">' + ic.innerHTML + '</div><strong>' + st.textContent + '</strong><div class="c-val">' + sb.textContent + '</div>';
          row.appendChild(card);
          items[m].style.display = "none";
        }
        cl.appendChild(row);
      } else if (w > 768) {
        var er = document.querySelector(".contact-items-row");
        if (er) { er.remove(); }
        for (var n = 0; n < items.length; n++) { items[n].style.display = ""; }
      }
    }

    handleMobileContact();
    window.addEventListener("resize", handleMobileContact);

    /* ===== MOBILE NAV LABEL ===== */
    var ml = document.querySelector(".mobile-nav-label");
    function toggleLabel() {
      if (ml) { ml.style.display = window.innerWidth <= 768 ? "block" : "none"; }
    }
    toggleLabel();
    window.addEventListener("resize", toggleLabel);