import { createOrder } from "./create_order.js";
import readline from 'node:readline/promises';
import { User } from './classes/User.js';
import { makeBill } from './makeBill.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const Name = await rl.question('Hi print your username : ');
let new_user = new User(Name);

while (true) {
    let choice = await rl.question('Do you want add something to order (Yes / No)? ');

    if (choice === "No") {
        await makeBill(new_user);
        break;
    }

    if (choice === "Yes") {
        let new_order = await createOrder(rl);
        new_user.arr_order.push(new_order);
    }
}

rl.close();



