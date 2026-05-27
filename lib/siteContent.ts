export const siteContent = {
  businessName: "Space Academy Singapore",
  tagline: "Ignite Your Passion for the Cosmos",
  description: "World-class space science education for the next generation of explorers",
  
  hero: {
    headline: "Discover the Universe Through Expert-Led Space Science Education",
    subheadline: "Empowering students worldwide with comprehensive space science curriculum, interactive learning experiences, and real-world applications from industry professionals.",
    ctaButton: "Explore Our Programs",
    secondaryCtaButton: "Schedule a Discovery Call",
    image: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=1200&h=800&fit=crop"
  },

  services: [
    {
      title: "Space Science Fundamentals",
      description: "Comprehensive foundation courses covering astrophysics, planetary science, and space exploration. Perfect for students beginning their journey into space science.",
      features: ["Interactive Modules", "Expert Instructors", "Hands-on Projects"],
      icon: "rocket"
    },
    {
      title: "Advanced Astronomy Programs",
      description: "Deep-dive into celestial mechanics, cosmology, and observational astronomy. Designed for students ready to take their knowledge to the next level.",
      features: ["Advanced Topics", "Research Methods", "Real Data Analysis"],
      icon: "telescope"
    },
    {
      title: "Space Engineering & Technology",
      description: "Explore spacecraft design, propulsion systems, and satellite technology. Learn the engineering principles behind space exploration.",
      features: ["Engineering Principles", "Design Thinking", "Technology Applications"],
      icon: "satellite"
    },
    {
      title: "Career Pathways Consulting",
      description: "One-on-one guidance for students aspiring to careers in aerospace, research, and space industry. Strategic planning from education to employment.",
      features: ["Career Mapping", "University Guidance", "Industry Connections"],
      icon: "compass"
    }
  ],

  about: {
    headline: "Leading Space Science Education Worldwide",
    subheadline: "Building the Next Generation of Space Scientists and Engineers",
    description: "Space Academy Singapore is a premier educational institution dedicated to making space science accessible and engaging for students globally. Our team of experienced educators and industry professionals brings real-world expertise from leading space agencies and research institutions.",
    stats: [
      {
        value: "10+",
        label: "Years Experience",
        description: "Delivering world-class space education"
      },
      {
        value: "5,000+",
        label: "Students Taught",
        description: "Across 50+ countries worldwide"
      },
      {
        value: "98%",
        label: "Success Rate",
        description: "Student satisfaction and achievement"
      },
      {
        value: "15+",
        label: "Expert Instructors",
        description: "PhDs and industry professionals"
      }
    ],
    certifications: [
      "Accredited Space Science Curriculum",
      "NASA STEM Education Partner",
      "International Space Education Board Member",
      "Singapore Education Excellence Award"
    ]
  },

  process: {
    headline: "Your Journey to Space Science Excellence",
    subheadline: "A structured approach to learning that delivers results",
    steps: [
      {
        number: "01",
        title: "Discovery & Assessment",
        description: "We begin with a comprehensive assessment of your current knowledge, interests, and learning goals. Our team evaluates your background to create a personalized learning pathway that matches your ambitions."
      },
      {
        number: "02",
        title: "Customized Learning Strategy",
        description: "Based on your assessment, we design a tailored curriculum that combines theoretical knowledge with practical applications. You'll receive a clear roadmap with milestones and learning objectives."
      },
      {
        number: "03",
        title: "Expert-Led Instruction",
        description: "Engage with our world-class instructors through interactive live sessions, hands-on projects, and collaborative learning experiences. Access our comprehensive library of resources and tools."
      },
      {
        number: "04",
        title: "Continuous Progress & Support",
        description: "Regular progress reviews, personalized feedback, and ongoing mentorship ensure you stay on track. Our support team is available to answer questions and provide guidance throughout your journey."
      }
    ]
  },

  testimonials: [
    {
      quote: "Space Academy Singapore transformed my daughter's understanding of astronomy. The instructors are incredibly knowledgeable and make complex topics accessible. She's now pursuing astrophysics at university!",
      author: "Sarah Chen",
      role: "Parent of Advanced Program Student",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
    },
    {
      quote: "The career pathways consulting was invaluable. I received expert guidance on university selection and internship opportunities. Now I'm working as a junior aerospace engineer at a leading space company.",
      author: "Marcus Rodriguez",
      role: "Alumni, Space Engineering Program",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
    },
    {
      quote: "As an educator, I'm impressed by the curriculum depth and teaching methodology. My students are more engaged than ever, and their critical thinking skills have improved dramatically.",
      author: "Dr. Priya Sharma",
      role: "Science Teacher, International School",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
    },
    {
      quote: "The space science fundamentals course exceeded all expectations. The interactive modules and real-world applications made learning engaging and memorable. Highly recommended!",
      author: "James Tan",
      role: "Student, Fundamentals Program",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
    }
  ],

  cta: {
    headline: "Ready to Launch Your Space Science Journey?",
    subheadline: "Schedule a free consultation to discuss your learning goals and discover the perfect program for you.",
    buttonText: "Book Your Free Consultation",
    alternativeText: "Or email us directly at",
    alternativeLink: "hello@spaceacademysg.com"
  },

  contact: {
    headline: "Get in Touch",
    subheadline: "Have questions? We're here to help you explore the universe of possibilities.",
    location: "Worldwide",
    email: "hello@spaceacademysg.com",
    formLabels: {
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number (Optional)",
      program: "Program of Interest",
      message: "Tell us about your learning goals",
      submit: "Send Message"
    },
    programOptions: [
      "Space Science Fundamentals",
      "Advanced Astronomy Programs",
      "Space Engineering & Technology",
      "Career Pathways Consulting",
      "Custom Group Program",
      "General Inquiry"
    ]
  },

  footer: {
    description: "World-class space science education for students worldwide. Igniting passion for the cosmos, one learner at a time.",
    copyright: "© 2024 Space Academy Singapore. All rights reserved.",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Accessibility", href: "#accessibility" }
    ]
  }
} as const;

export type SiteContent = typeof siteContent;
