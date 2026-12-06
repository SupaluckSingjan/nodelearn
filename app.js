// Cre Modules
// fs (file system)

// const fs = require('fs');

// Synchronous
/* try {
    const data = fs.readFileSync('hello.txt', 'utf8')
    console.log(data)

} catch(err) {
    console.err(err)
} */

// Asynchronous

/* const content = "Hello, NodeJS" 

fs.writeFile('greeting.txt', content, err => {
    if(err) {
        console.err(err)
        return
    }

    console.log('File written successfully');
    
}) */

// path 
/* const path = require('path');

const filePath = path.join('users', 'john', 'documents', 'report.pdf')
console.log(filePath) */

// OS (Operating System) 

/* const os = require('os')

console.log(`OS Platform: ${os.platform()}`)
console.log(`Total Platform: ${os.totalmem()} bytes`)
console.log(`Free Platform: ${os.freemem()} bytes`)
console.log(`Uptime: ${os.uptime()} seconds`) */

const http = require('http')
const port = 3000

const server = http.createServer((req, res) => {
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')

    if (req.url === '/') {
        res.end('Main page')
    } else if (req.url === '/about') {
        res.end('About us')
    } else if (req.url === '/contact') {
        res.end('Contact us')
    } else {
        res.statusCode = 404
        res.end("No Page Found.")
    }
})


server.listen(port, () => {
    console.log('Server is running .... ')
})
