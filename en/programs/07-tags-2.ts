type Cash = { kind: "cash"; given: number };
type Card = { kind: "card"; number: string };
type Mobile = { kind: "mobile"; phone: string };
type Payment = Cash | Card | Mobile;

function receipt(payment: Payment): string {
  if (payment.kind === "cash") {
    return "Cash given: €" + payment.given;
  }
  if (payment.kind === "card") {
    return "Card ending in " + payment.number.slice(-4);
  }
  return "Sent to " + payment.phone;
}

console.log(receipt({ kind: "card", number: "4000123412345678" }));
console.log(receipt({ kind: "mobile", phone: "600 000 000" }));
