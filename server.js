const http = require("http");

const PORT_number = 9080;
const IP_str = "0.0.0.0";

const server_obj = http.createServer((req_obj, res_obj) => {
    // Si le serveur et le client n'ont pas la même origine
    // (si un client fetch sur le port 3000 fetch notre serveur port 8080)
    if (req_obj.headers.origin !== undefined) {
        console.log("request header - Origin : ", req_obj.headers.origin);
        res_obj.setHeader("Access-Control-Allow-Origin", req_obj.headers.origin);
        console.log("response header - Access-Control-Allow-Origin : ", res_obj.getHeader("Access-Control-Allow-Origin"));
    }

    // J'écris une réponse HTTP en fonction de l'URL
    let body_str = "";
    switch (req_obj.url) {
        case "/":
            body_str = "abcd";
            res_obj.write(body_str);
            break;
        case "/hello-text":
            body_str = "Hello World !\n";
            res_obj.write(body_str);
            break;
        case "/fruits-json":
            const fruits_arr = [
                { name: "pomme", price: 3 },
                { name: "cassis", price: 8 },
                { name: "framboise", price: 7 },
            ];
            body_str = JSON.stringify(fruits_arr);
            res_obj.setHeader("Content-type", "application/json");
            res_obj.write(body_str);
            break;
        default:
            res_obj.statusCode = 404;
            res_obj.write("Not Found");
            break;
    }

    // Terminer la connexion (Envoie la réponse au client)
    res_obj.end();
});

server_obj.listen(PORT_number, IP_str, () => {
    console.log(`Server starts on ${IP_str}:${PORT_number}`);
});