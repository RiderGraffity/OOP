export async function makeBill(User) {
    let final_price = 0;
    let pizza_price = 0;
    let cola_price = 0;

    let pizza_count = 0;
    let cola_count = 0;

    console.log("\n========== FINAL BILL ==========");

    for (const item of User.arr_order) {
        console.log(`${item.product} : ${item.size} : ${item.prise}`);

        const price = Number(item.prise);
        final_price += price;

        if (item.product.toLowerCase() === "pizza") {
            pizza_price += price;
            pizza_count++;
        }

        if (
            item.product.toLowerCase() === "cola" 
        ) {
            cola_price += price;
            cola_count++;
        }
    }

    console.log("--------------------------------------------");
    console.log("Order list:");
    console.log(`Pizza : ${pizza_count} pcs`);
    console.log(`Cola : ${cola_count} pcs`);

    console.log("--------------------------------------------");
    console.log(`Total order price : ${final_price}`);
    console.log(`🍕 Pizza total : ${pizza_price}`);
    console.log(`🥤 Cola total : ${cola_price}`);
}