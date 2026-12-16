import test from "node:test";
import assert from "node:assert";

const urlBase = "http:localhost:3000";

const requests = [
  { domain: "/user/register", contentType: "text/html" },
];

for (let request of requests) {

  test(`Deve retornar o status 200 ok com um ${request.contentType.split("/").pop()} no body para o domínio ${request.domain}`, async () => {

    let response = await fetch(urlBase + request.domain);
    let body = await response.text();

    assert(response.ok);
    assert(body.length > 0);
    assert(response.headers.get("Content-type"), request.contentType);

  });

}
