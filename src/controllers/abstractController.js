import fs from "node:fs";
import ExceptionHanlder from "../error/exceptionHandler.js";

export default class AbstractController {

  constructor() {
    this.exceptionHandlder = new ExceptionHanlder();
    this.fs = fs;
  }

  searchEndpoint() {
    throw new Error("This method must be implement");
  }

  readAndResponseFile(filename, response, contentType) {

    if (filename === undefined || response === undefined || contentType === undefined) {
      throw new Error("Filename, response and contentType parameters cannot be undefined");
    }

    let stream = this.fs.createReadStream(filename);

    stream.once("readable", () => {
      response.setHeader("Content-type", contentType);
      response.writeHead(200);
      stream.pipe(response);
    });

    stream.on("error", (e) => {
      this.exceptionHandlder.responseError(e, response);
    });
  };


}

