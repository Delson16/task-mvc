import test from "node:test";
import assert from "node:assert";

const urlBase = "http:localhost:3000/";


test("Deve retornar status 200 ok com html no corpo da resposta para o domínio '/'", async () => {

  let response = await fetch(urlBase);
  let body = await response.text();

  assert(response.ok);
  assert(body.length > 0);
  assert(response.headers.get("Content-type"), "text/css");
});

test("Deve retornar status 200 ok com css no corpo da resposta para o domínio /css/style.css", async () => {

  let response = await fetch(urlBase + "css/style.css");
  let body = await response.text();

  assert(response.ok);
  assert(body.length > 0);
  assert.equal(response.headers.get("Content-type"), "text/css");

});

test("Deve retornar status 200 ok com uma png no corpo da reposta para o domímnio /img/linkedin.png", async () => {

  let response = await fetch(urlBase + "img/linkedin.png");
  let body = await response.bytes();

  assert(response.ok);
  assert(body.length > 0);
  assert.equal(response.headers.get("Content-type"), "image/png");

});

test("Deve retornar status 200 ok com uma png no corpo da reposta para o domímnio /img/git.png", async () => {

  let response = await fetch(urlBase + "img/git.png");
  let body = await response.bytes();

  assert(response.ok);
  assert(body.length > 0);
  assert.equal(response.headers.get("Content-type"), "image/png");

});







