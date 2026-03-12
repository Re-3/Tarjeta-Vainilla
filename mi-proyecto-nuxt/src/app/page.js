import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="menu-3d">
          <button className="menu-btn">
            <i className="fa-solid fa-bars"></i>
            Selecciones
            <i className="fa-solid fa-chevron-down arrow"></i>
          </button>

          <ul className="menu-list">
            <li><a href="#perfil">Perfil</a></li>
            <li><a href="#tecnicas">Habilidades Técnicas</a></li>
            <li><a href="#blandas">Habilidades Blandas</a></li>
            <li><a href="#proyectos">Proyectos</a></li>
            <li><a href="#formacion">Formación</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

      </main>
    </div>
  );
}
