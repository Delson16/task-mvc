import { describe, it, mock } from "node:test";
import assert from "node:assert";
import { PassThrough } from "node:stream";
import AbstractController from "../../../src/controllers/abstractController.js";

const controller = new AbstractController();

describe("abstractController - searchEndpoint", () => {

  it("Deve lançar uma exceção quando o método searchEndpoint for chamado", () => {

    assert.throws(() => {
      controller.searchEndpoint();
    });

  });

})

describe("AbstractController - readAndResponseFile", () => {

  const mockResponse = new PassThrough();
  mockResponse.writeHead = mock.fn(() => { });
  mockResponse.setHeader = mock.fn(() => { });

  it("Deve prencher o response com status 200, content-type e fazer um pipe de um arquivo como resposta", () => {

    const mockStreamFile = new PassThrough();
    const mockCreateReadStream = mock.method(controller.fs, "createReadStream", () => { return mockStreamFile; });
    let data = "";
    mockResponse.on("data", (chunk) => { data += chunk });

    controller.readAndResponseFile("template/index.html", mockResponse, "text/html");

    mockStreamFile.write("conteúdo");
    mockStreamFile.end();

    assert.equal(mockCreateReadStream.mock.calls[0].arguments[0], "template/index.html");
    assert.deepEqual(mockResponse.setHeader.mock.calls[0].arguments, ["Content-type", "text/html"]);
    assert.equal(mockResponse.writeHead.mock.calls[0].arguments[0], 200);
    mockResponse.on("end", () => { assert.equal(data, "conteúdo") });
  });

  it("Deve lançar um erro para o excpetion handler no evento de 'error' do stream", () => {
    const mockStreamFile = new PassThrough();
    mock.method(controller.fs, "createReadStream", () => { return mockStreamFile; });

    const mockResponseError = mock.method(controller.exceptionHandlder, "responseError", () => { });

    controller.readAndResponseFile("template/index.html", mockResponse, "text/plain");
    const error = new Error("some error");
    mockStreamFile.emit("error", error);

    assert.deepEqual(mockResponseError.mock.calls[0].arguments, [error, mockResponse]);
  });

  it("Deve lançar um erro quando qualquer um dos parâmetros for undefined", () => {

    assert.throws(() => { controller.readAndResponseFile() });

  })

});

