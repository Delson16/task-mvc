export default class NotFoundContent extends Error {
  constructor(message = "Conteúdo não encontrado") {
    super(message);
  }
}

