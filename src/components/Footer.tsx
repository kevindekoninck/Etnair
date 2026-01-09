import { useRef } from "react";

function Footer() {
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const openModal = () => modalRef.current?.showModal();
  const closeModal = () => modalRef.current?.close();

  return (
    <footer className="dark:bg-[#1F1F2A] bg-[#f3efe0] dark:text-white text-black rubik p-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* À propos */}
        <div>
          <h3 className="font-bold text-xl mb-2">À propos</h3>
          <p className="text-gray-400 text-sm">
            Etnair est une plateforme d’annonces de logements fictifs, réalisée
            dans le cadre d’un projet étudiant.
          </p>
        </div>

        {/* Liens rapides */}
        <div>
          <h3 className="font-bold text-xl mb-2">Liens rapides</h3>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>
              <a href="/" className="hover:text-white transition">
                Accueil
              </a>
            </li>
            <li>
              <a href="/principale" className="hover:text-white transition">
                Annonces
              </a>
            </li>
            <li>
              <a href="/reservation" className="hover:text-white transition">
                Réservations
              </a>
            </li>
            <li>
              <button
                onClick={openModal}
                className="underline hover:text-gray-300 transition"
              >
                Mentions légales
              </button>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-xl mb-2">Contact</h3>
          <ul className="text-gray-400 text-sm space-y-1">
            <li>
              Email:{" "}
              <a href="mailto:contact@etnair.com" className="hover:text-white">
                contact@etnair.com
              </a>
            </li>
            <li>
              Téléphone:{" "}
              <a href="tel:+33123456789" className="hover:text-white">
                +33 1 23 45 67 89
              </a>
            </li>
            <li>Adresse: 123 Rue Étudiant, Paris, France</li>
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h3 className="font-bold text-xl mb-2">Réseaux sociaux</h3>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-white transition">
              🐦 Twitter
            </a>
            <a href="#" className="hover:text-white transition">
              📘 Facebook
            </a>
            <a href="#" className="hover:text-white transition">
              📸 Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Modal mentions légales */}
      <dialog
        ref={modalRef}
        className="m-auto inset-0 p-6 rounded-xl dark:bg-[#1F1F2A] bg-[#f3efe0] dark:text-white text-black  backdrop:bg-black/50 border border-white/20 shadow-2xl max-w-lg w-full text-center"
      >
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold border-b border-white/20 pb-2">
            Mentions légales
          </h2>
          <p className="text-sm italic text-gray-300">
            Ce site est un projet étudiant réalisé à des fins pédagogiques et ne
            poursuit aucun but commercial.
          </p>
          <p className="text-sm mt-2">
            Responsables du projet : Rachid NAJARI, Kévin De Koninck, Reyan
            BERGI, Damien Le Caillec, Harris Mohammad
          </p>
          <p className="text-xs text-gray-400 mt-4">
            Les données utilisées sur ce site sont fictives et utilisées
            uniquement à des fins pédagogiques.
          </p>
          <button
            onClick={closeModal}
            className="mt-4 bg-white text-[#1F1F2A] px-4 py-2 rounded font-bold hover:bg-gray-200 transition-colors"
          >
            Fermer
          </button>
        </div>
      </dialog>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-sm mt-4">
        © 2025 Etnair — Projet étudiant ETNA. Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;
