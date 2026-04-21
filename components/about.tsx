"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database, Server, Layout, GitGraphIcon as Git, Lightbulb, ExternalLinkIcon } from "lucide-react"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5 mr-2" />,
    skills: [
      "React.js",
      "Redux",
      "Context API",
      "Hooks",
      "JavaScript (ES6+)",
      "Bootstrap",
      "HTML5/CSS3",
      "Tailwind CSS",
      "Material UI",
      "Responsive Design",
      "Typescript",
      "Framer Motion",
      "Angular",
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-5 h-5 mr-2" />,
    skills: [
      "Java 8/11/17",
      "SpringBoot",
      "REST API Design",
      "Spring MVC",
      "Spring Security",
      "Authentication/JWT",
      "Hibarnate ORM",
      "API Integration",
      
    ],
  },
  {
    title: "Database",
    icon: <Database className="w-5 h-5 mr-2" />,
    skills: [
      "MySQL",
      "SQL",
      "JDBC",
      "Stored Procedures",
      "Query Optimization",
      "Database Security",
    ],
  },
  {
    title: "DevOps & Tools",
    icon: <Git className="w-5 h-5 mr-2" />,
    skills: [
      "Git/GitHub",
      "Postman",
      "Vercel",
      "Netlify",
      "VS CODE",
      "Eclipse",
      "IntelliJ IDEA",
    ],
  },
  {
    title: "Freelance Skills",
    icon: <Lightbulb className="w-5 h-5 mr-2" />,
    skills: [
      "Client Communication",
      "Project Management",
      "Time Estimation",
      "Requirement Analysis",
      "Agile Methodology",
      "Remote Collaboration",
      "Deadline Management",
    ],
  },
  {
    title: "External Libaries",
    icon: <ExternalLinkIcon className="w-5 h-5 mr-2" />,
    skills: [
     "Razorpay",
     "Cloudnery"
    ],
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-muted/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="section-subtitle">Who I Am</h3>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Java Full Stack Developer with 2+ years of experience in building scalable and user-friendly web applications. Skilled in developing responsive front-end interfaces using React.js, HTML, CSS, and JavaScript, along with backend development using Core Java, Spring Boot, and REST APIs.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Experienced in working with MySQL databases, implementing clean architecture, and collaborating in team environments to deliver high-quality solutions. Currently expanding expertise in Angular and modern full-stack technologies. Passionate about writing efficient code, solving real-world problems, and continuously learning new technologies
            </p>
            <div className="pt-4">
              <h4 className="text-xl font-semibold mb-3">Location</h4>
              <p className="text-foreground/80">Pune, India</p>
            </div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="section-subtitle">My Skills</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillCategories.map((category, index) => (
                <motion.div key={index} variants={item}>
                  <Card className="card-hover h-full border-l-4 border-l-accent overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4 text-accent">
                        {category.icon}
                        <h4 className="font-bold text-lg">{category.title}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="bg-accent/10 text-foreground border-accent/20 hover:bg-accent/20 transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
