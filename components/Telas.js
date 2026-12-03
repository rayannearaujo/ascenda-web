import { telas } from "@/lib/site";

// Colunas de telas passando na vertical, desfocadas no fundo do hero
function Coluna({ itens, classe }) {
  const lista = [...itens, ...itens]; // duplicado para o loop não ter emenda
  return (
    <div className={`col ${classe}`}>
      <div className="faixa">
        {lista.map((src, i) => <img key={i} src={src} alt="" loading={i < 4 ? "eager" : "lazy"} />)}
      </div>
    </div>
  );
}

export default function Telas() {
  const q = (n) => telas.filter((_, i) => i % 4 === n);
  return (
    <div className="trilhos" aria-hidden="true">
      <div className="lado">
        <Coluna itens={q(0)} classe="" />
        <Coluna itens={q(1)} classe="desce devagar" />
      </div>
      <div className="lado lado-dir">
        <Coluna itens={q(2)} classe="desce" />
        <Coluna itens={q(3)} classe="devagar" />
      </div>
    </div>
  );
}
