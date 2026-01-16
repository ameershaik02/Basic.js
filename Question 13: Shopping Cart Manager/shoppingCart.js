const cart = [];

function manageCart(action, item) {
    switch (action) {
        case 'add':
            cart.push(item);
            break;
        case 'remove':
            cart.pop();
            break;
        case 'addFirst':
            cart.unshift(item);
            break;
        case 'removeFirst':
            cart.shift();
            break;
        default:
            console.log("invalid action");
    }
    return cart;
}

console.log(manageCart('add', 'mouse'));
console.log(manageCart('add', 'keyboard'));
console.log(manageCart('add', 'monitor'));
console.log(manageCart('remove'));
console.log(manageCart('addFirst', 'cables'));
console.log(manageCart('removeFirst'))


/* output 


[ 'mouse' ]
[ 'mouse', 'keyboard' ]
[ 'mouse', 'keyboard', 'monitor' ]
[ 'mouse', 'keyboard' ]
[ 'cables', 'mouse', 'keyboard' ]
[ 'mouse', 'keyboard' ]

*/