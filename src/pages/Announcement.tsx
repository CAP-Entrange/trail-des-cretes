import { motion } from "framer-motion";
import { Facebook, Instagram, MapPin } from "lucide-react";
import StarField from "@/components/v2/StarField";
import ClubModal from "@/components/ClubModal";
import Logo from "@/components/Logo";
import { g, gradientText } from "@/components/v2/theme";
import { announcement, club } from "@/data/content";

const socials = [
  { label: "Facebook", url: club.socials.facebook, Icon: Facebook },
  { label: "Instagram", url: club.socials.instagram, Icon: Instagram },
].filter((s) => s.url);

const Announcement = () => (
  <div className="relative min-h-screen flex flex-col" style={{ backgroundColor: "#080b14" }}>
    <StarField />

    <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-16 overflow-hidden">
      <Logo />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl text-center flex flex-col items-center"
      >
        <p className="uppercase tracking-[0.3em] text-sm mb-4" style={{ color: g.light }}>
          {announcement.eventName}
        </p>
        <h1 className="font-display text-5xl sm:text-7xl leading-none mb-6" style={gradientText}>
          {announcement.title}
        </h1>
        <p className="text-lg sm:text-xl mb-3" style={{ color: "rgba(255,255,255,0.85)" }}>
          {announcement.text}
        </p>
        <p style={{ color: "rgba(255,255,255,0.55)" }}>{announcement.thanks}</p>

        <div className="w-16 h-px my-10" style={{ backgroundColor: g.a50 }} />

        <h2 className="font-display text-3xl sm:text-4xl mb-3" style={{ color: "white" }}>
          {announcement.followTitle}
        </h2>
        <p className="mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>{announcement.followText}</p>

        <div className="flex flex-col sm:flex-row gap-4">
          {socials.map(({ label, url, Icon }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 font-display text-xl px-8 py-4 tracking-wider transition-all hover:brightness-110"
              style={{ backgroundColor: g.primary, color: "white" }}
            >
              <Icon className="w-5 h-5" />
              {label}
            </a>
          ))}
        </div>
      </motion.div>
    </main>

    <footer
      className="relative z-10 py-8 px-4 text-center text-sm"
      style={{ borderTop: `1px solid ${g.a20}`, color: "rgba(255,255,255,0.4)" }}
    >
      <p className="flex items-center justify-center gap-2 mb-1">
        <MapPin className="w-4 h-4" />
        {announcement.location}
      </p>
      <p>
        Organisé par{" "}
        <ClubModal>
          <button className="underline decoration-dotted underline-offset-4 cursor-pointer" style={{ color: g.light }}>
            {club.name}
          </button>
        </ClubModal>
      </p>
    </footer>
  </div>
);

export default Announcement;
