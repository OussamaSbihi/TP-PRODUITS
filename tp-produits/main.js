import { PRODUCTS } from "./data/products.js";

PRODUCTS.forEach(p => console.log(p));
/*node main.js

{
  id: 1,
  name: 'Lait UHT',
  category: 'Alimentaire',
  price: 12.5,
  currency: 'MAD',
  quantity: 20,
  expiryDate: '2025-10-20',
  tags: [ 'frais', 'lactose' ]
}
{
  id: 2,
  name: 'Yaourt Nature',
  category: 'Alimentaire',
  price: 3.9,
  currency: 'MAD',
  quantity: 50,
  expiryDate: '2025-10-05',
  tags: [ 'frais', 'lactose', 'promo' ]
}
{
  id: 3,
  name: 'Shampoing',
  category: 'Hygiène',
  price: 25,
  currency: 'MAD',
  quantity: 15,
  expiryDate: '2026-02-01',
  tags: [ 'hygiene' ]
}
{
  id: 4,
  name: 'Biscuit Choco',
  category: 'Alimentaire',
  price: 9.5,
  currency: 'MAD',
  quantity: 0,
  expiryDate: '2025-12-31',
  tags: [ 'sucré' ]
}
PS C:\Users\EMSI\tp-produits>*/

PRODUCTS.forEach((p) => console.log(p.name));
/*
Lait UHT
Yaourt Nature
Shampoing
Biscuit Choco
*/

import { isExpired } from "./utils/date.js";

const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));

console.log("Produits expirés :", expired);
/* node main.js

Produits expirés : [
  {
    id: 1,
    name: 'Lait UHT',
    category: 'Alimentaire',
    price: 12.5,
    currency: 'MAD',
    quantity: 20,
    expiryDate: '2025-10-20',
    tags: [ 'frais', 'lactose' ]
  },
  {
    id: 2,
    name: 'Yaourt Nature',
    category: 'Alimentaire',
    price: 3.9,
    currency: 'MAD',
    quantity: 50,
    expiryDate: '2025-10-05',
    tags: [ 'frais', 'lactose', 'promo' ]
  }
]*/
const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log("Produits en promo :", promo.map(p => p.name));

const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("Tri par prix croissant :", sorted.map(p => p.name));
/*
Produits en promo : [ 'Yaourt Nature' ]
Tri par prix croissant : [ 'Yaourt Nature', 'Biscuit Choco', 'Lait UHT', 'Shampoing' ]*/

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const addProduct = async (list, newP) => {
  await delay(300); // Simulates a delay (e.g., network or database latency)

  const id = Math.max(...list.map(p => p.id)) + 1;
  return [...list, { id, ...newP }];
};

const newList = await addProduct(PRODUCTS, {
  name: "Savon",
  category: "Hygiène",
  price: 5,
  quantity: 10,
  expiryDate: "2026-01-01",
  tags: ["hygiene"]
});

console.log("Après ajout :", newList.length, "produits");
//Après ajout : 5 produits
