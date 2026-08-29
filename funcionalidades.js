const sheetCsvUrl = "productos.csv";

function parseCSV(text) {
    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let index = 0; index < text.length; index++) {
        const char = text[index];
        const next = text[index + 1];

        if (char === '"' && insideQuotes && next === '"') {
            value += '"';
            index++;
        } else if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === "," && !insideQuotes) {
            row.push(value.trim());
            value = "";
        } else if ((char === "\n" || char === "\r") && !insideQuotes) {
            if (char === "\r" && next === "\n") index++;
            row.push(value.trim());
            if (row.some(cell => cell !== "")) rows.push(row);
            row = [];
            value = "";
        } else {
            value += char;
        }
    }

    row.push(value.trim());
    if (rows.length === 0) return [];

    const headers = rows[0].map(h => h.trim());
    return rows.slice(1).map(cols => Object.fromEntries(headers.map((h, i) => [h, cols[i] || ""])));
}

function formatPrice(value) {
    const num = Number(String(value ?? "").trim());
    if (!num || !Number.isFinite(num) || num < 0) return "Consultar precio";
    return `$${num.toLocaleString("es-CO")}`;
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "card-product";

    const img = document.createElement("img");
    img.src = product.image || "images/cloud-upload-signal.svg";
    img.alt = product.name || "Alfombra";
    img.loading = "lazy";

    const details = document.createElement("div");

    // Se crean los elementos individualmente para evitar
    // interpretar como HTML los datos provenientes del CSV.
    const title = document.createElement("h3");
    title.className = "title-product";
    title.textContent = product.name || "";

    const description = document.createElement("p");
    description.className = "description-product";
    description.textContent = product.description || "";

    const dimensions = document.createElement("p");
    dimensions.className = "dimensions";
    dimensions.textContent = product.dimensions || "";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(product.price);

    details.append(title, description, dimensions, price);

    const link = document.createElement("a");
    link.className = "product-whatsapp";
    link.href = `https://wa.me/573209162439?text=${encodeURIComponent(
        `Quiero esta alfombra: ${product.name}. Descripción: ${product.description}. Medidas: ${product.dimensions}. Precio: ${formatPrice(product.price)}.`
    )}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "WhatsApp";
    details.append(link);

    card.append(img, details);
    return card;
}

async function loadProducts() { 
    const container = document.querySelector(".products"); 
    if (!container) return; 

    try { 
        const res = await fetch(`${sheetCsvUrl}?v=${Date.now()}`, { 
            cache: "no-store" 
        }); 

        if (!res.ok) throw new Error(`Error: ${res.status}`); 

        const data = parseCSV(await res.text()); 

        if (!data.length) throw new Error("Catálogo vacío"); 

        const limit = container.dataset.limit;

        const products = limit
            ? data.slice(0, Number(limit))
            : data;

        const fragment = document.createDocumentFragment(); 

        products.forEach(p => {
            fragment.append(createProductCard(p));
        });

        container.replaceChildren(fragment); 

    } catch (e) { 
        console.error(e); 
    } 
}

function setupMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".navbar-mobile");
    if (!toggle || !nav) return;

    const close = () => toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", !open);
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
    document.addEventListener("click", e => {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) close();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") close();
    });
}

function setupBenefitsSlider() {
    const slider = document.querySelector(".benefits");
    const dots = document.querySelectorAll(".benefits-dots button");
    if (!slider || !dots.length) return;

    const update = () => {
        const idx = Math.round(slider.scrollLeft / slider.clientWidth);
        dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    dots.forEach((d, i) => d.addEventListener("click", () => slider.scrollTo({
        left: i * slider.clientWidth,
        behavior: "smooth"
    })));
    slider.addEventListener("scroll", update, { passive: true });
}

function setupFooter() {
    document.querySelectorAll(".footer-title").forEach(title => {
        const links = title.nextElementSibling;
        if (!links) return;
        title.addEventListener("click", () => {
            const open = title.getAttribute("aria-expanded") === "true";
            title.setAttribute("aria-expanded", !open);
            links.classList.toggle("is-open", !open);
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupMenu();
    setupBenefitsSlider();
    setupFooter();
    loadProducts();
});