import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import HomeController from "../../../src/controllers/homeController.js";

describe("HomeController", () => {

  describe("HomeController - searchEndpoint", () => {
    const routes = [
      { url: "/", method: "getHomePage" },
      { url: "/css/style.css", method: "getStyleDefault" },
      { url: "/img/linkedin.png", method: "getPngLinkedin" },
      { url: "/img/git.png", method: "getPngGit" },
      { url: "/img/openEye.png", method: "getPngOpenEye" },
      { url: "/img/closeEye.png", method: "getPngCloseEye" },
      { url: "/js/main.js", method: "getJsDefault" }
    ];

    for (const route of routes) {
      it(`Deve chamar ${route.method} e retornar true para a rota ${route.url}`, () => {

        const controller = new HomeController();
        const spy = mock.method(controller, route.method, () => { });
        const response = {};

        const result = controller.searchEndpoint({ url: route.url, method: "GET" }, response);

        assert.equal(result, true);
        assert.equal(spy.mock.callCount(), 1);
        assert.deepEqual(spy.mock.calls[0].arguments, [response]);
      });
    }

    it("Deve retornar false quando a rota não existir", () => {
      const controller = new HomeController();
      const result = controller.searchEndpoint({ url: "/caminho-inexistente" }, {});
      assert.equal(result, false);

    });
  });

  describe("HomeController - Métodos GETs", () => {

    const getWhitParams = [
      { name: "getHomePage", params: ["src/views/template/index.html", "", "text/html"] },
      { name: "getStyleDefault", params: ["src/views/static/css/style.css", "", "text/css"] },
      { name: "getPngLinkedin", params: ["src/views/static/img/linkedin.png", "", "image/png"] },
      { name: "getPngGit", params: ["src/views/static/img/git.png", "", "image/png"] },
      { name: "getPngOpenEye", params: ["src/views/static/img/openEye.png", "", "image/png"] },
      { name: "getPngCloseEye", params: ["src/views/static/img/closeEye.png", "", "image/png"] },
      { name: "getJsDefault", params: ["src/views/static/js/main.js", "", "text/javascript"] },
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






