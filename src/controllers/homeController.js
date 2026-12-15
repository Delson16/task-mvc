import fs from "node:fs";
import ExceptionHanlder from "../error/exceptionHandler.js";

export default class HomeController {

  constructor() {
    this.exceptionHandlder = new ExceptionHanlder();
    this.fs = fs;
  }

  searchEndpoint(request, response) {

    switch (request.url) {
      case "/":
        this.getHomePage(response);
        return true;
      case "/css/style.css":
        this.getStyleDefault(response);
        return true;
      case "/img/linkedin.png":
        this.getPngLinkedin(response);
        return true;
      case "/img/git.png":
        this.getPngGit(response);
        return true;
      default:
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


