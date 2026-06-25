:root {
    --verde-gramado: #2e7d32;
    --verde-claro: #4caf50;
    --amarelo-ouro: #fbc02d;
    --azul-selecao: #1565c0;
    --branco: #ffffff;
    --grafite: #212121;
    --cinza-claro: #f5f5f5;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: var(--cinza-claro);
    color: var(--grafite);
    line-height: 1.6;
}

/* Header & Hero (Temática de Estádio/Campo) */
header {
    background: linear-gradient(rgba(46, 125, 50, 0.85), rgba(21, 101, 192, 0.85)), 
                url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat;
    color: var(--branco);
    text-align: center;
    padding: 100px 20px;
    border-bottom: 8px solid var(--amarelo-ouro);
}

header h1 {
    font-size: 3rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

header p {
    font-size: 1.3rem;
    max-width: 800px;
    margin: 0 auto;
    font-weight: 300;
}

/* Container Principal */
.container {
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 20px;
}

/* Seção dos Times (Cards) */
.escalacao {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    margin-bottom: 50px;
}

.card-jogador {
    background: var(--branco);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    transition: transform 0.3s;
    border-top: 5px solid var(--verde-gramado);
}

.card-jogador:hover {
    transform: translateY(-5px);
}

.card-jogador img {
    width: 100%;
    height: 220px;
    object-fit: cover;
}

.card-conteudo {
    padding: 25px;
}

.card-conteudo h2 {
    color: var(--verde-gramado);
    margin-bottom: 15px;
    font-size: 1.5rem;
    display: flex;
    align-items: center;
    gap: 10px;
}

.badge {
    background-color: var(--amarelo-ouro);
    color: var(--grafite);
    font-size: 0.8rem;
    padding: 3px 8px;
    border-radius: 20px;
    font-weight: bold;
}

/* Painel Tático / Placar Interativo */
.painel-tatico {
    background: linear-gradient(135deg, #1b5e20, #0d47a1);
    color: var(--branco);
    border-radius: 15px;
    padding: 40px;
    text-align: center;
    margin-bottom: 50px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
}

.painel-tatico h2 {
    margin-bottom: 20px;
    text-transform: uppercase;
}

.placar {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
    margin: 30px 0;
    font-size: 2.5rem;
    font-weight: bold;
}

.score-box {
    background: rgba(255,255,255,0.2);
    padding: 15px 30px;
    border-radius: 10px;
    border: 2px solid var(--amarelo-ouro);
}

.botoes-taticos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 15px;
    margin-top: 25px;
}

.btn-jogada {
    background-color: var(--amarelo-ouro);
    color: var(--grafite);
    border: none;
    padding: 12px 24px;
    font-size: 1rem;
    font-weight: bold;
    border-radius: 25px;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-jogada:hover {
    background-color: var(--branco);
    color: var(--verde-gramado);
    transform: scale(1.05);
}

.feedback-tatico {
    margin-top: 20px;
    font-style: italic;
    min-height: 50px;
    color: #e0e0e0;
}

/* Rodapé */
footer {
    background-color: var(--grafite);
    color: var(--branco);
    text-align: center;
    padding: 30px 20px;
    margin-top: 60px;
    border-top: 5px solid var(--azul-selecao);
}

footer p {
    font-size: 0.9rem;
    opacity: 0.8;
}
