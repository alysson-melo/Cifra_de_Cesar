const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function cifraDeCesar(texto, deslocamento) {
    let resultado = ""

    for (let i = 0; i < texto.length; i++) {
        let char = texto[i]

        if (char >= "A" && char <= "Z") {
            let codigo = ((char.charCodeAt(0) - 65 + deslocamento + 26) % 26) + 65
            resultado += String.fromCharCode(codigo)
        }
        else if (char >= "a" && char <= "z") {
            let codigo = ((char.charCodeAt(0) - 97 + deslocamento + 26) % 26) + 97
            resultado += String.fromCharCode(codigo)
        }
        else {
            resultado += char
        }
    }

    return resultado
}

rl.question("Digite o texto: ", (texto) => {
    rl.question("Digite o deslocamento (ex: 3): ", (desloc) => {
        let deslocamento = parseInt(desloc)

        rl.question("Deseja codificar ou decodificar? (c/d): ", (opcao) => {
            let resultado

            if (opcao.toLowerCase() === "c") {
                resultado = cifraDeCesar(texto, deslocamento)
                console.log("\nTexto codificado:", resultado)
            } else if (opcao.toLowerCase() === "d") {
                resultado = cifraDeCesar(texto, -deslocamento)
                console.log("\nTexto decodificado:", resultado)
            } else {
                console.log("\nOpção inválida. Use 'c' para codificar ou 'd' para decodificar.")
            }

            rl.close()
        })
    })
})