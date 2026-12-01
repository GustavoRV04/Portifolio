import { Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";

export default function ContactPage() {
  return (
    <main className="container page contact-page">
      <header>
        <p className="catalog-status"><span />Canal seguro aberto</p>
        <h1>Iniciar conexão // Contato</h1>
        <p>Aberto para oportunidades de estágio, vagas júnior e projetos acadêmicos.</p>
      </header>
      <div className="contact-grid">
        <aside className="contact-sidebar">
          <article><Mail size={20} /><div><small>Profissional</small><strong>{profile.email}</strong></div></article>
          <article><div><small>GitHub</small><a href={profile.github}>{profile.github}</a></div></article>
        </aside>
        <form className="contact-form" action={`mailto:${profile.email}`} method="post" encType="text/plain">
          <label>Nome completo<input name="name" required /></label>
          <label>Email de retorno<input type="email" name="email" required /></label>
          <label>Contexto da transmissão<select name="context" required><option value="">Selecione uma categoria</option><option>Estágio</option><option>Vaga júnior</option><option>Projeto acadêmico</option></select></label>
          <label>Mensagem<textarea name="message" rows={6} required /></label>
          <button className="button button-primary" type="submit">Transmitir mensagem <Send size={16} /></button>
        </form>
      </div>
    </main>
  );
}
