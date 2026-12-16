import AbstractController from "./abstractController.js";

export default class HomeController extends AbstractController {

  constructor() {
    super();
  }

  searchEndpoint(request, response) {

    // Implementar regex para conseguir pegar as urls terminadas em css/styele para as demais página conseguir o mesmo estilo

    if (request.url === "/" && request.method === "GET") {
      this.getHomePage(response);
      return true;
    } else if (request.url.search(/\/css\/style.css$/) !== -1 && request.method === "GET") {
      this.getStyleDefault(response);
      return true;
    } else if (request.url.search(/\/img\/linkedin.png$/) !== -1 && request.method === "GET") {
      this.getPngLinkedin(response);
      return true;
    } else if (request.url.search(/\/img\/git.png$/) !== -1 && request.method === "GET") {
      this.getPngGit(response);
      return true;
    } else {
      return false;
    }

  }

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


