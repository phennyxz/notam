# Atril — transição do NOTAL

Ambiente Saltim de escrita, leitura e estudo musical. A interface deriva do Capela e mantém a paleta e os componentes existentes. A autoridade musical é a [especificação Scripton](https://github.com/phennyxz/scripton); o processador é [Scripton.js](https://github.com/phennyxz/scripton/tree/61b1b9aacb2f6bd33f3d1f016232cae1215b0085/implementations/javascript), fixado por commit em package.json. O adaptador src/notam/core.js não contém parser próprio.

## Executar

```sh
cd notal
npm install
npm test
npm run dev
npm run build
```

## Primeira etapa de migração

A entrada Scripton permite editar, abrir e salvar a fonte, validar, inspecionar eventos e relações, ouvir alturas e durações nominais, e gerar candidatos de explicitação, normalização multiplicativa/divisiva e adensamento. Candidatos não substituem a fonte automaticamente; a comparação é apenas nominal observável. O motor não realiza técnicas nem relações acústicas.

Code legado, quadratura, partitura, arranjo e JSON ainda usam o modelo histórico Score. A projeção é cópia de trabalho explícita; rejeita relações, qualificações e alturas fora do executor em vez de descartá-las silenciosamente. Ainda não é bidirecional, nem a fonte é persistida dentro do JSON legado. Salve a fonte separadamente como .scripton. A próxima etapa é substituir o modelo musical interno e implementar projeções editáveis conservadoras.

A migração mantém o diretório notal/ e os nomes de caminhos históricos para evitar ruptura de implantação. O antigo corpus fica recuperável no histórico Git; os testes atuais verificam integração com a implementação Scripton.js, não estabelecem regras da linguagem. Não há homologação integral nem confirmação visual em navegador nesta etapa.
