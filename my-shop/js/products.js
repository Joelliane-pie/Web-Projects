const PRODUCTS = [
    {id: 1, name: "Raw Shea Butter (350g)", category: "Butters", price: 230, image: "pics/shea-butter.png", hue: 24, featured:false, description: "Deeply moisturizes dry skin, softens rough patches, and restores elasticity."},
    {id: 2, name: "Cocoa & Shea Butter (100g)", category:"Butters", price: 230, image: "pics/Cocoa-shea-butter.png", hue: 45, featured:false, description:"Rich in antioxidants; nourishes dull skin and helps fade uneven tone."},
    {id: 3, name: "Raw Mint Butter (100g)", category: "Butters", price: 150, image: "pics/Raw-Mint-Butter.png", hue: 38, featured: false, description: "Cools and Soothes tired skin while locking in long-lasting hydration."},
    {id: 4, name: "Coconut & Shea Butter (100g)", category: "Butters", price: 170, image: "pics/coconut-and-shea-butter.png", hue: 330, featured: true, description: "Brightens complexion and refreshes skin with natural citrus extracts."},
    {id: 5, name: "Palm Kernel & Shea Butter (100g)", category: "Butters", price: 230, image: "pics/Palm-kernel-butter.png", hue: 190, featured: false, description: "Calms irritated, blemish-prone skin with natural antibacterial protection."},

    {id: 6, name: "Baobab Oil (250ml)", category:"Oils", price: 200, image: "pics/baobab-oil.png", hue: 140, featured: true, description:"Lightweight, fast-absorbing oil rich in omega fatty acids for face and hair."},
    {id: 7, name: "Moringa Oil (50ml)", category:"Oils", price: 200, image: "pics/moringa oil.png", hue: 32, featured: false, description:"Rejuvenates dry skin, strengthens hair strands, and boosts natural radiance."},
    {id: 8, name: "Neem Oil (250ml)", category: "Oils", price: 170, image: "pics/Neem-oil.png", hue: 260, featured: false, description: "Targetted botanical oil that calms scalp irritation and problem skin areas."},
    {id: 9, name: "Coconut Oil (500ml)", category: "Oils", price: 230, image: "pics/coconut-oil.png", hue: 90, featured: false, description: "Multi-purpose hydrating oil for body moisturizing, hair sealing, and makeup removal."},
    {id: 10, name: "Vanilla & Shea Oil (250ml)", category: "Oils", price: 270, image: "pics/vanilla-shea-oil.png", hue: 10, featured: true, description: "Gentle, soothing oil ideal for sensitive skin and everyday lightweight moisture."},

    {id: 11, name: "Lemongrass Black Soap (500ml)", category:"Black soap", price: 180, image: "pics/lemongrass blacksoap.png", hue: 210, featured: true, description:"Gently cleanses pores, balances excess oil, and leaves a fresh citrus scent."},
    {id: 12, name: "Raw Coffee & Mint Black Soap (250g)", category: "Black soap", price: 200, image: "pics/raw-coffee-soap.png", hue: 16, featured: false, description: "Traditional deep cleanser that clears breakouts without stripping moisture."},
    {id: 13, name: "Baobab Black Soap (500ml)", category: "Black soap", price: 180, image: "pics/baobab-soap.png", hue: 50, featured: true, description: "Packed with vitamins to detoxify skin and support a healthy glow."},
    {id: 14, name: "Tea Tree Black Soap (500ml)", category: "Black soap", price: 180, image: "pics/tea-tree-soap.png", hue: 110, featured: false, description: "Purifies acne-prone skin and helps soothe minor skin blemishes."},
    {id: 15, name: "African Bar Soap (250g)", category: "Black soap", price: 170, image: "pics/african-bar-soap.png", hue: 210, featured: false, description: "Solid daily cleansing bar ideal for gentle face and full-body washing."},

    {id: 16, name: "Baobab Sugar Scrub (170g)", category:"Scrubs", price: 120, image: "pics/Baobab-Scrub.png", hue: 10, featured:false, description:"Buffs away dead skin cells with raw sugar and nutrient-rich baobab powder."},
    {id: 17, name: "Hibiscus & Tea Tree Sugar Scrub (160g)", category: "Scrubs", price: 120, image: "pics/Hibiscus-teatree-scrub.png", hue: 24, featured: true, description: "Exfoliates dull skin while tea tree clarifies and refreshes pores."},
    {id: 18, name: "Coffee & Moringa Sugar Scrub (160g)", category: "Scrubs", price: 150, image: "pics/coffee-moringa.png", hue: 140, featured: true, description: "Energizes skin, smooths texture, and boosts circulation for an instant glow."},
    {id: 19, name: "Coconut & Cinnamon Salt Scrub (160g)", category: "Scrubs", price: 150, image: "pics/coconut-salt.png", hue: 32, featured: false, description: "Gently polishes dry skin while delivering plant-based antioxidants."},
    {id: 20, name: "Raw Cocoa Sugar Paste (160g)", category: "Scrubs", price: 150, image: "pics/raw-cocoa-sugar.png", hue: 38, featured: true, description: "Leaves skin silky-soft with pure Ghanaian cocoa."},
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) { 
    return "GHS " + n.toFixed(2);
}

function productMedia(p) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) { 
    return `
        <article class="card"> 
            <div class="card-media">${productMedia(p)}</div> 
            <div class="card-body"> 
                <p class="card-cat">${p.category}</p> 
                <h3 class="card-title">${p.name}</h3> 
                <p class="card-desc">${p.description}</p> 
                <div class="card-foot"> 
                    <span class="price">${formatPrice(p.price)}</span>
                    <button class="btn btn-small" data-add="${p.id}">Add to cart</button> 
                </div> 
            </div> 
        </article>`;
    }