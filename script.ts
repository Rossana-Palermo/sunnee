

interface ICliente {
  nome: string;
  cognome: string;
  email: string;
  metodoPagamento: string;
  ordinaProdotto(prodotto: IProdotto): void;
}

interface IProdotto {
  tipo: "costume da bagno" | "pareo" | "cappello";
  id: string;
  taglia: string;
  colore: string;
  stato: "disponibile" | "esaurito" | "ordinato";
  assegnaCliente(cliente: ICliente): void;
}

interface IProcessoProduzione {
  nome: string;
  prodotti: IProdotto[];
  aggiungiProdotto(prodotto: IProdotto): void;
}



class Prodotto implements IProdotto {
  tipo: "costume da bagno" | "pareo" | "cappello";
  id: string;
  taglia: string;
  colore: string;
  stato: "disponibile" | "esaurito" | "ordinato";
  clienteAssegnato: ICliente | null = null;

  constructor(
    tipo: "costume da bagno" | "pareo" | "cappello",
    id: string,
    taglia: string,
    colore: string
  ) {
    this.tipo = tipo;
    this.id = id;
    this.taglia = taglia;
    this.colore = colore;
    this.stato = "disponibile";
  }

  assegnaCliente(cliente: ICliente): void {
    this.clienteAssegnato = cliente;
    this.stato = "ordinato";
    console.log(
      `✅ Prodotto ${this.id} (${this.tipo} ${this.colore}) assegnato a ${cliente.nome} ${cliente.cognome}`
    );
  }
}

class Cliente implements ICliente {
  nome: string;
  cognome: string;
  email: string;
  metodoPagamento: string;
  ordini: IProdotto[] = [];

  constructor(
    nome: string,
    cognome: string,
    email: string,
    metodoPagamento: string
  ) {
    this.nome = nome;
    this.cognome = cognome;
    this.email = email;
    this.metodoPagamento = metodoPagamento;
  }

  ordinaProdotto(prodotto: IProdotto): void {
    if (prodotto.stato === "disponibile") {
      this.ordini.push(prodotto);
      prodotto.assegnaCliente(this);
      console.log(
        `🛒 ${this.nome} ${this.cognome} ha ordinato: ${prodotto.tipo} ${prodotto.colore} (taglia ${prodotto.taglia})`
      );
    } else {
      console.log(
        `❌ Il prodotto ${prodotto.id} non è disponibile. Stato: ${prodotto.stato}`
      );
    }
  }
}

class ProcessoProduzione implements IProcessoProduzione {
  nome: string;
  prodotti: IProdotto[] = [];

  constructor(nome: string) {
    this.nome = nome;
  }

  aggiungiProdotto(prodotto: IProdotto): void {
    this.prodotti.push(prodotto);
    console.log(
      `🏭 Prodotto ${prodotto.id} aggiunto al processo "${this.nome}"`
    );
  }
}



console.log("=== SUNNEE — Sistema Gestionale ===\n");


const costume1 = new Prodotto("costume da bagno", "PROD001", "S", "Azzurro");
const costume2 = new Prodotto("costume da bagno", "PROD002", "M", "Corallo");
const pareo1 = new Prodotto("pareo", "PROD003", "Unica", "Bianco");
const cappello1 = new Prodotto("cappello", "PROD004", "Unica", "Beige");


const cliente1 = new Cliente("Sofia", "Marino", "sofia@email.com", "Carta di credito");
const cliente2 = new Cliente("Luca", "Ferrari", "luca@email.com", "PayPal");


const processo1 = new ProcessoProduzione("Filato Riciclato — Collezione Estate 2026");

console.log("\n--- Aggiunta prodotti al processo ---");
processo1.aggiungiProdotto(costume1);
processo1.aggiungiProdotto(costume2);
processo1.aggiungiProdotto(pareo1);
processo1.aggiungiProdotto(cappello1);

console.log("\n--- Ordini clienti ---");
cliente1.ordinaProdotto(costume1);
cliente2.ordinaProdotto(costume2);
cliente2.ordinaProdotto(pareo1);

console.log("\n--- Tentativo su prodotto già ordinato ---");
cliente1.ordinaProdotto(costume1);

console.log("\n--- Riepilogo ordini ---");
console.log(`${cliente1.nome} ${cliente1.cognome}: ${cliente1.ordini.length} ordine/i`);
console.log(`${cliente2.nome} ${cliente2.cognome}: ${cliente2.ordini.length} ordine/i`);