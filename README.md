# Sunnee — Beachwear Management System

> TypeScript system modeling the operational structure of a sustainable beachwear brand.

Developed as a TypeScript project for [Start2Impact University](https://www.start2impact.it/).

## 🔗 Links

**[→ Live Demo on CodePen](https://codepen.io/Rossana-Palermo/pen/019f3f03-97e8-7917-901b-3b1ac81d376c)**

**[→ GitHub Repository](https://github.com/Rossana-Palermo/sunnee)**

---

## About

Sunnee is a sustainable beachwear brand that produces swimwear from recycled plastic waste, including discarded fishing nets. This TypeScript system models the operational structure of the brand, focusing on the interactions between customers, products, and production processes.

---

## Architecture

The system is built around 3 interfaces and 3 classes:

| Interface | Class | Description |
|---|---|---|
| `IProdotto` | `Prodotto` | Beachwear product (swimsuit, pareo, hat) |
| `ICliente` | `Cliente` | Customer who places orders |
| `IProcessoProduzione` | `ProcessoProduzione` | Sustainable production process |

---

## Key Logic

- `assegnaCliente()` — assigns a product to a customer and marks it as "ordered"
- `ordinaProdotto()` — allows a customer to order an available product
- `aggiungiProdotto()` — adds new items to the production process

---

## Technologies

- TypeScript
- CodePen (live environment)

---

## How to Run

Open the [CodePen link](https://codepen.io/Rossana-Palermo/pen/019f3f03-97e8-7917-901b-3b1ac81d376c) and check the browser console for output.

---

## Author

**Rossana Palermo** · [Portfolio](https://rossana-palermo.github.io/portfolio)