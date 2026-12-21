import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "../_components/LegalPageShell";

export const metadata: Metadata = {
  title: "Conditions d’utilisation | BestReservs",
  description:
    "Consultez les conditions d’utilisation de la plateforme BestReservs.",
};

export default function TermsOfUsePage() {
  return (
    <LegalPageShell
      title="Conditions d’utilisation"
      intro="Ces conditions encadrent l’accès à BestReservs et l’utilisation de ses services de découverte et de réservation d’hébergements, de restaurants, de loisirs et de maisons à louer."
    >
      <section>
        <h2>1. Objet et acceptation</h2>
        <p>
          BestReservs est une plateforme intermédiaire qui facilite la
          découverte d’établissements et la mise en relation entre les clients
          et les professionnels. En naviguant sur le site, en créant un compte
          ou en effectuant une réservation, vous acceptez les présentes
          conditions et les règles affichées pour le service concerné.
        </p>
      </section>

      <section>
        <h2>2. Comptes et sécurité</h2>
        <p>
          Les informations fournies lors de la création d’un compte doivent
          être exactes et à jour. Vous êtes responsable de la confidentialité
          de vos identifiants et des actions effectuées depuis votre compte.
          Contactez BestReservs sans délai si vous suspectez un accès non
          autorisé.
        </p>
      </section>

      <section>
        <h2>3. Réservations et rôle des établissements</h2>
        <p>
          Les offres, disponibilités, descriptions, tarifs et conditions
          particulières sont publiés par les établissements. Le professionnel
          concerné demeure responsable de l’exactitude de son offre et de la
          fourniture de la prestation. BestReservs facilite le parcours de
          réservation, sans se substituer à l’établissement.
        </p>
        <p>
          Une demande de réservation est soumise à la disponibilité et aux
          étapes de confirmation indiquées dans le parcours concerné. Avant de
          payer, vérifiez les dates, le nombre de personnes, le prix total et
          les conditions propres à l’établissement.
        </p>
      </section>

      <section>
        <h2>4. Prix, paiements et annulations</h2>
        <p>
          Le prix applicable et les frais éventuels sont présentés avant la
          validation du paiement. Le traitement du paiement peut être confié à
          un prestataire spécialisé. Les règles d’annulation et de
          remboursement applicables à une réservation sont celles présentées
          par l’établissement et dans le parcours de réservation, sous réserve
          des droits impératifs prévus par la loi applicable.
        </p>
        <p>
          Pour toute difficulté liée à un paiement ou à une réservation,
          contactez-nous à{" "}
          <a href="mailto:contact@bestreservs.com">contact@bestreservs.com</a>{" "}
          en indiquant votre référence de réservation.
        </p>
      </section>

      <section>
        <h2>5. Espace propriétaire</h2>
        <p>
          L’accès propriétaire est soumis à la validation du compte et des
          justificatifs demandés. Un propriétaire peut gérer les établissements
          qui lui appartiennent, notamment les hébergements et les maisons à
          louer. L’administration peut également créer et gérer les
          établissements relevant de son périmètre. Chaque propriétaire reste
          responsable des contenus, prix, disponibilités et informations qu’il
          publie.
        </p>
      </section>

      <section>
        <h2>6. Utilisation acceptable</h2>
        <p>
          Vous vous engagez à ne pas utiliser la plateforme à des fins
          frauduleuses, à ne pas porter atteinte aux droits d’autrui et à ne
          pas tenter de perturber son fonctionnement ou d’accéder aux comptes,
          données ou ressources d’autres utilisateurs.
        </p>
      </section>

      <section>
        <h2>7. Disponibilité et évolution du service</h2>
        <p>
          BestReservs peut faire évoluer ou interrompre temporairement certaines
          fonctionnalités pour des raisons de maintenance, de sécurité ou
          d’amélioration. Les présentes conditions peuvent être mises à jour;
          la version en vigueur est publiée sur cette page.
        </p>
      </section>

      <section>
        <h2>8. Contact</h2>
        <p>
          Pour toute question relative à ces conditions, écrivez à{" "}
          <a href="mailto:contact@bestreservs.com">contact@bestreservs.com</a>{" "}
          ou consultez notre page <Link href="/contact">Contact</Link>.
        </p>
      </section>
    </LegalPageShell>
  );
}
