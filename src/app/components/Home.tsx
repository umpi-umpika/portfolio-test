import { motion } from "motion/react";
import { ArrowRight, Instagram, Twitter, Linkedin, Mail } from "lucide-react";
const heroImage = "https://images.unsplash.com/photo-1542004625-aa5d1052069e?q=80&w=2672&auto=format&fit=crop";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col w-full bg-white text-[#374049]">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="w-full h-full"
        >
          <img
            src={heroImage}
            alt="Hero Atmosphere"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="absolute top-10 right-10 md:top-20 md:right-20 writing-vertical-rl text-[#374049] tracking-widest font-serif hidden md:block select-none">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl md:text-3xl font-light"
          >
            ノスタルジック
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-4 text-sm text-gray-500"
          >
            Nostalgic Comfort
          </motion.p>
        </div>
      </section>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#EDECE7] py-6 md:py-8">
        <div className="container mx-auto px-6 flex justify-center items-center">
          <ul className="flex space-x-8 md:space-x-16 text-sm md:text-base tracking-widest font-light uppercase">
            {['About', 'Architecture', 'Product IT'].map((item, index) => (
              <li key={item}>
                <button
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="hover:text-gray-400 transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#374049] transition-all duration-300 group-hover:w-full"></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 space-y-8 relative">
            <div className="absolute -left-10 top-0 w-[1px] h-32 bg-[#EDECE7] hidden md:block"></div>

            <div className="flex flex-col space-y-2">
              <span className="text-[#374049] font-serif text-3xl md:text-4xl tracking-tight">About me</span>
              <span className="text-gray-400 text-xs tracking-widest uppercase">My Philosophy</span>
            </div>

            <div className="prose prose-stone text-[#374049] font-light leading-loose text-justify text-sm md:text-base max-w-md">
              <p>
                Every space tells a story, and every product solves a puzzle.
                Rooted in simplicity and functionality, I strive to create designs that breathe.
              </p>
              <p className="mt-4">
                Combining architectural precision with digital intuition, my work bridges the gap between physical spaces and digital experiences.
                Simplicity is not just an aesthetic, but a way of living.
              </p>
            </div>

            <div className="pt-4">
              <button className="text-xs uppercase tracking-widest border-b border-[#374049] pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
                View More Profile
              </button>
            </div>

            {/* Japanese Vertical Text Accent */}
            <div className="absolute top-0 right-0 md:-right-12 h-full hidden md:flex flex-col justify-start writing-vertical-rl text-xs text-gray-400 tracking-[0.2em] leading-loose">
              <span>シンプルさと調和</span>
              <span className="mt-4">自然な美しさ</span>
            </div>
          </div>

          <div className="order-1 md:order-2 relative">
            <div className="relative z-10 aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden bg-[#EDECE7]">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1746695387450-309c66e10410?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMG1pbmltYWxpc3QlMjBwb3J0cmFpdCUyMHdvbWFuJTIwY2xlYW4lMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcxNzQ0MDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Portrait"
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-[#EDECE7] -z-0 hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Architectural Design Portfolio */}
      <section id="architecture" className="py-24 bg-[#fafafa]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-[#EDECE7] pb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-[#374049] mb-2">Architectural Design</h2>
              <p className="text-xs text-gray-400 uppercase tracking-widest">Space & Structure</p>
            </div>
            <div className="hidden md:block text-right">
              <span className="writing-vertical-rl text-xs text-gray-300 tracking-[0.3em]">建築デザイン</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PortfolioItem
              image="https://images.unsplash.com/photo-1562520524-ad5993358c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBqYXBhbmVzZSUyMGhvdXNlJTIwbWluaW1hbGlzdCUyMGludGVyaW9yJTIwd29vZHxlbnwxfHx8fDE3NzE3NDQwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="Kyoto Residence"
              category="Residential"
            />
            <PortfolioItem
              image="https://images.unsplash.com/photo-1600837971772-45559720ead1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdoaXRlJTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwamFwYW5lc2UlMjBzdHlsZXxlbnwxfHx8fDE3NzE3NDQwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="White Space Gallery"
              category="Commercial"
            />
            <PortfolioItem
              image="https://images.unsplash.com/photo-1766939366485-a5a108ffb917?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGFyY2hpdGVjdHVyZSUyMG1pbmltYWxpc3QlMjBpbnRlcmlvciUyMHdoaXRlJTIwd29vZHxlbnwxfHx8fDE3NzE3NDQwMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              title="Tea House Renovation"
              category="Restoration"
            />
          </div>

          <div className="mt-12 text-center">
            <button className="px-8 py-3 bg-white border border-[#EDECE7] text-[#374049] text-xs uppercase tracking-widest hover:bg-[#374049] hover:text-white transition-all duration-300">
              View All Works
            </button>
          </div>
        </div>
      </section>

      {/* Product Design Portfolio - IT */}
      <section id="product-it" className="py-24 container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-[#EDECE7] pb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#374049] mb-2">Product Design - IT</h2>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Digital Experience</p>
          </div>
          <div className="hidden md:block text-right">
            <span className="writing-vertical-rl text-xs text-gray-300 tracking-[0.3em]">製品デザイン</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PortfolioItem
            image="https://images.unsplash.com/photo-1706509511838-4b101f379ef3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW9iaWxlJTIwYXBwJTIwZGVzaWduJTIwY2xlYW4lMjB1aSUyMHdoaXRlJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3MTc0NDA0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            title="Finance App UI"
            category="Mobile Application"
          />
          <PortfolioItem
            image="https://images.unsplash.com/photo-1717994818193-266ff93e3396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdlYiUyMGRlc2lnbiUyMHBvcnRmb2xpbyUyMG1vY2t1cCUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzcxNzQ0MDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            title="E-Commerce Platform"
            category="Web Design"
          />
          <PortfolioItem
            image="https://images.unsplash.com/photo-1684061692678-68b081bbe4ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcHJvZHVjdCUyMGRlc2lnbiUyMHVpJTIwdXglMjBpbnRlcmZhY2UlMjBsYXB0b3AlMjBjbGVhbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzE3NDQwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            title="SaaS Dashboard"
            category="UX Research"
          />
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-white border border-[#EDECE7] text-[#374049] text-xs uppercase tracking-widest hover:bg-[#374049] hover:text-white transition-all duration-300">
            View All Projects
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#374049] text-white py-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-serif mb-6">Portfolio</h3>
              <p className="text-gray-400 font-light text-sm leading-relaxed max-w-sm">
                Designing with purpose, building with passion. Creating digital and physical spaces that resonate with human experiences.
              </p>
            </div>
            <div>
              <h4 className="text-sm uppercase tracking-widest mb-6 text-[#EDECE7]">Links</h4>
              <ul className="space-y-4 text-sm font-light text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#architecture" className="hover:text-white transition-colors">Architecture</a></li>
                <li><a href="#product-it" className="hover:text-white transition-colors">Product IT</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm uppercase tracking-widest mb-6 text-[#EDECE7]">Connect</h4>
              <div className="flex space-x-4 mb-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Mail size={20} /></a>
              </div>
              <p className="text-xs text-gray-500 font-light">
                &copy; 2024 Portfolio. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PortfolioItem({ image, title, category }: { image: string, title: string, category: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group cursor-pointer"
    >
      <div className="overflow-hidden aspect-[4/3] bg-[#EDECE7] mb-4 relative">
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
        />
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-serif text-[#374049] group-hover:text-black transition-colors">{title}</h3>
          <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">{category}</p>
        </div>
        <span className="opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-[#374049]">
          <ArrowRight size={16} />
        </span>
      </div>
    </motion.div>
  );
}
