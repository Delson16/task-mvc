import http from "node:http";
import HomeController from "./controllers/homeController.js";
import ExceptionHandler from "./error/exceptionHandler.js";
import NotFoundContent from "./error/notFoundContent.js";
import UserController from "./controllers/userController.js";

const home = new HomeController();
const user = new UserController();
const controllers = [home, user];

const server = http.createServer();
const port = 3000;

server.listen(port);

console.log("Servidor ouvindo na porta: ", port);

server.on("request", (request, response) => {

  console.log(request.url);
  console.log(request.method);

  try {
    let findEndpoint = false;

    for (let controller of controllers) {
      if (controller.searchEndpoint(request, response) !== false) {
        findEndpoint = true;
      };
    }
    if (!findEndpoint) {
      throw new NotFoundContent();
    }

  } catch (e) {
    const exceptionHanlder = new ExceptionHandler();
    exceptionHanlder.responseError(e, response);
  }

});
