type Cash = { kind: "cash"; given: number };
type Card = { kind: "card"; number: string };
type Mobile = { kind: "mobile"; phone: string };
type Voucher = { kind: "voucher"; code: string };
type Payment = Cash | Card | Mobile | Voucher;

function receipt(payment: Payment): string {
  switch (payment.kind) {
    case "cash":
      return "Cash given: €" + payment.given;
    case "card":
      return "Card ending in " + payment.number.slice(-4);
    case "mobile":
      return "Sent to " + payment.phone;
  }
}
