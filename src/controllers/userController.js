import AbstractController from "./abstractController.js";

export default class UserController extends AbstractController {

  constructor() {
    super();
  }

  searchEndpoint(request, response) {

    if (request.url === "/user/register" && request.method === "GET") {
      this.getRegisterPage(response);
      return true;
    } else {
      return false;
    }

  }

  getRegisterPage(response) {
    this.readAndResponseFile("src/views/template/register.html", response, "text/html");
  }


};

