import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import UserController from "../../../src/controllers/userController.js";

describe("UserController", () => {

  describe("UserController - searchEndpoint", () => {
    const routes = [
      { url: "/user/register", method: "getRegisterPage" }
    ];

    for (const route of routes) {
      it(`Deve chamar ${route.method} e retornar true para a rota ${route.url}`, () => {

        const controller = new UserController();
        const spy = mock.method(controller, route.method, () => { });
        const response = {};

        const result = controller.searchEndpoint({ url: route.url, method: "GET" }, response);

        assert.equal(result, true);
        assert.equal(spy.mock.callCount(), 1);
        assert.deepEqual(spy.mock.calls[0].arguments, [response]);
      });
    }

    it("Deve retornar false quando a rota não existir", () => {
      const controller = new UserController();
      const result = controller.searchEndpoint({ url: "/caminho-inexistente" }, {});
      assert.equal(result, false);

    });
  });

  describe("UserController - Métodos GETs e POSTs", () => {

    const methodWhitParams = [
      { name: "getRegisterPage", params: ["src/views/template/register.html", "", "text/html"] }
    ];

    for (let method of methodWhitParams) {
      it(`O método ${method.name} deve chamar o método readAndResponseFile passando seus parâmetros`, (t) => {

        const controller = new UserController();
        const readAndResponseFile = t.mock.method(controller, "readAndResponseFile", () => { });
        const response = "";

        controller[method.name](response);

        assert.deepEqual(readAndResponseFile.mock.calls[0].arguments, method.params);

      });
    }

  });

});


