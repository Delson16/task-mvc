import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import HomeController from "../../../src/controllers/homeController.js";
// Trata-se de um stream duplex que recebe dados em um lado e retorna em outro. Util em testes para evitar o uso de arquivos reais
import { PassThrough } from "node:stream";

// para excutar todos os testes rode: node --test 'test/**/*.test.js' 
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

        const result = controller.searchEndpoint({ url: route.url, method: "GET" }, response);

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

  describe("HomeController - readAndResponseFile", () => {

    it("Deve prencher o response com status 200, header content-type e fazer um pipe de um arquivo para o response", (t) => {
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
      const mockCreateReadSTream = t.mock.method(controller.fs, "createReadStream", () => { return mockStreamFile });

      let data = "";
      mockResponse.on("data", (chunk) => { data += chunk });
      controller.readAndResponseFile("template/index.html", mockResponse, "text/plain");

      // dispara o evento readable e envia o conteúdo dentro do método readAndResponseFile
      mockStreamFile.write("conteúdo");
      mockStreamFile.end();

      assert.deepEqual(mockCreateReadSTream.mock.calls[0].arguments, ["template/index.html"]);
      assert.deepEqual(mockResponse.writeHead.mock.calls[0].arguments, [200]);
      assert.deepEqual(mockResponse.setHeader.mock.calls[0].arguments, ["Content-type", "text/plain"]);
      mockResponse.once("end", () => { assert.equal(data, "conteúdo") });
    });

    it("Deve lançar um erro para o exception handler no evento 'error' do stream", (t) => {

      const controller = new HomeController();
      const mockStreamFile = new PassThrough();
      t.mock.method(controller.fs, "createReadStream", () => mockStreamFile);
      const mockResponseError = mock.method(controller.exceptionHandlder, "responseError", () => { });
      const streamResponse = new PassThrough();

      controller.readAndResponseFile("template/index.html", streamResponse, "text/plain");
      const error = new Error("some error");
      mockStreamFile.emit("error", error);

      assert.deepEqual(mockResponseError.mock.calls[0].arguments[0], error);
      assert.deepEqual(mockResponseError.mock.calls[0].arguments[1], streamResponse);
    });

  });

  describe("HomeController - Métodos GETs", () => {

    const getWhitParams = [
      { name: "getHomePage", params: ["src/views/template/index.html", "", "text/html"] },
      { name: "getStyleDefault", params: ["src/views/static/css/style.css", "", "text/css"] },
      { name: "getPngLinkedin", params: ["src/views/static/img/linkedin.png", "", "image/png"] },
      { name: "getPngGit", params: ["src/views/static/img/git.png", "", "image/png"] }
    ];

    for (let method of getWhitParams) {
      it(`O método ${method.name} deve chamar o método readAndResponseFile passando seus parâmetros`, (t) => {

        const controller = new HomeController();
        const readAndResponseFile = t.mock.method(controller, "readAndResponseFile", () => { });
        const response = "";

        controller[method.name](response);

        assert.deepEqual(readAndResponseFile.mock.calls[0].arguments, method.params);

      });
    }

  });

});






