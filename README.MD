# API Minimal Formula 1

Essa API mínima tem como objetivo retornar, por meio dos verbos GET implementados para requisições, informações sobre a Fórmula 1.

## Funcionalidades

Como bem descrito anteriormente, a API retirna dados básicos da fórmula 1 por meio das requisições GET que possui implementadas:

- Mostrar piloto: Essa requisição retorna os dados de um determinado cliente que se encontra cadastrado. O endpoint dessa requisição é `/driver/{id}`, onde o ID é o de seu respectivo piloto. A resposta a API é semelhante a esta:

```JSON
    { id: 2, name: "Lewis Hamilton", team: "Ferrari" },

```

- Mostrar equipes: Essa requisição por sua retorna todas as equipes que se encontram cadastradas no sistema através do endpoint `/teams`. A resposta da API será semelhante ao seguinte formato:

```JSON
    { id: 1, name: "McLaren", base: "United Kingdom" },
    { id: 2, name: "Mercedes", base: "United Kingdom" },
    { id: 3, name: "Red Bull", base: "United Kingdom" }
```

- Mostrar pilotos, tem por sua vez listar todos os pilotos, através do endpoint `/drivers`, sendo os dados servidos de maneira semelhante a esta:

```JSON
    { id: 1, name: "Max", team: "Red Bull" },
    { id: 2, name: "Lewis Hamilton", team: "ferrari" },
    { id: 3, name: "Norrid", team: "McLaren" }
```

## Contato do desenvolvedor

Email: lorran.nazareth@gmail.com

LinkedIn: www.linkedin.com/in/lorrannazareth/