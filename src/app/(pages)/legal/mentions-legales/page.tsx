import type { Metadata } from "next";
import { LegalPageShell } from "../_components/LegalPageShell";

export const metadata: Metadata = {
  title: "Mentions légales | BestReservs",
  description:
    "Retrouvez les informations relatives à l’éditeur et à la publication de BestReservs.",
};

export default function LegalNoticePage() {
  return (
    <LegalPageShell
      title="Mentions légales"
      intro="Les informations ci-dessous identifient l’éditeur de BestReservs et les principaux éléments relatifs à la publication du site."
    >
      <section>
        <h2>Éditeur du site</h2>
        <dl>
          <div>
            <dt>Nom publié</dt>
            <dd>BestReservs</dd>
          </div>
          <div>
            <dt>Forme juridique et dénomination enregistrée</dt>
            <dd>À compléter selon les documents d’immatriculation.</dd>
          </div>
          <div>
            <dt>Immatriculation (RCCM) et identifiant fiscal (IFU)</dt>
            <dd>Informations à communiquer.</dd>
          </div>
          <div>
            <dt>Adresse</dt>
            <dd>
              Boulevard de la Marina, Cotonou, Bénin — adresse du siège légal
              à confirmer.
            </dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              <a href="mailto:contact@bestreservs.com">
                contact@bestreservs.com
              </a>
              {" · "}
              <a href="tel:+2290196204595">+229 0196204595</a>
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2>Direction de la publication</h2>
        <p>Nom du directeur ou de la directrice de publication à renseigner.</p>
      </section>

      <section>
        <h2>Hébergement et services techniques</h2>
        <p>
          Les coordonnées de l’hébergeur du site et de l’API, ainsi que la liste
          des prestataires de paiement, de stockage et d’envoi de courriels,
          seront complétées après confirmation des services utilisés en
          production.
        </p>
      </section>

      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          Les éléments de marque BestReservs et les contenus produits pour le
          site sont protégés par les règles applicables. Les annonces, images
          et informations fournis par les établissements restent sous la
          responsabilité de leurs auteurs ou titulaires de droits. Toute
          réutilisation non autorisée peut être signalée à{" "}
          <a href="mailto:contact@bestreservs.com">contact@bestreservs.com</a>.
        </p>
      </section>

      <section>
        <h2>Plateforme intermédiaire</h2>
        <p>
          BestReservs facilite la découverte et la réservation d’hébergements,
          de restaurants, de loisirs et de maisons à louer. Les informations
          relatives à chaque prestation sont fournies par l’établissement
          concerné; les conditions applicables sont présentées dans son annonce
          et dans le parcours de réservation.
        </p>
      </section>

      <section>
        <h2>Droit applicable</h2>
        <p>
          Le droit applicable et les modalités de règlement des litiges
          doivent être confirmés avant publication définitive. Les droits
          impératifs dont bénéficient les utilisateurs demeurent préservés.
        </p>
      </section>
    </LegalPageShell>
  );
}
