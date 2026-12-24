import { INPI_HOME_URL } from './product.js'

export const faqItems = [
  {
    question: 'Preciso saber algo de direito para entender o livro?',
    answer: 'Não. O guia foi escrito em linguagem simples, para quem nunca fez um registro.',
  },
  {
    question: 'O livro garante que minha marca será registrada?',
    answer:
      'Não. Quem analisa e decide é o INPI. O guia ajuda você a evitar erros comuns e a montar um pedido mais bem preparado.',
  },
  {
    question: 'Quanto custam as taxas do INPI?',
    answer:
      'As taxas são cobradas pelo INPI e mudam com o tempo. O livro explica quais são e quando pagar. Confira os valores na tabela de retribuições vigente do INPI.',
    answerHtml: `As taxas são cobradas pelo INPI e mudam com o tempo. O livro explica quais são e quando pagar. Confira os valores na <a href="${INPI_HOME_URL}" target="_blank" rel="noopener noreferrer" class="text-brand-secondary underline hover:text-brand-secondary-dark">tabela de retribuições vigente do INPI</a>.`,
  },
  {
    question: 'Esta é a edição mais recente?',
    answer: 'Sim, esta é a 2ª edição.',
  },
  {
    question: 'O livro substitui um advogado ou agente de propriedade industrial?',
    answer:
      'Não. Para casos simples, ele ajuda você a fazer o processo com mais segurança. Em casos complexos (oposição, disputa, marca internacional), procure um profissional.',
  },
  {
    question: 'Como recebo o e-book?',
    answer:
      'A compra é feita na Amazon e o livro chega no seu Kindle ou no app Kindle (celular, tablet ou computador).',
  },
  {
    question: 'Posso ler sem ter um Kindle?',
    answer: 'Sim. Basta instalar o app Kindle, que é gratuito, no celular ou no computador.',
  },
]
