import car from "@assets/lottie/7isaYUlhIt.json";
import { motion } from "framer-motion";
import Lottie from "lottie-react";

const HomeNewStudentSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col items-center overflow-x-hidden bg-primary px-4 py-8 md:px-6 md:py-10 xl:px-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <motion.h1
        className="mb-5 mt-5 w-full text-center text-[35px] text-white md:text-[65px] lg:w-8/12"
        variants={itemVariants}
      >
        Nouveau apprenant ?
      </motion.h1>

      <motion.p
        className="w-full text-center text-sm text-slate-300 md:text-base lg:w-8/12"
        variants={itemVariants}
      >
        Saisissez votre avenir avec le permis de conduire chez SMONI !
      </motion.p>

      <motion.div
        className="mt-10 flex w-full max-w-[1400px] flex-col items-center rounded-xl lg:mt-20 lg:flex-row-reverse"
        variants={containerVariants}
      >
        <motion.div
          className="w-full px-4 md:px-0 lg:w-1/2"
          variants={itemVariants}
        >
          {/* <motion.h2 
                        className='principal text-white text-lg md:text-xl'
                    >
                        Processus Simple
                    </motion.h2> */}

          <motion.h1 className="mb-4 mt-4 text-[25px] font-bold text-white md:mb-6 md:mt-5 md:text-[35px]">
            Comment passer ton permis avec SMONI
          </motion.h1>

          <motion.p className="text-sm text-slate-300 md:text-base">
            Vous rêvez de liberté et d'indépendance ? Ne laissez pas passer
            l'opportunité de passer votre permis de conduire ! En souscrivant à
            l’une de nos offres, vous bénéficierez de cours adaptés à votre
            rythme et à vos besoins, de moniteurs expérimentés et à l’écoute.
            N'attendez plus pour saisir cette opportunité. Chaque jour sans
            permis est une journée de liberté perdue. Rejoignez SMONI dès
            aujourd'hui et ouvrez la voie vers un avenir plein de
            possibilités{" "}
          </motion.p>

          <motion.div className="mt-5" variants={itemVariants}>
            <motion.div
              className="inline-block rounded-full bg-secondary px-6 py-2 text-sm font-bold text-primary md:px-8 md:text-base"
              whileTap={{ scale: 0.95 }}
            >
              Étapes à suivre
            </motion.div>

            <motion.ul
              className="mt-5 list-disc space-y-3 pl-5 text-sm text-white md:space-y-5 md:text-base"
              variants={containerVariants}
            >
              {[
                "Choisir son abonnement",
                "Transmettre les pièces justificatives",
                "Réaliser un test d'auto-évaluation",
                "Réserver des séances de conduite avec des moniteurs",
                "Se présenter à l'examen du permis",
              ].map((item, index) => (
                <motion.li key={index} variants={itemVariants}>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>

        <motion.div
          className="w-full lg:block lg:w-1/2"
          variants={imageVariants}
        >
          <Lottie animationData={car} className="lg:w-full xl:w-11/12" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HomeNewStudentSection;
