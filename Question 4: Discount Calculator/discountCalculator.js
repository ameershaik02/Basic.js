function applyDiscount(price, discountPercent) {
    let discount = (discountPercent / 100) * price;
    let original = price;
    let final = (original - discount);

    return {
        discount,
        original,
        final
    };
}
console.log(applyDiscount(500, 20));     // { discount: 100, original: 500, final: 400 }
console.log(applyDiscount(1000, 10));   // { discount: 100, original: 1000, final: 900 }