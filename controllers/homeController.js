import fs from "node:fs";

export default class HomeController {

  constructor() { }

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

  getHomePage(response) {

    let stream = fs.createReadStream("views/template/index.html");

    stream.once("readable", () => {
      response.setHeader("Content-type", "text/html");
      response.writeHead(200);
      stream.pipe(response);
    });

    stream.on("error", (e) => {
      throw new e;
    });
  }

  getStyleDefault(response) {
    let stream = fs.createReadStream("views/static/css/style.css");

    stream.once("readable", () => {
      response.setHeader("Content-type", "text/css");
      response.writeHead(200);
      stream.pipe(response);
    });

    stream.on("error", (e) => {
      throw new e;
    })
  };

  getPngLinkedin(response) {
    let stream = fs.createReadStream("views/static/img/linkedin.png");

    stream.once("readable", () => {
      response.setHeader("Content-type", "image/png");
      response.writeHead(200);
      stream.pipe(response);
    });

    stream.on("error", (e) => {
      throw e;
    });
  }

  getPngGit(response) {
    let stream = fs.createReadStream("views/static/img/git.png");

    stream.once("readable", () => {
      response.setHeader("Content-type", "image/png");
      response.writeHead(200);
      stream.pipe(response);
    });

    stream.on("error", (e) => {
      throw e;
    });
  }

}


