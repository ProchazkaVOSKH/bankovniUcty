// --- RODIČOVSKÁ TŘÍDA ---
class BankovniUcet {
    private majitel: string;
    private cisloUctu: number;
    private zustatek: number;
    private historiePohybu: string[];

    constructor(majitel: string, cisloUctu: number, pocatecniVklad: number) {
        if (pocatecniVklad < 0) throw new Error("Záporný vklad!");
        this.majitel = majitel;
        this.cisloUctu = cisloUctu;
        this.zustatek = pocatecniVklad;
        this.historiePohybu = [`Počáteční vklad ${pocatecniVklad}`];
    }

    vklad(castka: number): void {
        this.zustatek += castka;
        this.historiePohybu.push(`Vklad: ${castka}`);
    }

    // Metoda pro výpis - základní verze
    vypis(): string {
        return `Účet ${this.cisloUctu}: ${this.majitel} | Zůstatek: ${this.zustatek} Kč`;
    }
}

// --- POTOMEK (DĚDIČNOST + POLYMORFISMUS) ---
class SporiciUcet extends BankovniUcet {
    private urokovaSazba: number;

    constructor(majitel: string, cisloUctu: number, vklad: number, sazba: number) {
        super(majitel, cisloUctu, vklad);
        this.urokovaSazba = sazba;
    }

    // POLYMORFISMUS: Překrýváme (override) metodu vypis()
    // Chceme, aby spořicí účet vypisoval i svou sazbu
    vypis(): string {
        // Použijeme super.vypis() pro základní info a přidáme bonus
        return super.vypis() + ` (Úrok: ${this.urokovaSazba}%)`;
    }
}

// --- HLAVNÍ PROGRAM: SÍLA POLYMORFISMU ---

// Vytvoříme pole typu "BankovniUcet", ale vložíme do něj různé typy účtů!
const banka: BankovniUcet[] = [
    new BankovniUcet("Jan Vopěnka", 1001, 1000),
    new SporiciUcet("Martina Vopěnková", 8008, 5000, 3.5),
    new BankovniUcet("Karel Novák", 1002, 200)
];

console.log("--- MĚSÍČNÍ PŘEHLED VŠECH ÚČTŮ ---");

// Jeden cyklus pro všechny typy účtů
for (const ucet of banka) {
    // TADY JE POLYMORFISMUS:
    // Program v době běhu sám pozná, zda má zavolat vypis() z BankovniUcet
    // nebo z SporiciUcet. My jen říkáme "vypiš se".
    console.log(ucet.vypis());
}