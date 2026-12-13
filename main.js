(() => {
  "use strict";

  // 1. Theme toggle (light default, respects saved preference)
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  const applyTheme = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  };

  const savedTheme = localStorage.getItem("pt-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("pt-theme", next);
    });
  }

  // 2. Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 3. Copy email button
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "contato@pablotroli.com";
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.textContent;
        copyBtn.textContent = "E-mail copiado";
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 4. Recent posts from blog.pablotroli.com RSS (safe DOM rendering)
  const postsContainer = document.getElementById("recent-posts");
  if (!postsContainer) return;

  const stripHtmlToText = (raw) => {
    if (!raw) return "";
    const normalized = raw
      .replace(/&amp;lt;/g, "<")
      .replace(/&amp;gt;/g, ">")
      .replace(/&amp;#x27;/g, "'")
      .replace(/&amp;#x22;/g, '"')
      .replace(/&amp;#34;/g, '"')
      .replace(/&amp;#x2F;/g, "/");
    const doc = new DOMParser().parseFromString(normalized, "text/html");
    const p = doc.querySelector("p");
    const text = (p ? p.textContent : doc.body.textContent || "").trim();
    const words = text.split(/\s+/).filter(Boolean);
    return words.length > 24 ? `${words.slice(0, 24).join(" ")}…` : text;
  };

  fetch("https://blog.pablotroli.com/index.xml")
    .then((res) => {
      if (!res.ok) throw new Error("RSS fetch failed");
      return res.text();
    })
    .then((xmlText) => {
      const xml = new DOMParser().parseFromString(xmlText, "application/xml");
      if (xml.querySelector("parsererror")) return;

      const items = Array.from(xml.getElementsByTagName("item"))
        .filter((item) => {
          const linkEl = item.getElementsByTagName("link")[0];
          return linkEl && linkEl.textContent.includes("/posts/");
        })
        .slice(0, 3);

      if (items.length === 0) return;

      const fragment = document.createDocumentFragment();
      items.forEach((item) => {
        const title = item.getElementsByTagName("title")[0]?.textContent?.trim() || "";
        const rawLink = item.getElementsByTagName("link")[0]?.textContent?.trim() || "https://blog.pablotroli.com";
        const link = rawLink.replace("trolismind.vercel.app", "blog.pablotroli.com");
        const pubDateRaw = item.getElementsByTagName("pubDate")[0]?.textContent;
        const formattedDate = pubDateRaw
          ? new Date(pubDateRaw).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : "";
        const rawDesc = item.getElementsByTagName("description")[0]?.textContent || "";
        const description = stripHtmlToText(rawDesc);

        const card = document.createElement("a");
        card.className = "post-card";
        card.href = link;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        const dateEl = document.createElement("span");
        dateEl.className = "post-date";
        dateEl.textContent = formattedDate;

        const titleEl = document.createElement("h3");
        titleEl.textContent = title;

        const descEl = document.createElement("p");
        descEl.textContent = description;

        const ctaEl = document.createElement("span");
        ctaEl.className = "post-cta";
        ctaEl.textContent = "Ler artigo ↗";

        card.append(dateEl, titleEl, descEl, ctaEl);
        fragment.appendChild(card);
      });

      postsContainer.replaceChildren(fragment);
    })
    .catch(() => {
      // Static fallback cards remain visible
    });
})();
