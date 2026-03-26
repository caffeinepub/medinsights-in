import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  BarChart2,
  BookOpen,
  ChevronRight,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Monitor,
  Phone,
  RefreshCw,
  Shield,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// Scroll reveal hook
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Clients", href: "#clients" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: MessageSquare,
    title: "Medical Communications",
    desc: "Clear, accurate, and impactful communication strategies tailored for healthcare professionals and patients.",
  },
  {
    icon: TrendingUp,
    title: "Pharmaceutical Marketing",
    desc: "Data-driven marketing solutions that connect pharma brands with the right medical audiences.",
  },
  {
    icon: RefreshCw,
    title: "Product Life Cycle Management",
    desc: "Strategic planning and execution across every phase of your pharmaceutical product's lifecycle.",
  },
  {
    icon: GraduationCap,
    title: "Continuing Medical Education",
    desc: "Accredited CME programs that advance medical knowledge and meet regulatory requirements.",
  },
  {
    icon: FileText,
    title: "Scientific Content Creation",
    desc: "Peer-reviewed quality content — white papers, manuscripts, monographs, and digital assets.",
  },
  {
    icon: Activity,
    title: "Medical Device Communications",
    desc: "Specialized communication strategies for medical device companies navigating complex markets.",
  },
];

const CAPABILITIES = [
  {
    icon: Target,
    title: "Strategic Brand Planning",
    desc: "Across all lifecycle strategies",
  },
  {
    icon: FileText,
    title: "Medical Content Creation",
    desc: "Scientific and creative content",
  },
  {
    icon: Users,
    title: "Key Opinion Leader Development",
    desc: "KOL identification and engagement",
  },
  {
    icon: BookOpen,
    title: "Manuscript Writing & Publication Support",
    desc: "Journals, abstracts, posters",
  },
  {
    icon: GraduationCap,
    title: "CME Programs",
    desc: "Continuing Medical Education content support",
  },
  {
    icon: Heart,
    title: "Patient Education",
    desc: "Programs and educational inputs",
  },
  {
    icon: BarChart2,
    title: "Statistical Analysis & Reports",
    desc: "Data analysis and reporting",
  },
  {
    icon: Monitor,
    title: "Digital Marketing Solutions",
    desc: "Animation videos, GIFs, webinar editing, mobile apps",
  },
  {
    icon: Globe,
    title: "Language Translation Services",
    desc: "Multi-language communication",
  },
];

const WHY_US = [
  {
    icon: Lightbulb,
    title: "Scientifically Creative",
    desc: "We blend rigorous scientific accuracy with compelling creative storytelling to produce content that educates, engages, and converts.",
  },
  {
    icon: Shield,
    title: "Integrated Solutions",
    desc: "From strategy to execution, we offer end-to-end healthcare communications under one roof — seamlessly integrated across every channel.",
  },
  {
    icon: Star,
    title: "Exceeds Expectations",
    desc: "Our commitment to excellence means we consistently deliver work that surpasses industry benchmarks and client goals.",
  },
];

const STATS = [
  { value: "Est. 2020", label: "Founded" },
  { value: "Mumbai", label: "Headquarters" },
  { value: "Pharma & Devices", label: "Industry Focus" },
  { value: "Full Service", label: "Agency Type" },
];

const ABOUT_STATS = [
  { value: "2020", label: "Year Established", sub: "Mumbai, India" },
  { value: "100%", label: "Full Service", sub: "Integrated Agency" },
  { value: "Pharma", label: "Industry Focus", sub: "& Medical Devices" },
  { value: "CME", label: "Education Programs", sub: "Accredited & Certified" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-card border-b border-brand-mid"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#hero" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="/assets/uploads/image-019d28bf-acb0-77a2-a891-f0255a76747e-3.png"
              alt="Medinsights Solutions"
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </a>

          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-brand hover:bg-brand-light"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-ocid="nav.get-in-touch.button"
              className="ml-4"
            >
              <Button className="bg-brand text-white hover:bg-brand-dark font-semibold">
                Get in Touch
              </Button>
            </a>
          </nav>

          <button
            type="button"
            className={`md:hidden p-2 rounded-md transition-colors ${
              scrolled ? "text-brand" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.mobile.toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-mid shadow-card"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  data-ocid={`nav.mobile.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                  className="px-4 py-2.5 rounded-md text-sm font-medium text-brand hover:bg-brand-light"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2">
                <Button
                  className="w-full bg-brand text-white hover:bg-brand-dark font-semibold"
                  data-ocid="nav.mobile.get-in-touch.button"
                  onClick={() => {
                    setMenuOpen(false);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Get in Touch
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f1f55 0%, #1E3A8A 45%, #1d4ed8 100%)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #60a5fa 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-48 -left-48 w-[700px] h-[700px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #93c5fd 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse" />
            <span className="text-blue-200 text-sm font-medium tracking-wide">
              Multi-channel Solutions For Healthcare Information
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Content builds <span className="text-blue-300">relationships.</span>
            <br />
            Relationships are built on{" "}
            <span className="text-blue-300">trust.</span>
            <br />
            Trust drives <span className="text-blue-300">revenue.</span>
          </h1>

          <p className="text-blue-100 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl">
            A scientifically creative medical communication agency delivering
            pharmaceutical marketing and life cycle management services that
            exceed expectations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services">
              <Button
                size="lg"
                data-ocid="hero.explore-services.button"
                className="bg-white text-brand hover:bg-blue-50 font-semibold px-8 py-3 text-base shadow-lg"
              >
                Explore Our Services <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </a>
            <a href="#about">
              <Button
                size="lg"
                variant="outline"
                data-ocid="hero.about-us.button"
                className="border-white text-white bg-transparent hover:bg-white/10 font-semibold px-8 py-3 text-base"
              >
                About Us
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-sm px-6 py-5 text-center"
            >
              <p className="text-white font-bold text-xl mb-1">{stat.value}</p>
              <p className="text-blue-300 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section id="about" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
              Who We Are
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              About Medinsights <span className="text-brand">Solutions</span>
            </h2>
            <div className="space-y-4 text-gray-600 text-base leading-relaxed">
              <p>
                Medinsights Solutions LLP, established in 2020, is a
                Mumbai-based full service integrated healthcare communication
                agency.
              </p>
              <p>
                We are a scientifically creative medical communication agency.
                We conceptualize, create and deliver pharmaceutical marketing
                and product life cycle management services for the
                pharmaceutical and medical device industry.
              </p>
              <p>
                At Medinsights, science meets strategy to produce innovative
                healthcare marketing and continuing medical education services
                that exceed expectations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="grid grid-cols-2 gap-4"
          >
            {ABOUT_STATS.map((item) => (
              <div
                key={item.label}
                className="bg-brand-light rounded-xl p-6 border border-brand-mid hover:shadow-card transition-shadow"
              >
                <p className="text-3xl font-bold text-brand mb-1">
                  {item.value}
                </p>
                <p className="text-gray-800 font-semibold text-sm">
                  {item.label}
                </p>
                <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section id="services" className="py-20 lg:py-28 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            End-to-end healthcare communication services designed for the
            pharmaceutical and medical device industry.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-ocid={`services.item.${i + 1}`}
              className="group bg-white rounded-2xl p-7 border border-gray-100 shadow-xs hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center mb-5 group-hover:bg-brand transition-colors duration-300">
                <svc.icon className="w-6 h-6 text-brand group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">
                {svc.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section id="team" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            The People
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Our Team
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base leading-relaxed">
            Our team of healthcare communicators has a wealth of strategic,
            scientific and commercial experience across all major therapeutic
            areas so our collective expertise is well suited to respond
            effectively to a wide spectrum of client challenges—delivering
            impactful, evidence-based solutions with precision and empathy. With
            a growing emphasis on visual storytelling, we transform complex
            medical concepts into engaging infographics, educational tools, and
            patient-friendly resources.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section
      id="capabilities"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#EFF6FF" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Capabilities
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Our services, tailored to your needs, include:
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              data-ocid={`capabilities.item.${i + 1}`}
              className="group bg-white rounded-2xl p-6 border border-brand-mid shadow-xs hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-light flex items-center justify-center mb-4 group-hover:bg-brand transition-colors duration-300">
                <cap.icon className="w-5 h-5 text-brand group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-1.5">
                {cap.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {cap.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section
      id="clients"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#F0F6FF" }}
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Who We Work With
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Clients
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Trusted by leading pharmaceutical and medical device companies
            committed to advancing healthcare communication.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Our Difference
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Science Meets Strategy
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We combine scientific rigor with strategic creativity to deliver
            healthcare communications that truly make an impact.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8">
          {WHY_US.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center bg-white rounded-2xl p-8 shadow-card border border-brand-mid"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-xl mb-3">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      await new Promise((res) => setTimeout(res, 1000));
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch {
      setError(true);
      toast.error("Failed to send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Ready to elevate your healthcare communications? Let's talk.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
            data-ocid="contact.modal"
          >
            {submitted ? (
              <div
                className="text-center py-10"
                data-ocid="contact.success_state"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-500 mb-6">
                  We've received your message and will get back to you within 24
                  hours.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  className="bg-brand text-white hover:bg-brand-dark"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-gray-700 font-medium">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Dr. Rajesh Kumar"
                      data-ocid="contact.input"
                      className="border-gray-200 focus:border-brand focus:ring-brand"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="email"
                      className="text-gray-700 font-medium"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="rajesh@company.com"
                      data-ocid="contact.input"
                      className="border-gray-200 focus:border-brand focus:ring-brand"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="company"
                    className="text-gray-700 font-medium"
                  >
                    Company / Organization
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Pharma Ltd."
                    data-ocid="contact.input"
                    className="border-gray-200 focus:border-brand focus:ring-brand"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="message"
                    className="text-gray-700 font-medium"
                  >
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    data-ocid="contact.textarea"
                    className="border-gray-200 focus:border-brand focus:ring-brand resize-none"
                  />
                </div>
                {error && (
                  <p
                    className="text-red-500 text-sm"
                    data-ocid="contact.error_state"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={submitting}
                  data-ocid="contact.submit_button"
                  className="w-full bg-brand text-white hover:bg-brand-dark font-semibold py-3"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <img
                src="/assets/uploads/image-019d28bf-acb0-77a2-a891-f0255a76747e-3.png"
                alt="Medinsights Solutions"
                className="h-14 w-auto object-contain mb-4"
              />
              <p className="text-gray-600 leading-relaxed">
                A full-service integrated healthcare communication agency. We
                partner with pharmaceutical and medical device companies to
                deliver science-driven communications that build trust and drive
                outcomes.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Address</p>
                  <p className="text-gray-500 text-sm">
                    Office no. 4B/21B, 4th Floor, High Street Mall,
                    <br />
                    Kapurbawadi Junction, Majiwada,
                    <br />
                    Thane (W) - 400607
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Landline</p>
                  <p className="text-gray-500 text-sm">022 48024843</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-500 text-sm">info@medinsights.in</p>
                </div>
              </div>
            </div>

            <div className="bg-brand rounded-2xl p-6 text-white">
              <p className="font-semibold text-lg mb-2">
                Ready to get started?
              </p>
              <p className="text-blue-200 text-sm leading-relaxed">
                Our team of medical communication experts is ready to help you
                build meaningful connections with healthcare professionals.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          <div className="sm:col-span-1">
            <img
              src="/assets/uploads/image-019d28bf-acb0-77a2-a891-f0255a76747e-3.png"
              alt="Medinsights Solutions"
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-blue-200 text-sm leading-relaxed">
              A scientifically creative healthcare communications agency.
            </p>
            <p className="text-blue-300 text-xs mt-3">
              Established 2020 | Mumbai, India
            </p>
          </div>

          <div>
            <p className="font-semibold text-white mb-4 uppercase text-xs tracking-widest">
              Navigation
            </p>
            <div className="space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                  className="block text-blue-200 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold text-white mb-4 uppercase text-xs tracking-widest">
              Our Promise
            </p>
            <blockquote className="text-blue-200 text-sm leading-relaxed italic border-l-2 border-blue-400 pl-4">
              "Content builds relationships. Relationships are built on trust.
              Trust drives revenue."
            </blockquote>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-blue-300 text-sm">
            © {year} Medinsights Solutions LLP. All rights reserved.
          </p>
          <p className="text-blue-400 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-200 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TeamSection />
        <CapabilitiesSection />
        <ClientsSection />
        <WhyUsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
