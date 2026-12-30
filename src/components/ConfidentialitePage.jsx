import Navbar from './Navbar'
import Footer from './Footer'
import SEO from './SEO'
import './ConfidentialitePage.css'

export default function ConfidentialitePage() {
  return (
    <>
      <SEO
        title="Politique de confidentialité"
        description="Politique de confidentialité d'IMMI Négoce : données reçues par les formulaires du site, services externes et vos droits."
        url="https://immi-negoce.ma/politique-de-confidentialite"
      />
      <Navbar />
      <main className="confid-wrapper">
        <article className="confid-card">
          <h1>Politique de confidentialité</h1>
          <p className="confid-date">Dernière mise à jour : 30 décembre 2026</p>

          <h2>Responsable</h2>
          <p>
            IMMI Négoce, Avenue Al Qods, Témara, Maroc. Contact :{' '}
            <a href="mailto:immi.negoce@gmail.com">immi.negoce@gmail.com</a> –{' '}
            <a href="tel:+212661695551">0661 695 551</a>.
          </p>

          <h2>Données reçues par le site</h2>
          <p>Quand vous utilisez nos formulaires de contact ou de devis, nous recevons les informations que vous saisissez :</p>
          <ul>
            <li><strong>Formulaire de contact :</strong> nom, email, sujet, message et, si vous l'indiquez, téléphone.</li>
            <li><strong>Formulaire de devis :</strong> nom, email, téléphone, articles demandés et, si vous les indiquez, société, quantités et message.</li>
          </ul>
          <p>
            Elles servent uniquement à répondre à votre demande et à assurer le suivi commercial. Les formulaires
            sont transmis par le service EmailJS. Nous ne vendons pas vos données.
          </p>

          <h2>Services externes</h2>
          <p>
            Le site utilise Cloudflare et Google Fonts, et peut afficher des contenus YouTube et Google Maps. Si vous
            nous écrivez par WhatsApp, vos messages passent par ce service. Ces services appliquent leurs propres règles.
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l'accès, la correction ou la suppression de vos données, ou vous opposer à leur
            utilisation, en écrivant à <a href="mailto:immi.negoce@gmail.com">immi.negoce@gmail.com</a>, conformément
            à la loi marocaine n° 09-08.
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
