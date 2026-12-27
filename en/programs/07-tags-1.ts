type Cash = { kind: "cash"; given: number };
type Card = { kind: "card"; number: string };
type Mobile = { kind: "mobile"; phone: string };
type Payment = Cash | Card | Mobile;

function receipt(payment: Payment): string {
  return "Card ending in " + payment.number.slice(-4);
}
