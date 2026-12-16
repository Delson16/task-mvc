import AbstractController from "./abstractController.js";

export default class HomeController extends AbstractController {

  constructor() {
    super();
  }

  searchEndpoint(request, response) {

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
    } else if (request.url.search(/\/js\/main.js$/) !== -1 && request.method === "GET") {
      this.getJsDefault(response);
      return true;
    } else if (request.url.search(/\/img\/openEye.png$/) !== -1 && request.method === "GET") {
      this.getPngOpenEye(response);
      return true;
    } else if (request.url.search(/\/img\/closeEye.png$/) !== -1 && request.method === "GET") {
      this.getPngCloseEye(response);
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

  getJsDefault(response) {
    this.readAndResponseFile("src/views/static/js/main.js", response, "text/javascript");
  }

  getPngOpenEye(response) {
    this.readAndResponseFile("src/views/static/img/openEye.png", response, "image/png");
  }

  getPngCloseEye(response) {
    this.readAndResponseFile("src/views/static/img/closeEye.png", response, "image/png");
  }

}


