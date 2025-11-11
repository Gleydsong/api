export const routes = [
  {
    method: "GET",
    path: "/products",
    controller: (request, response) => {
      response.writeHead(200).end("Lista de produtos do estoque!");
    },
  },
  {
    method: "POST",
    path: "/products",
    controller: (request, response) => {
      response.writeHead(201).end(JSON.stringify(request.body));
    },
  },
];
