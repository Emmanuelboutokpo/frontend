import type { Metadata } from "next";
import { LegalPageShell } from "../_components/LegalPageShell";

export const metadata: Metadata = {
  title: "Politique de confidentialité | BestReservs",
  description:
    "Découvrez comment BestReservs utilise et protège les données personnelles.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="Politique de confidentialité"
      intro="Cette politique explique quelles données peuvent être utilisées lorsque vous naviguez sur BestReservs, créez un compte, publiez un établissement ou effectuez une réservation."
    >
      <section>
        <h2>1. Responsable du traitement</h2>
        <p>
          BestReservs, dont le siège est indiqué à Boulevard de la Marina,
          Cotonou, Bénin (adresse légale à confirmer), détermine les finalités
          de traitement décrites ici. Pour toute question ou demande relative à
          vos données, écrivez à{" "}
          <a href="mailto:bestreservs@gmail.com">bestreservs@gmail.com</a>.
        </p>
      </section>

      <section>
        <h2>2. Données concernées</h2>
        <p>Selon votre utilisation du service, les données peuvent comprendre :</p>
        <ul>
          <li>vos coordonnées et informations de compte;</li>
          <li>les informations nécessaires au traitement d’une réservation;</li>
          <li>
            les informations et justificatifs fournis dans le cadre d’une
            demande de compte propriétaire;
          </li>
          <li>
            les informations d’établissement, contenus, photos et équipements
            publiés par les propriétaires;
          </li>
          <li>
            les échanges avec le support et les données techniques nécessaires
            à la sécurité et au fonctionnement du service.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Finalités</h2>
        <p>Ces données sont utilisées pour :</p>
        <ul>
          <li>créer et sécuriser les comptes;</li>
          <li>gérer les demandes de réservation, paiements et notifications;</li>
          <li>
            transmettre aux établissements les informations utiles à
            l’exécution des réservations;
          </li>
          <li>examiner les demandes des propriétaires et administrer les annonces;</li>
          <li>répondre aux demandes d’assistance et respecter les obligations légales.</li>
        </ul>
      </section>

      <section>
        <h2>4. Destinataires et prestataires</h2>
        <p>
          Les données sont accessibles aux personnes autorisées de BestReservs.
          Les informations strictement nécessaires à une réservation peuvent
          être communiquées à l’établissement concerné. Des prestataires
          techniques peuvent intervenir pour l’hébergement, le stockage de
          fichiers, l’envoi de courriels et le traitement des paiements.
        </p>
        <p>
          La liste définitive des prestataires, leurs pays de traitement et les
          garanties applicables sont à confirmer avant publication définitive.
        </p>
      </section>

      <section>
        <h2>5. Conservation et sécurité</h2>
        <p>
          Les données sont conservées pendant la durée nécessaire à la
          fourniture du service, au suivi des réservations, à la gestion des
          comptes et au respect des obligations légales. Les durées précises
          dépendent de la catégorie de données et restent à formaliser.
        </p>
        <p>
          BestReservs met en œuvre des mesures destinées à limiter les accès
          non autorisés et à protéger les données. Aucun service en ligne ne
          pouvant garantir une sécurité absolue, protégez également vos
          identifiants et signalez tout incident suspect.
        </p>
      </section>

      <section>
        <h2>6. Vos droits</h2>
        <p>
          Selon la réglementation applicable, vous pouvez demander l’accès à
          vos données, leur rectification ou leur suppression, vous opposer à
          certains traitements ou en demander la limitation. Adressez votre
          demande à{" "}
          <a href="mailto:bestreservs@gmail.com">bestreservs@gmail.com</a>;
          BestReservs pourra demander des éléments permettant de vérifier votre
          identité.
        </p>
      </section>

      <section>
        <h2>7. Traceurs et stockage local</h2>
        <p>
          Le navigateur peut utiliser des mécanismes de stockage nécessaires
          à l’authentification, aux préférences et à la sécurité du service.
          Les informations relatives à d’éventuels traceurs facultatifs seront
          précisées ici si de tels outils sont activés.
        </p>
      </section>

      <section>
        <h2>8. Modifications</h2>
        <p>
          Cette politique peut être mise à jour pour refléter l’évolution du
          service ou des règles applicables. La date de mise à jour est
          indiquée en haut de page.
        </p>
      </section>
    </LegalPageShell>
  );
}
