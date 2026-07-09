const http = require("http");

const startTime = Date.now();

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    // 200 OK - Home page
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: "Welcome to QuickBite API"
        }));
    }

    // 200 OK - Returns menu items
    else if (req.url === "/menu" && req.method === "GET") {
        res.writeHead(200);
        res.end(JSON.stringify({
            menu: ["Burger", "Pizza", "Pasta"]
        }));
    }

    // 200 OK - Returns all orders
    else if (req.url === "/orders" && req.method === "GET") {
        res.writeHead(200);
        res.end(JSON.stringify({
            orders: []
        }));
    }

    // 200 OK - Returns server status and uptime
    else if (req.url === "/status" && req.method === "GET") {
        const uptime = Math.floor((Date.now() - startTime) / 1000);

        res.writeHead(200);
        res.end(JSON.stringify({
            server: "running",
            uptime: uptime
        }));
    }

    // 404 Not Found - Invalid route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: "Route not found"
        }));
    }

});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});