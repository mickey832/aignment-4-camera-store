import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const team = [
  { name: "Alex Morgan", role: "CEO & Founder", avatar: "AM", bio: "15+ years in photography. Former National Geographic photographer turned entrepreneur.", social: { twitter: "#", instagram: "#", linkedin: "#" } },
  { name: "Sarah Chen", role: "Head of Curation", avatar: "SC", bio: "Award-winning landscape photographer with expertise in mirrorless camera systems.", social: { twitter: "#", instagram: "#", linkedin: "#" } },
  { name: "Omar Patel", role: "Lead Developer", avatar: "OP", bio: "Full-stack engineer passionate about building seamless e-commerce experiences.", social: { twitter: "#", instagram: "#", linkedin: "#" } },
  { name: "Layla Hassan", role: "Marketing Director", avatar: "LH", bio: "Digital marketing expert specializing in creative and photography brands.", social: { twitter: "#", instagram: "#", linkedin: "#" } },
  { name: "James Rivera", role: "Customer Success", avatar: "JR", bio: "Dedicated to helping photographers find exactly the right gear for their needs.", social: { twitter: "#", instagram: "#", linkedin: "#" } },
  { name: "Emma Wilson", role: "Logistics Manager", avatar: "EW", bio: "Ensures every order arrives safely and on time, no matter the destination.", social: { twitter: "#", instagram: "#", linkedin: "#" } },
];

const milestones = [
  { year: "2018", event: "Founded CamerCart in a small studio apartment" },
  { year: "2019", event: "Reached 1,000 satisfied customers" },
  { year: "2021", event: "Expanded to 500+ premium products" },
  { year: "2023", event: "Launched professional photographer partnership program" },
  { year: "2025", event: "10,000+ happy customers worldwide" },
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 py-20 px-6 text-center text-white">
        <h1 className="font-serif text-4xl font-bold mb-3">About CamerCart</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          We are a team of passionate photographers dedicated to bringing you the best camera equipment on the market.
        </p>
      </div>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-6 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Mission</span>
            <h2 className="font-serif text-3xl font-bold text-gray-800 mt-2 mb-4">Empowering Photographers Worldwide</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              CamerCart was founded in 2018 with a simple mission: make professional-grade photography equipment accessible to everyone, from passionate hobbyists to seasoned professionals.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We personally test and curate every product in our catalog, so you can shop with confidence knowing that each item meets our rigorous standards for quality and performance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: "500+", label: "Products" },
              { num: "10k+", label: "Customers" },
              { num: "5★", label: "Avg Rating" },
              { num: "30", label: "Day Returns" },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                <p className="text-3xl font-bold text-blue-600 font-serif">{s.num}</p>
                <p className="text-gray-500 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-serif text-3xl font-bold text-center text-gray-800 mb-2">Meet Our Team</h2>
          <p className="text-center text-gray-500 mb-10">The passionate people behind CamerCart</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(member => (
              <div key={member.name} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow duration-200 border border-gray-100">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-slate-700 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {member.avatar}
                </div>
                <h3 className="font-semibold text-gray-800 text-lg">{member.name}</h3>
                <p className="text-blue-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{member.bio}</p>
                <div className="flex justify-center gap-3">
                  {Object.entries(member.social).map(([platform, href]) => (
                    <a key={platform} href={href} className="w-8 h-8 bg-slate-200 hover:bg-blue-500 hover:text-white rounded-full flex items-center justify-center text-xs text-gray-500 transition-colors duration-200 no-underline capitalize">
                      {platform[0].toUpperCase()}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-6 py-16 w-full">
        <h2 className="font-serif text-3xl font-bold text-center text-gray-800 mb-2">Our Journey</h2>
        <p className="text-center text-gray-500 mb-10">How we grew from a small idea to a global store</p>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" />
          {milestones.map((m, i) => (
            <div key={m.year} className={`flex items-center gap-6 mb-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 inline-block max-w-xs">
                  <p className="font-semibold text-blue-600 text-sm">{m.year}</p>
                  <p className="text-gray-600 text-sm">{m.event}</p>
                </div>
              </div>
              <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow-md z-10 flex-shrink-0" />
              <div className="flex-1" />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
