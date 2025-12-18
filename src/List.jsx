import React from 'react'
import Website from './Website';
import Login from './Login';

function List() {
    let a;
    var value = true;
    if (value) {
        a = <Website />
    }
    else {
        a = <Login />
    }
    return (
        <div>
            {a}
        </div>
    )
}

export default List