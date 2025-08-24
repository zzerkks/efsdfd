"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "How do I join Vermont Roleplay?",
    answer:
      "To join Vermont Roleplay, you need to first server in the links page. Once you're a member, you can access our server directly through Roblox or the session channel within the Discord. Make sure to read our rules before participating in roleplay.",
  },
  {
    question: "What is the minimum age requirement?",
    answer:
      "The minimum age to join Vermont Roleplay is 13 years old, in accordance with Roblox and Discord Terms of Service. Regardless, all members must demonstrate maturity and professionalism regardless of age.",
  },
  {
    question: "Do I need a microphone to play?",
    answer:
      "While a microphone is not strictly required, it is highly recommended for the best roleplay experience. Most departments and advanced roleplay scenarios require voice communication. If you don't have a microphone, you can still participate in basic civilian roleplay using text chat.",
  },
  {
    question: "How do I apply for a department?",
    answer:
      "Department applications are submitted through our application portal. You must be a member of our Roblox group and Discord server for at least 1 week before applying. Each department has specific requirements and training programs that must be completed after acceptance.",
  },
  {
    question: "Can I be a criminal or civilian?",
    answer:
      "Yes! Vermont Roleplay supports all types of roleplay including law-abiding civilians, business owners, and even criminals. However, all criminal roleplay must be realistic and follow our guidelines. Random crime or unrealistic behavior is not permitted.",
  },
  {
    question: "What happens if I break a rule?",
    answer:
      "Rule violations are handled according to our progressive discipline system. Minor violations typically result in warnings, while serious or repeated violations can result in kicks or permanent bans. All disciplinary actions can be appealed through our ticket system.",
  },
  {
    question: "How do I report a player or issue?",
    answer:
      "Reports should be submitted through our Discord server using the ticket system. Provide as much detail as possible including screenshots or video evidence. Do not handle issues yourself - let staff manage all disciplinary matters.",
  },
  {
    question: "Are there regular events or activities?",
    answer:
      "Yes! We host regular community events including training sessions, special scenarios, competitions, and social gatherings. Events are announced in our Discord server.",
  },
  {
    question: "Can I suggest new features or changes?",
    answer:
      "We welcome community feedback and suggestions. You can submit suggestions through our Discord server in the suggestions channel or contact staff directly. While we can't implement every suggestion, we carefully consider all community input.",
  },
  {
    question: "Is Vermont Roleplay free to play?",
    answer:
      "Yes, Vermont Roleplay is completely free to play. There are no paid ranks, premium memberships (as of now), or pay-to-win features. All positions and ranks are earned through dedication, training, and positive contributions to the community.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.01, 0.04, 0.01],
            rotate: [0, 270, 540],
          }}
          transition={{
            duration: 60,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute -top-1/3 -left-1/3 w-2/3 h-2/3 bg-accent/2 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.4, 1, 1.4],
            opacity: [0.02, 0.06, 0.02],
            rotate: [540, 270, 0],
          }}
          transition={{
            duration: 55,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 15,
          }}
          className="absolute -bottom-1/3 -right-1/3 w-2/3 h-2/3 bg-secondary/2 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 font-sans gradient-text"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Find answers to common questions about Vermont Roleplay. If you don't see your question here, feel free to
            ask in our Discord server.
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ y: 40, opacity: 0, scale: 0.95 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                type: "spring",
                stiffness: 100,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -2 }}
            >
              <Card className="card-interactive glow-on-hover bg-card/90 backdrop-blur-sm border-border/50 hover:border-accent/40 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/3 via-transparent to-secondary/3 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>

                <CardContent className="p-0 relative z-10">
                  <motion.button
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-8 text-left flex items-center justify-between hover:bg-muted/10 transition-all duration-300 ripple-effect"
                    whileHover={{ paddingLeft: "2.5rem" }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-lg font-semibold text-foreground font-sans pr-4 group-hover:text-accent transition-colors duration-300">
                      {faq.question}
                    </h3>
                    <motion.div
                      className="flex-shrink-0"
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {openIndex === index ? (
                        <ChevronUp className="w-6 h-6 text-accent" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-muted-foreground hover:text-accent transition-colors duration-300" />
                      )}
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          className="px-8 pb-8"
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -10, opacity: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          <div className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent mb-6" />
                          <p className="text-muted-foreground font-serif leading-relaxed text-lg">{faq.answer}</p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="card-interactive glow-on-hover bg-gradient-to-r from-accent/10 via-accent/5 to-secondary/10 border-accent/30 hover:border-accent/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-secondary/5 opacity-50"></div>

            <CardContent className="p-10 text-center relative z-10">
              <motion.h4
                className="text-2xl font-bold text-foreground mb-4 font-sans"
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Still Have Questions?
              </motion.h4>
              <motion.p
                className="text-muted-foreground mb-8 font-serif text-lg leading-relaxed"
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Can't find the answer you're looking for? Our friendly staff team is always ready to help. Join our
                Discord server and ask in the general chat or contact staff directly.
              </motion.p>
              <motion.div
                className="flex flex-wrap justify-center gap-6 text-sm font-serif"
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                {[
                  "Join our Discord server",
                  "Ask in #general-chat",
                  "Contact staff directly",
                  "Submit a support ticket",
                ].map((item, index) => (
                  <motion.span
                    key={index}
                    className="text-accent hover:text-accent/80 transition-colors duration-300 cursor-default"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: 5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                  >
                    • {item}
                  </motion.span>
                ))}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
