export default function PortfolioJuridico() {
  return (
    <main className="min-h-screen bg-white text-gray-900 p-8">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-2">Italo Correa</h1>
        <p className="text-lg text-gray-600">Portfólio de Conteúdos Jurídicos</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          title="Artigos Jurídicos"
          description="Análises e estudos sobre temas atuais do Direito."
        />
        <Card
          title="Modelos de Petições"
          description="Documentos prontos para adaptação e uso profissional."
        />
        <Card
          title="Pareceres Técnicos"
          description="Opiniões fundamentadas sobre questões jurídicas complexas."
        />
        <Card
          title="Vídeos Explicativos"
          description="Conteúdo em vídeo para auxiliar na compreensão de temas jurídicos."
        />
        <Card
          title="Apostilas e Guias"
          description="Materiais de apoio para estudantes e profissionais do Direito."
        />
        <Card
          title="Consultoria Jurídica"
          description="Serviços de orientação e aconselhamento jurídico."
        />
      </section>

      <footer className="mt-16 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Italo Correa. Todos os direitos reservados.
      </footer>
    </main>
  );
}

function Card({ title, description }) {
  return (
    <div className="bg-gray-100 p-6 rounded-2xl shadow">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p>{description}</p>
    </div>
  );
}
