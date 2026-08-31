(function () {
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const boot = $("#boot");
  const start = () => boot && boot.classList.add("is-done");
  window.addEventListener("load", () => setTimeout(start, 900));
  setTimeout(start, 2400);

  const nav = $(".nav");
  const toggle = $("#navToggle");
  const menu = $("#menu");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu?.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });

  const cursor = $(".cursor");
  if (cursor && matchMedia("(pointer: fine)").matches) {
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
      },
      { passive: true },
    );
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("pointerover", (e) => {
      const hot = e.target.closest("a, button, .env, .row");
      cursor.classList.toggle("is-hot", Boolean(hot));
    });
  }

  $$(".env-face").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".env");
      const open = !card.classList.contains("is-open");
      $$(".env.is-open").forEach((el) => {
        if (el !== card) {
          el.classList.remove("is-open");
          el.querySelector(".env-face")?.setAttribute("aria-expanded", "false");
        }
      });
      card.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  const KEY = "konvert-cart";
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  };
  const write = (items) => localStorage.setItem(KEY, JSON.stringify(items));

  const cartBtn = $("#cartBtn");
  const drawer = $("#drawer");
  const cartList = $("#cartList");
  const cartEmpty = $("#cartEmpty");
  const cartCount = $("#cartCount");
  const cartTotal = $("#cartTotal");
  const toast = $("#toast");

  const money = (n) => `${n} Br`;

  const render = () => {
    const items = read();
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);
    cartCount.textContent = String(count);
    cartTotal.textContent = money(total);
    cartList.innerHTML = "";
    cartEmpty.hidden = items.length > 0;
    items.forEach((item, idx) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${item.name} × ${item.qty}</span><b>${money(item.price * item.qty)}</b>`;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.setAttribute("aria-label", "убрать");
      rm.textContent = "×";
      rm.addEventListener("click", () => {
        const next = read().filter((_, i) => i !== idx);
        write(next);
        render();
      });
      li.appendChild(rm);
      cartList.appendChild(li);
    });
  };

  const ping = (msg) => {
    toast.hidden = false;
    toast.textContent = msg;
    clearTimeout(ping.t);
    ping.t = setTimeout(() => {
      toast.hidden = true;
    }, 1600);
  };

  const add = (id, name, price) => {
    const items = read();
    const found = items.find((i) => i.id === id);
    if (found) found.qty += 1;
    else items.push({ id, name, price: Number(price), qty: 1 });
    write(items);
    render();
    ping("запечатано · " + name);
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    const host = btn.closest("[data-id]");
    if (!host) return;
    add(host.dataset.id, host.dataset.name, host.dataset.price);
  });

  const openCart = (open) => {
    drawer.hidden = !open;
    cartBtn.setAttribute("aria-expanded", String(open));
  };
  cartBtn?.addEventListener("click", () => openCart(drawer.hidden));
  $("#cartClose")?.addEventListener("click", () => openCart(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) openCart(false);
  });
  $("#cartSeal")?.addEventListener("click", () => {
    if (!read().length) {
      ping("конверт пуст");
      return;
    }
    write([]);
    render();
    openCart(false);
    ping("заказ запечатан. ждите звонка");
  });
  render();

  const form = $("#bookForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    localStorage.setItem("konvert-book", JSON.stringify(data));
    $("#formOk").hidden = false;
    form.reset();
    ping("бронь запечатана");
  });

  let buffer = "";
  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.length !== 1) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-8);
    if (buffer.includes("печать") || buffer.includes("smola") || buffer.includes("смола")) {
      const secret = $("#secretEnv");
      if (secret && secret.hidden) {
        secret.hidden = false;
        secret.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        ping("гриф снят · «смола»");
      }
    }
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("is-in");
        });
      },
      { threshold: 0.16 },
    );
    $$(".row, .side-card, .visit-card, .letter, .mani-copy, .mani-shot").forEach((el) => {
      el.classList.add("will-in");
      io.observe(el);
    });
  }
})();
