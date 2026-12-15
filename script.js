const menu = {
    entradas: [
        { name: "Queso fundido", description: "Queso artesanal fundido con chorizo y tortillas.", price: 145, image: "queso-fundido.jpg" },
        { name: "Tuétanos a la parrilla", description: "Tuétanos rostizados con salsa de la casa.", price: 185, image: "tuetanos.jpg" },
        { name: "Chistorra al carbón", description: "Chistorra dorada al carbón con limón.", price: 165, image: "chistorra.jpg" },
        { name: "Champiñones al ajillo", description: "Champiñones salteados con ajo y hierbas.", price: 125, image: "champinones.jpg" },
        { name: "Provoleta asada", description: "Queso provolone a la parrilla con especias.", price: 155, image: "provoleta.jpg" }
    ],

    cortes: [
        { name: "Rib Eye", description: "Corte jugoso de gran marmoleo, a la parrilla.", price: 395, image: "rib-eye.jpg" },
        { name: "New York", description: "Corte clásico de textura firme y gran sabor.", price: 365, image: "new-york.jpg" },
        { name: "T-Bone", description: "Dos texturas en un solo corte excepcional.", price: 425, image: "t-bone.jpg" },
        { name: "Tomahawk", description: "Corte premium de gran tamaño, al carbón.", price: 895, image: "tomahawk.jpg" },
        { name: "Picaña", description: "Corte brasileño con una cubierta de grasa dorada.", price: 385, image: "picaña.jpg" },
        { name: "Arrachera premium", description: "Marinada de la casa, suave y llena de sabor.", price: 325, image: "arrachera.jpg" },
        { name: "Cowboy Steak", description: "Corte grueso con hueso, sellado a la parrilla.", price: 495, image: "cowboy.jpg" }
    ],

    especialidades: [
        { name: "Costillas BBQ", description: "Costillas de res con glaseado BBQ artesanal.", price: 345, image: "costillas-bbq.jpg" },
        { name: "Parrillada Brasa & Roble", description: "Selección de carnes para compartir.", price: 595, image: "parrillada.jpg" },
        { name: "Brochetas de res", description: "Res marinada con vegetales al carbón.", price: 285, image: "brochetas.jpg" },
        { name: "Angus de la casa", description: "Hamburguesa Angus con queso y cebolla caramelizada.", price: 245, image: "angus.jpg" }
    ],

    guarniciones: [
        { name: "Papas a la francesa", description: "Crujientes, doradas y recién preparadas.", price: 75, image: "papas-francesas.jpg" },
        { name: "Puré de papa", description: "Puré cremoso con mantequilla.", price: 85, image: "pure-papa.jpg" },
        { name: "Espárragos a la parrilla", description: "Espárragos frescos con aceite de oliva.", price: 110, image: "esparragos.jpg" },
        { name: "Elote al carbón", description: "Elote asado con mantequilla y especias.", price: 75, image: "elote.jpg" },
        { name: "Ensalada de la casa", description: "Vegetales frescos con aderezo artesanal.", price: 95, image: "ensalada.jpg" }
    ],

    bebidas: [
        {
            name: "Limonada natural",
            description: "Limón fresco, agua y un toque de dulzura.",
            price: 55,
            image: "limonada.jpg"
        },
        {
            name: "Naranjada",
            description: "Naranja natural recién exprimida.",
            price: 55,
            image: "naranjada.jpg"
        },
        {
            name: "Refresco",
            description: "Variedad de refrescos embotellados.",
            price: 45,
            image: "refresco.jpg",
            flavors: ["Coca-Cola", "Coca-Cola Zero", "Sprite", "Fanta"]
        },
        {
            name: "Agua mineral",
            description: "Agua mineral fría con gas.",
            price: 40,
            image: "agua-mineral.jpg"
        },
        {
            name: "Malteada de vainilla",
            description: "Malteada cremosa preparada al momento.",
            price: 85,
            image: "malteada.jpg"
        }
    ],

    postres: [
        { name: "Brownie de chocolate", description: "Brownie tibio con chocolate intenso.", price: 95, image: "brownie.jpg" },
        { name: "Cheesecake", description: "Pastel de queso con frutos rojos.", price: 105, image: "cheesecake.jpg" },
        { name: "Crème brûlée", description: "Crema de vainilla con costra caramelizada.", price: 115, image: "creme-brulee.jpg" },
        { name: "Volcán de chocolate", description: "Bizcocho tibio con centro de chocolate fundido.", price: 125, image: "volcan.jpg" }
    ]
};

function createProductCard(product) {
    const flavorsHTML = product.flavors
        ? `<div class="product-flavors">
               <span>Sabores:</span> ${product.flavors.join(" · ")}
           </div>`
        : "";

    return `
        <article class="product-card">

            <div class="product-image">
                <img
                    src="images/${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">

                <div class="product-heading">
                    <h3>${product.name}</h3>
                    <span class="product-price">$${product.price}</span>
                </div>

                <p>${product.description}</p>

                ${flavorsHTML}

            </div>

        </article>
    `;
}

function renderMenu() {
    Object.entries(menu).forEach(([category, products]) => {

        const container = document.getElementById(`${category}-grid`);

        if (!container) return;

        container.innerHTML = products
            .map(createProductCard)
            .join("");
    });
}

document.addEventListener("DOMContentLoaded", renderMenu);
