var eq = document.getElementsByClassName('equal')[0],
    rs = document.getElementsByClassName('result')[0],
    ck = document.getElementsByClassName('check')[0],
    op = 0,
    st = 0,
    nd = 0,
    qq = '',
    tr = 0;

function ask() {
    'use strict';
    
    op = Math.floor(Math.random() * 4);
    st = Math.floor(Math.random() * 9 + 1);
    nd = Math.floor(Math.random() * 9 + 1);
    
    switch (op) {
        case 0:
            console.log('addition');
            qq = st + ' + ' + nd;
            tr = st + nd;
            break;
        case 1:
            console.log('subtraction');
            qq = st + ' - ' + nd;
            tr = st - nd;
            break;
        case 2:
            console.log('multiplication');
            qq = st + ' * ' + nd;
            tr = st * nd;
            break;
        case 3:
            console.log('division');
            qq = st + ' : ' + nd;
            tr = st / nd;
            break;
    }
    
    eq.innerHTML = qq;

}

ask();

function check() {
    'use strict';
    console.log('correct is: ' + tr);
}

ck.onclick = function() {
    check();
}