import profile from "../assets/ma photo.jpeg"

function About() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">

      <div className="max-w-4xl grid md:grid-cols-2 gap-10 items-center">

        {/* IMAGE */}
        <img
          src={profile}
          alt="profil"
          className="rounded-2xl w-full shadow-lg border border-gray-800"
        />

        {/* TEXTE */}
        <div>
          <h1 className="text-4xl font-bold mb-4">À propos de moi</h1>

          <p className="text-gray-400 leading-relaxed">
            Actuellement étudiant en licence en développement web et applications mobiles, je développe 
            des compétences solides en conception, développement et optimisation d’applications numériques. 
            Mon parcours académique m’a permis d’acquérir une bonne maîtrise des technologies web modernes 
            ainsi qu’une compréhension approfondie des principes de conception logicielle et de l’expérience utilisateur.

        Rigoureux et orienté résultats, je m’attache à produire un code propre, maintenable et performant. 
        Je porte une attention particulière à la qualité des interfaces ainsi qu’à l’efficacité des 
        solutions proposées, en veillant à répondre aux besoins utilisateurs de manière pertinente et 
        structurée.

        Au cours de mes projets académiques et personnels, j’ai su développer mon autonomie,
        mon esprit d’analyse et ma capacité à m’adapter rapidement à de nouveaux environnements techniques.
        Passionné par l’innovation, je m’inscris dans une démarche d’apprentissage continu afin de rester 
        en phase avec les évolutions du secteur.

        Mon objectif est d’intégrer des projets ambitieux au sein d’équipes dynamiques, 
       où je pourrai mettre à profit mes compétences, tout en continuant à progresser et à 
       contribuer activement à la réalisation de solutions digitales à forte valeur ajoutée.

          </p>
        </div>

      </div>

    </div>
  )
}

export default About