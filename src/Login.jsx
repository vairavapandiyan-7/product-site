import React from 'react'

function Login() {
    return (
        <div className='login'>
            <pre>login:     <input type="text" />
                <br /><br />
                password:  <input type="password" /><br /><br />
                <a href=""><button onClick={() => alert("logined successfully")}>Login</button></a></pre>
        </div>
    )
}

export default Login