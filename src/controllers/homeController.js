import fs from "node:fs";
import ExceptionHanlder from "../error/exceptionHandler.js";

export default class HomeController {

  constructor() {
    this.exceptionHandlder = new ExceptionHanlder();
    this.fs = fs;
  }

  searchEndpoint(request, response) {

    if (request.url === "/" && request.method === "GET") {
      this.getHomePage(response);
      return true;
    } else if (request.url === "/css/style.css" && request.method === "GET") {
      this.getStyleDefault(response);
      return true;
    } else if (request.url === "/img/linkedin.png" && request.method === "GET") {
      this.getPngLinkedin(response);
      return true;
    } else if (request.url === "/img/git.png" && request.method === "GET") {
      this.getPngGit(response);
      return true;
    } else {
      return false;
    }

  }

  readAndResponseFile(filename, response, contentType) {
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

  getHomePage(response) {
    this.readAndResponseFile("src/views/template/index.html", response, "text/html");
  }

  getStyleDefault(response) {
    this.readAndResponseFile("src/views/static/css/style.css", response, "text/css");
  }

  getPngLinkedin(response) {
    this.readAndResponseFile("src/views/static/img/linkedin.png", response, "image/png");
  }

  getPngGit(response) {
    this.readAndResponseFile("src/views/static/img/git.png", response, "image/png");
  }

}


