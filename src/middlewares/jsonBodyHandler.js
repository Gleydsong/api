export async function jsonBodyHandler(request, response) {
  // Adicionar cada chunkde dados recebido no array de buffers
  const buffers = [];

  // Coloca os chunks de dados no array de buffers
  for await (const chunk of request) {
    buffers.push(chunk);
  }
  try {
    // concatena os buffers e transforma em string
    request.body = JSON.parse(Buffer.concat(buffers).toString());
  } catch (error) {
    request.body = null;
  }

  response.setHeader("Content-Type", "application/json");
}
