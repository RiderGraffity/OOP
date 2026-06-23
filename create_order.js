import { Order } from './classes/Order.js';
// import readline from 'node:readline/promises';

export async function createOrder(rl) {

    // const rl = readline.createInterface({
    //     input: process.stdin,
    //     output: process.stdout
    // });

    const product = await rl.question('Pizza or cola? ');
    const size = await rl.question('Size S/M? ');
    const price = await rl.question('Price? ');


    return new Order(product, size, price);
}