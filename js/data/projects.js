/* =====================================================
   PROJETS : la liste affichée dans la section "Projects".
   Pour AJOUTER un projet : copie le modèle ci-dessous, retire les "//" et remplis-le.
   Tant que la liste est vide, le message "Nothing finished to show yet" s'affiche.

   - title / description : soit un simple texte, soit { en: "...", fr: "..." }
   - tags : petites étiquettes (technos, domaines)
   - video / videoLight : (facultatif) animation en boucle. On donne le nom SANS extension :
       "img/nom" charge img/nom.mp4, sinon img/nom.webm, et img/nom.jpg (image affichée avant la lecture).
       videoLight = version pour le thème clair (sinon la même vidéo pour les deux).
   - image : (facultatif) image fixe à la place d'une vidéo (capture d'écran)
   - imageAlt : texte alternatif du visuel
   - link : (facultatif) lien vers GitHub ou une démo
   ===================================================== */
window.App.projectsData = [

  {
    title: {
      en: "Tiny CNN on an FPGA",
      fr: "Petit CNN sur FPGA (DE10-Lite)"
    },
    description: {
      en: "A small digit-recognition CNN written from scratch in NumPy, shrunk 5.3x with filter pruning and 8-bit integers (96.6% on MNIST), then run in Verilog on a DE10-Lite board. No floating point, ~1.2 ms per image at 50 MHz, with predictions shown on the 7-segment displays.",
      fr: "Un petit réseau de neurones convolutif codé from scratch en NumPy, réduit 5,3x par élagage et entiers 8 bits (96,6 % sur MNIST), puis porté en Verilog sur une carte DE10-Lite. Zéro flottant, ~1,2 ms par image à 50 MHz, avec les prédictions sur les afficheurs 7 segments."
    },
    image: "img/tiny-cnn-fpga.jpg",
    imageAlt: {
      en: "A DE10-Lite FPGA board displaying image 16, true digit 9 and predicted digit 9 on its 7-segment displays",
      fr: "Une carte FPGA DE10-Lite affichant l'image 16, le chiffre attendu 9 et la prédiction 9 sur ses afficheurs 7 segments"
    },
    tags: ["Python", "NumPy", "Verilog", "FPGA", "DE10-Lite"],
    link: "https://github.com/otakilly/tiny-cnn-fpga"
  },

  {
    title: "Enhanced spinning donut",
    description: {
      en: "Messing around with 3D ASCII graphics in the terminal. Four shapes built from their parametric equations, spinning and blending into each other under a moving light. Just Python, NumPy and a bit of patience.",
      fr: "Je bidouille de la 3D en ASCII dans le terminal. Quatre objets construits à partir de leurs équations paramétriques, qui tournent et se transforment l'un en l'autre, sous une lumière mobile. Juste Python, NumPy et un peu de patience."
    },
    video: "img/donut-spin",              // thème sombre
    videoLight: "img/donut-spin-light",   // thème clair
    imageAlt: {
      en: "A spinning ASCII torus rendered in a terminal",
      fr: "Un tore ASCII en rotation dans un terminal"
    },
    tags: ["Python", "NumPy", "3D", "ASCII"],
    link: "https://github.com/otakilly/enhanced-spinning-donut/"
  },

  // {
  //   title: "Simulateur de filtre RC",
  //   description: {
  //     en: "Interactive Bode plot of an RC low-pass filter.",
  //     fr: "Diagramme de Bode interactif d'un filtre RC passe-bas."
  //   },
  //   tags: ["JavaScript", "Signal", "Électronique"],
  //   link: "https://github.com/ilyes-samhi/rc-filter"
  // },

];
