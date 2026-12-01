import Image from "next/image";
import Link from "next/link";
import { Download, Rocket, UserRound } from "lucide-react";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section className="hero">
      {profile.heroVideo ? (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
          <source src={profile.heroVideo} type="video/mp4" />
          Seu navegador não oferece suporte a vídeos em HTML.
        </video>
      ) : null}
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="availability"><span />Disponível para estágio ou júnior <b>|</b> {profile.location}</div>
          <p className="hero-eyebrow"><span aria-hidden="true">{"//"}</span> ARQUITETURA DE SISTEMAS &amp; ENGENHARIA MODERNA</p>
          <h1>{profile.role}</h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <Link href="/projetos" className="button button-primary">
              <Rocket size={18} /> Explorar projetos
            </Link>
            <Link href="/sobre" className="button button-secondary">
              <Download size={18} /> Conhecer trajetória
            </Link>
          </div>
        </div>
        <div className="portrait-frame">
          {profile.portraitImage ? (
            <Image
              src={profile.portraitImage}
              alt={`Foto de ${profile.name}`}
              fill
              priority
              sizes="(max-width: 700px) 70vw, 320px"
              className="portrait-image"
            />
          ) : (
            <div className="portrait-placeholder">
              <UserRound aria-hidden="true" />
              <span>Foto de perfil</span>
              <small>Adicione sua foto em public/images/profile</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
