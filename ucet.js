var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// --- RODIČOVSKÁ TŘÍDA ---
var BankovniUcet = /** @class */ (function () {
    function BankovniUcet(majitel, cisloUctu, pocatecniVklad) {
        if (pocatecniVklad < 0)
            throw new Error("Záporný vklad!");
        this.majitel = majitel;
        this.cisloUctu = cisloUctu;
        this.zustatek = pocatecniVklad;
        this.historiePohybu = ["Po\u010D\u00E1te\u010Dn\u00ED vklad ".concat(pocatecniVklad)];
    }
    BankovniUcet.prototype.vklad = function (castka) {
        this.zustatek += castka;
        this.historiePohybu.push("Vklad: ".concat(castka));
    };
    // Metoda pro výpis - základní verze
    BankovniUcet.prototype.vypis = function () {
        return "\u00DA\u010Det ".concat(this.cisloUctu, ": ").concat(this.majitel, " | Z\u016Fstatek: ").concat(this.zustatek, " K\u010D");
    };
    return BankovniUcet;
}());
// --- POTOMEK (DĚDIČNOST + POLYMORFISMUS) ---
var SporiciUcet = /** @class */ (function (_super) {
    __extends(SporiciUcet, _super);
    function SporiciUcet(majitel, cisloUctu, vklad, sazba) {
        var _this = _super.call(this, majitel, cisloUctu, vklad) || this;
        _this.urokovaSazba = sazba;
        return _this;
    }
    // POLYMORFISMUS: Překrýváme (override) metodu vypis()
    // Chceme, aby spořicí účet vypisoval i svou sazbu
    SporiciUcet.prototype.vypis = function () {
        // Použijeme super.vypis() pro základní info a přidáme bonus
        return _super.prototype.vypis.call(this) + " (\u00DArok: ".concat(this.urokovaSazba, "%)");
    };
    return SporiciUcet;
}(BankovniUcet));
// --- HLAVNÍ PROGRAM: SÍLA POLYMORFISMU ---
// Vytvoříme pole typu "BankovniUcet", ale vložíme do něj různé typy účtů!
var banka = [
    new BankovniUcet("Jan Vopěnka", 1001, 1000),
    new SporiciUcet("Martina Vopěnková", 8008, 5000, 3.5),
    new BankovniUcet("Karel Novák", 1002, 200)
];
console.log("--- MĚSÍČNÍ PŘEHLED VŠECH ÚČTŮ ---");
// Jeden cyklus pro všechny typy účtů
banka.forEach(function (ucet) {
    // TADY JE POLYMORFISMUS:
    // Program v době běhu sám pozná, zda má zavolat vypis() z BankovniUcet
    // nebo z SporiciUcet. My jen říkáme "vypiš se".
    console.log(ucet.vypis());
});
