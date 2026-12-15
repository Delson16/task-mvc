import { mock, describe, it } from "node:test";
import assert from "node:assert/strict";
import NotFoundContent from "../../../src/error/notFoundContent.js";
import ExceptionHanlder from "../../../src/error/exceptionHandler.js";

describe("ExceptionHanlder - responseError", () => {

  function createResponse() {

    let response = {};
    response.statusCode = null;
    response.headers = [];
    response.body = {};

    response.writeHead = mock.fn((code) => { response.statusCode = code });
    response.setHeader = mock.fn((name, value) => { response.headers.push(name, value) });
    response.end = mock.fn((value) => { response.body = value });

    return response;
  }

  it("Deve responder com status 404 uma mesagem de texto em caso do erro ser do tipo NotFoundContent", () => {

    const exceptionHandler = new ExceptionHanlder();
    const error = new NotFoundContent();
    const response = createResponse();
    exceptionHandler.responseError(error, response);

    assert.equal(response.statusCode, 404);
    assert.deepEqual(response.headers, ["Content-type", "text/plain; charset=UTF-8"]);
    assert.equal(response.body, error.message);
  });

  it("Em caso de erro genérico deve responder com 500 e mensagem de texto com erro.message", () => {

    const exceptionHandler = new ExceptionHanlder();
    const error = new Error("mensagem de erro");
    const response = createResponse();
    exceptionHandler.responseError(error, response);

    assert.equal(response.statusCode, 500);
    assert.deepEqual(response.headers, ["Content-type", "text/plain; charset=UTF-8"]);
    assert.equal(response.body, error.message);

  })



});


