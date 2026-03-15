import { HiCheck, HiOutlineX } from "react-icons/hi";
import Btn1Full from "../Button/Btn1Full";
import { BoutiqueService } from "@/api/boutique/types";
import { motion } from "framer-motion";

const LocationPricingCard = ({ item }: { item: BoutiqueService }) => {
  return ( 
    <motion.div
      className="w-full py-2"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="mx-auto max-w-[400px] rounded-[45px] border border-blue-200 shadow-md"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className={`${item.items && item.items.length > 0 ? 'rounded-[45px]' : 'rounded-t-[45px]'} relative overflow-hidden bg-primary px-4 pb-6 pt-6 md:px-8 md:pb-10 md:pt-10`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.span
            className="absolute -left-3 -top-1 inline-block h-28 w-28 rotate-12 rounded-full bg-secondary/10"
            animate={{ rotate: [12, 0, 12] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.span
            className="absolute -bottom-8 -right-4 inline-block h-28 w-28 rotate-12 rounded-xl bg-secondary/10"
            animate={{ rotate: [-12, 0, -12] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
          <motion.span
            className="absolute bottom-4 left-4 inline-block h-5 w-5 rounded-full bg-secondary/10"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          <motion.h1
            className="relative mb-2 rounded-full bg-secondary px-4 py-2 text-center text-[15px] font-bold text-primary"
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.span
              className="absolute -left-3 -top-1 inline-block h-14 w-14 rotate-12 rounded-full bg-primary/10"
              animate={{ rotate: [12, 0, 12] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            />
            <motion.span
              className="absolute -bottom-8 -right-4 inline-block h-14 w-14 rotate-12 rounded-xl bg-primary/10"
              animate={{ rotate: [-12, 0, -12] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
            />
            <motion.span
              className="absolute bottom-4 left-4 inline-block h-5 w-5 rounded-full bg-primary/10"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />
            <span>{item.title}</span>
          </motion.h1>

          <motion.h1
            className="mt-3 text-center text-[40px] font-bold italic text-white md:text-[65px]"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {item.price}€
          </motion.h1> 

          <motion.div
            className="mt-3 flex flex-row justify-center relative z-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Btn1Full text="Souscrire" uri="/learners/boutique" />
          </motion.div>
        </motion.div>

        {
          item.items && item.items.length > 0 ? 
        
          <motion.div
            className="px-4 py-6 pt-5 md:px-8 md:py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <motion.h1
              className="mb-8 text-primary/50"
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              Ce que vous obtenez
            </motion.h1>
            <motion.ul
              className="border-slate-300 text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              {item.items.map((item, index) => (
                <motion.li
                  key={item.id}
                  className="mb-3 flex flex-row items-center gap-x-5 border-b pb-4 font-semibold text-primary"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                >
                  {item.status ? (
                    <motion.span
                      className="flex h-5 w-5 flex-row items-center justify-center rounded-full bg-green-100"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HiCheck color="green" size={15} />
                    </motion.span>
                  ) : (
                    <motion.span
                      className="flex h-5 w-5 flex-row items-center justify-center rounded-full bg-slate-200"
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HiOutlineX color="black" size={15} />
                    </motion.span>
                  )}
                  {item.label}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
          : null
        }
      </motion.div>
    </motion.div>
  );
};

export default LocationPricingCard;
