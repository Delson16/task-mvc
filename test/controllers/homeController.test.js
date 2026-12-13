import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import HomeController from "../../src/controllers/homeController.js";
import fs from "node:fs";
// Trata-se de um stream duplex que recebe dados em um lado e retorna em outro. Util em testes para evitar o uso de arquivos reais
import { PassThrough } from "node:stream";

// para excutar todos os testes rode: node --test teste/**/*.test.js 
// caso queira um epecifico é só dar o caminho

describe("HomeController", () => {

  describe("HomeController - searchEndpoint", () => {
    const routes = [
      { url: "/", method: "getHomePage" },
      { url: "/css/style.css", method: "getStyleDefault" },
      { url: "/img/linkedin.png", method: "getPngLinkedin" },
      { url: "/img/git.png", method: "getPngGit" },
    ];

    for (const route of routes) {
      it(`Deve chamar ${route.method} e retornar true para a rota ${route.url}`, () => {

        const controller = new HomeController();
        const spy = mock.method(controller, route.method, () => { });
        const response = {};

        const result = controller.searchEndpoint({ url: route.url }, response);

        assert.equal(result, true);
        assert.equal(spy.mock.callCount(), 1);
        // mock.calls refere-se as chamadas da funções organizadas em uma array. aqui pegamos os argumentos passados na peimria chamada
        assert.deepEqual(spy.mock.calls[0].arguments, [response]);
      });
    }

    it("Deve retornar false quando a rota não existir", () => {
      const controller = new HomeController();
      const result = controller.searchEndpoint({ url: "/caminho-inexistente" }, {});
      assert.equal(result, false);

    });
  });

  // Continuar com o teste do readAndResponseFile. Ler a respeito de testes assincronos para verificar a possibilidade de testar o pipe do stream 

  describe("HomeController - readAndResponseFile", () => {

    it("Deve prencher o response com status 200, criar o header content-type e fazer um pipe de um arquivo para o response", () => {
      const controller = new HomeController();
      const mockResponse = new PassThrough();
      mockResponse.headers = {};
      mockResponse.statusCode = null;
      mockResponse.writeHead = mock.fn((code) => {
        mockResponse.statusCode = code;
      });
      mockResponse.setHeader = mock.fn((name, value) => {
        mockResponse.headers[name] = value;
      });

      const mockStreamFile = new PassThrough();
      const mockCreateReadSTream = mock.method(fs, "createReadStream", () => { return mockStreamFile });

      controller.readAndResponseFile("template/index.html", mockResponse, "text/plain");

      // dispara o evento readable e envia o conteúdo dentro do método readAndResponseFile
      mockStreamFile.write("conteúdo");
      mockStreamFile.end();

      assert.equal(mockCreateReadSTream.mock.callCount(), 1);
      assert.deepEqual(mockCreateReadSTream.mock.calls[0].arguments, ["template/index.html"]);
      assert.deepEqual(mockResponse.writeHead.mock.calls[0].arguments, [200]);
      assert.deepEqual(mockResponse.setHeader.mock.calls[0].arguments, ["Content-type", "text/plain"]);
    });

  });




});
