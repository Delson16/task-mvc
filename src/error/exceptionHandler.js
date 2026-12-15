import NotFoundContent from "./notFoundContent.js";

export default class ExceptionHanlder {

  constructor() { }

  responseError(error, response) {

    if (error instanceof NotFoundContent) {
      response.setHeader("Content-type", "text/plain; charset=UTF-8");
      response.writeHead(404);
      response.end(error.message);
    } else {
      response.setHeader("Content-type", "text/plain; charset=UTF-8");
      response.writeHead(500);
      response.end("Internal server error: " + error.message);
    }
  }
}

