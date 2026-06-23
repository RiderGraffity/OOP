import { asyncWrapProviders } from 'node:async_hooks';
import { User} from './classes/User.js';
import readline from 'node:readline/promises';

export async function StartUser(){
    const rl = readline.createInterface({
        input : process.stdin, 
        output : process.stdout
    });

    const name = await rl.question("Your name ?")

    new_user = new User(name) ; 
    let doOrder = true ; 
    while(doOrder){
        doOrder = await rl.question("Do you whant do order (Yes / No) ")
        if (doOrder == "No")
            return
        }

    
}