import Footer from "@components/generales/Footer"
import Header from "@components/generales/Header"
import HomeNewStudentSection from "@components/generales/HomeNewStudentSection"
import { BiMapPin } from "react-icons/bi"
import { MdMail } from "react-icons/md"
import { PiPhoneBold } from "react-icons/pi"
import { Form, Link } from "react-router"
import { motion } from "framer-motion"
import * as Yup from "yup"
import { Formik } from "formik"
import { mailContact } from "@/api/auth"
import toast from "react-hot-toast"
import { useState } from "react"

const Contact = () => {

    const [loading, setLoading] = useState(false)
    const initialValues = {
        firstname: "",
        lastname: "",
        phone: "",
        email: "",
        object: "",
        message: ""
    }

    const objetOptions = [
        "Elève : je veux m'inscrire",
        "Je souhaite devenir moniteur",
        "Je suis un élève : j'ai une question",
        "Je suis un moniteur : j'ai une question",
        "Je suis financeur : j'ai une question",
        "Réclamation",
        "Autre"
    ]

    const validationSchema = Yup.object().shape({
        firstname: Yup.string().required("Le nom est requis."),
        lastname: Yup.string().required("Le prénom est requis."),
        phone: Yup.string().required("Le numéro de téléphone est requis."),
        email: Yup.string().email("Email invalide.").required("L'email est requis."),
        object: Yup.string().required("L'objet est requis."),
        message: Yup.string().required("Le message est requis.")
    })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    }

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 260,
                damping: 20
            }
        },
        hover: {
            scale: 1.05,
            transition: {
                duration: 0.3
            }
        }
    }

    return (
        <>
            <Header />
            <motion.div 
                className="pt-[80px] sm:pt-[120px] relative overflow-hidden"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <motion.section 
                    className="max-w-7xl mx-auto flex flex-col justify-between items-center gap-6 sm:gap-10 lg:flex-row lg:gap-20 px-4 sm:px-6 md:px-8"
                    variants={containerVariants}
                >
                    <motion.div 
                        className="flex flex-col items-center md:items-start gap-3 sm:gap-5 w-full md:w-1/2"
                        variants={itemVariants}
                    >
                        <motion.h1 
                            className="max-w-2xl my-4 sm:my-6 text-pretty text-3xl sm:text-4xl font-bold lg:text-6xl text-primary"
                            whileHover={{ scale: 1.02 }}
                        >
                            Contactez-nous
                        </motion.h1>
                        <motion.p 
                            className="max-w-2xl md:max-w-xl text-center md:text-left mb-4 sm:mb-8 text-muted-foreground text-sm sm:text-base lg:text-xl mx-2 sm:mx-4 md:mx-0"
                            whileHover={{ x: 5 }}
                        >
                            Chez <strong>SMONI</strong>, nous vous accompagnons à chaque étape de votre parcours vers l'obtention 
                            de votre permis de conduire. Que vous ayez des questions sur notre plateforme 
                            d'apprentissage en ligne, besoin d'aide pour réserver une session de conduite, ou que vous 
                            souhaitez collaborer avec nous en tant que moniteur, notre équipe est à votre écoute.
                        </motion.p>
                        <motion.div 
                            className="flex flex-col sm:flex-row items-center gap-2.5 text-base sm:text-lg w-full sm:w-auto"
                            variants={containerVariants}
                        >
                            <motion.div variants={itemVariants} className="w-full sm:w-auto">
                                <Link to="/contact" className="hover:bg-black bg-primary hover:bg-opacity-80 text-secondary text-sm font-semibold rounded-s-full rounded-e-full transition-all duration-200 px-4 sm:px-5 py-3 sm:py-4 block text-center sm:inline-block">
                                    Contactez-nous
                                </Link>
                            </motion.div>
                            <motion.div variants={itemVariants} className="w-full sm:w-auto">
                                <Link to="/inscription" className="border-gray-200 hover:bg-gray-200 bg-gray-200 hover:bg-opacity-80 text-black text-sm font-semibold rounded-s-full rounded-e-full transition-all duration-200 px-4 sm:px-5 py-3 sm:py-4 block text-center sm:inline-block">
                                    Devenir Moniteur
                                </Link>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    <Formik initialValues={initialValues} validationSchema={validationSchema}
                        onSubmit={ async (values, {setSubmitting, resetForm}) => {
                            setLoading(true);
                            const response = await mailContact(values);
                            if (response.success) {
                                toast.success("Votre message a été envoyé avec succès !");
                                resetForm();
                            } else {
                                toast.error("Une erreur s'est produite lors de l'envoi de votre message.");
                            }
                            setLoading(false);
                            setSubmitting(false);
                        }}
                    >
                        {({ 
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            isSubmitting,
                            isValid,
                            dirty, 
                        }) => (
                            
                            <form onSubmit={handleSubmit} className="mx-auto flex flex-col gap-4 sm:gap-6 w-full sm:w-3/4 md:w-1/2 rounded-lg border p-4 sm:p-8 shadow-md mt-6 sm:mt-0">
                                <motion.div 
                                    className=" flex flex-col gap-4"
                                    variants={cardVariants}
                                    whileHover="hover"
                                >
                                    <motion.div 
                                        className="flex flex-col md:flex-row gap-2 space-y-1.5"
                                        variants={containerVariants}
                                    >
                                        <motion.div 
                                            className="grid w-full items-center text-left gap-1.5 max-w-6xl"
                                            variants={itemVariants}
                                        >
                                            <label className="text-primary font-bold" htmlFor="firstname">Nom</label>
                                            <motion.input 
                                                type="text" 
                                                id="firstname"
                                                name="firstname"
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                value={values.firstname}
                                                placeholder="Nom" 
                                                className={ `border border-black p-2 rounded-lg ${touched.firstname && errors.firstname ? 'border-red-500' : ''}` }
                                                whileFocus={{ scale: 1.02 }}
                                            />
                                        </motion.div>
                                        <motion.div 
                                            className="grid w-full items-center text-left gap-1.5"
                                            variants={itemVariants}
                                        >
                                            <label className="text-primary font-bold" htmlFor="lastname">Prénom</label>
                                            <motion.input 
                                                type="text" 
                                                id="lastname"
                                                name="lastname"
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                value={values.lastname}
                                                placeholder="Prénom" 
                                                className={ `border border-black p-2 rounded-lg ${touched.lastname && errors.lastname ? 'border-red-500' : ''}` }
                                                whileFocus={{ scale: 1.02 }}
                                            />
                                        </motion.div>
                                    </motion.div>
                                    <motion.div 
                                        className="grid w-full items-center text-left gap-1.5"
                                        variants={itemVariants}
                                    >
                                        <label className="text-primary font-bold" htmlFor="phone">Contact</label>
                                        <motion.input 
                                            type="tel" 
                                            id="phone" 
                                            name="phone"
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            value={values.phone}
                                            placeholder="N° de Téléphone"
                                            className={`border border-black p-2 rounded-lg ${touched.phone && errors.phone ? 'border-red-500' : ''}`}
                                            whileFocus={{ scale: 1.02 }}
                                        />
                                    </motion.div>
                                    <motion.div 
                                        className="grid w-full items-center text-left gap-1.5"
                                        variants={itemVariants}
                                    >
                                        <label className="text-primary font-bold" htmlFor="email">Email</label>
                                        <motion.input 
                                            type="email" 
                                            id="email"
                                            name="email"
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            value={values.email}
                                            placeholder="Adresse Mail" 
                                            className={`border border-black p-2 rounded-lg ${touched.email && errors.email ? 'border-red-500' : ''}`}
                                            whileFocus={{ scale: 1.02 }}
                                        />
                                    </motion.div>
                                    <motion.div 
                                        className="grid w-full items-center text-left gap-1.5"
                                        variants={itemVariants}
                                    >
                                        <label className="text-primary font-bold" htmlFor="objet">Objet</label>
                                        <select 
                                            id="object"
                                            name="object"
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            value={values.object}
                                            className={`border border-black p-2 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary transition-all ${touched.objet && errors.objet ? 'border-red-500' : ''}`}
                                        >
                                            <option value="">Sélectionnez un objet</option>
                                            {objetOptions.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                        {touched.object && errors.object && (
                                            <span className="text-red-500 text-sm mt-1">{errors.object}</span>
                                        )}
                                    </motion.div>
                                    <motion.div 
                                        className="grid w-full text-left gap-1.5"
                                        variants={itemVariants}
                                    >
                                        <label className="text-primary font-bold" htmlFor="message">Message</label>
                                        <motion.textarea 
                                            placeholder="Tapez votre message ici." 
                                            id="message"
                                            name="message"
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            value={values.message}
                                            rows={4}  
                                            className={`border border-black p-2 rounded-lg ${touched.message && errors.message ? 'border-red-500' : ''}`}
                                            whileFocus={{ scale: 1.02 }}
                                        />
                                    </motion.div>
                                    <motion.button 
                                        className="bg-primary text-secondary px-5 py-3 rounded-full mt-4 cursor-pointer font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        type="submit"
                                        disabled={isSubmitting || !(isValid && dirty)}
                                    >
                                        {loading ? 'Envoi en cours...' : "Envoyer le message"}
                                    </motion.button>
                                </motion.div>
                            </form>
                        )}
                    </Formik>
                </motion.section>

                <motion.section 
                    className="pt-10 sm:pt-16 pb-6 sm:pb-10 px-4 md:px-8"
                    variants={containerVariants}
                >
                    <div className="max-w-7xl mx-auto">
                        <motion.div 
                            className="mb-6 sm:mb-10"
                            variants={itemVariants}
                        >
                            <motion.h1 
                                className="mb-3 mt-1 text-balance text-2xl sm:text-3xl md:text-4xl text-primary"
                                whileHover={{ scale: 1.02 }}
                            >
                                Nos Coordonnées
                            </motion.h1>
                        </motion.div>

                        <motion.div 
                            className="grid gap-4 sm:gap-6 md:gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                            variants={containerVariants}
                        >
                            <motion.div 
                                className="bg-white rounded-lg p-4 sm:p-5 border hover:shadow-sm hover:scale-105 transition-all duration-300"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <motion.span 
                                    className="mb-3 flex size-10 sm:size-12 flex-col items-center justify-center rounded-full bg-accent"
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <MdMail className="h-5 sm:h-6 w-auto" />
                                </motion.span>
                                <p className="mb-2 text-base sm:text-lg font-semibold">Envoyez-nous un email</p>
                                <p className="mb-3 text-sm sm:text-base text-muted-foreground">
                                    Notre équipe est prête à vous répondre rapidement.
                                </p>
                                <a href="mailto:contact@nerdxdigital.com" className="text-sm sm:text-base font-semibold hover:underline">
                                    contact@smoni.fr
                                </a>
                            </motion.div>

                            <motion.div 
                                className="bg-white rounded-lg p-4 sm:p-5 border hover:shadow-sm hover:scale-105 transition-all duration-300"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <motion.span 
                                    className="mb-3 flex size-10 sm:size-12 flex-col items-center justify-center rounded-full bg-accent"
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <BiMapPin className="h-5 sm:h-6 w-auto" />
                                </motion.span>
                                <p className="mb-2 text-base sm:text-lg font-semibold">Rendez-nous visite</p>
                                <p className="mb-3 text-sm sm:text-base text-muted-foreground">
                                    Venez discuter de votre projet autour d'un café.
                                </p>
                                <p className="text-sm sm:text-base font-semibold hover:underline cursor-pointer">
                                    62 rue de la jarry,94300 Vincennes
                                </p>
                            </motion.div>

                            <motion.div 
                                className="bg-white rounded-lg p-4 sm:p-5 border hover:shadow-sm hover:scale-105 transition-all duration-300 sm:col-span-2 md:col-span-1"
                                variants={cardVariants}
                                whileHover="hover"
                            >
                                <motion.span 
                                    className="mb-3 flex size-10 sm:size-12 flex-col items-center justify-center rounded-full bg-accent"
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <PiPhoneBold className="h-5 sm:h-6 w-auto" />
                                </motion.span>
                                <p className="mb-2 text-base sm:text-lg font-semibold">Appelez-nous</p>
                                <p className="mb-3 text-sm sm:text-base text-muted-foreground">
                                    Disponible du Lundi au Vendredi, de 8h à 18h.
                                </p>
                                <br />
                                <a href="tel:+33 749464978" className="text-sm sm:text-base font-semibold hover:underline">
                                    +33 749464978
                                </a>
                                {/* {" | "}
                                <a href="tel:+33 075 874 0150" className="font-semibold hover:underline">
                                    +33 075 874 0150
                                </a> */}
                            </motion.div>
                        </motion.div>

                        <motion.div 
                            className="w-full overflow-hidden rounded-lg shadow-sm mt-4 sm:mt-6 border"
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d253.06406488885534!2d2.4453053942842042!3d48.84929234363686!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e67315da15958b%3A0xe3ef913deed34094!2sSmoni%20Auto-école%20Vincennes!5e0!3m2!1sfr!2sfr!4v1744111684638!5m2!1sfr!2sfr"
                                width="100%"
                                height="300"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="border-0 sm:h-[350px] md:h-[450px]"
                                title="Localisation de SMONI sur Google Maps"
                                aria-label="Carte Google Maps montrant la localisation de SMONI"
                            />
                        </motion.div>
                    </div>
                </motion.section>
            </motion.div>
            
            <HomeNewStudentSection />
            <Footer />
        </>
    )
}

export default Contact