const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");
const pdfParseModule = require("pdf-parse");

const PADRAO_PDF_PEDIDO = /^swag-labs-order-\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.pdf$/;

async function extrairDadosPdf(buffer) {
  if (typeof pdfParseModule === "function") {
    const dados = await pdfParseModule(buffer);
    return {
      numpages: dados.numpages ?? dados.numPages ?? 0,
      text: dados.text ?? "",
    };
  }

  if (typeof pdfParseModule?.default === "function") {
    const dados = await pdfParseModule.default(buffer);
    return {
      numpages: dados.numpages ?? dados.numPages ?? 0,
      text: dados.text ?? "",
    };
  }

  const PDFParseClass = pdfParseModule?.PDFParse || pdfParseModule?.default?.PDFParse;
  if (typeof PDFParseClass === "function") {
    const parser = new PDFParseClass({ data: buffer });
    const textResult = typeof parser.getText === "function" ? await parser.getText() : null;
    const infoResult = typeof parser.getInfo === "function" ? await parser.getInfo() : null;
    if (typeof parser.destroy === "function") {
      await parser.destroy();
    }
    const texto = typeof textResult === "string" ? textResult : textResult?.text ?? "";
    const paginas = infoResult?.total ?? infoResult?.numPages ?? 1;
    return {
      numpages: paginas,
      text: texto,
    };
  }

  throw new Error("Não foi possível identificar a API exportada por 'pdf-parse'.");
}

function buscarPdfsOrdenados(pastaDownloads) {
  if (!fs.existsSync(pastaDownloads)) {
    return [];
  }

  return fs
    .readdirSync(pastaDownloads)
    .filter((nomeArquivo) => PADRAO_PDF_PEDIDO.test(nomeArquivo))
    .map((nomeArquivo) => {
      const caminhoCompleto = path.join(pastaDownloads, nomeArquivo);
      const stat = fs.statSync(caminhoCompleto);
      return {
        nome: nomeArquivo,
        caminho: caminhoCompleto,
        tamanho: stat.size,
        modificadoEm: stat.mtime.getTime(),
      };
    })
    .filter((arquivo) => arquivo.tamanho > 0)
    .sort((a, b) => b.modificadoEm - a.modificadoEm);
}

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    chromeWebSecurity: false,
    screenshotsFolder: "evidencias/automatizados/screenshots",
    setupNodeEvents(on, config) {
      on("task", {
        aguardarELerPdfPedido({ timestampMinimo = 0 } = {}) {
          const pastaDownloads = config.downloadsFolder;
          const tempoLimiteMs = 10000;
          const intervaloMs = 300;
          const inicio = Date.now();

          return new Promise((resolve, reject) => {
            function tentarLer() {
              const candidatos = buscarPdfsOrdenados(pastaDownloads).filter(
                (arq) => arq.modificadoEm >= timestampMinimo
              );

              if (candidatos.length > 0) {
                const maisRecente = candidatos[0];
                const buffer = fs.readFileSync(maisRecente.caminho);

                extrairDadosPdf(buffer)
                  .then((dadosPdf) => {
                    resolve({
                      nomeArquivo: maisRecente.nome,
                      caminho: maisRecente.caminho,
                      numpages: dadosPdf.numpages,
                      text: dadosPdf.text,
                    });
                  })
                  .catch((erro) => reject(erro));
                return;
              }

              if (Date.now() - inicio >= tempoLimiteMs) {
                reject(
                  new Error(
                    `Nenhum PDF no padrão swag-labs-order-*.pdf foi encontrado em "${pastaDownloads}" dentro de ${tempoLimiteMs}ms.`
                  )
                );
                return;
              }

              setTimeout(tentarLer, intervaloMs);
            }

            tentarLer();
          });
        },
      });
    },
  },
});
