import { motion, AnimatePresence } from "framer-motion";
import { Profile } from "../data/profile";



export default function ProfileHeader({ profile, isCompact }: { profile: Profile; isCompact: boolean }) {
  return (
    <div
      className={`transition-all duration-700 ease-in-out ${
        isCompact 
          ? "mb-4 pb-4" 
          : "mb-12 pb-8"
      } border-b border-gray-800`}
    >
      {/* Profile Content - Changes layout based on isCompact */}
      <div
        className={`flex items-center gap-6 transition-all duration-700 ease-in-out ${
          isCompact 
            ? "flex-row justify-start" 
            : "flex-col justify-center"
        }`}
      >
        {/* Profile Image */}
        {profile.image_url && (
          <div
            className="relative flex-shrink-0 transition-all duration-700 ease-in-out"
            style={{
              width: isCompact ? "80px" : "128px",
              height: isCompact ? "80px" : "128px",
            }}
          >
            <div
              className="relative w-full h-full rounded-full overflow-hidden border-green-400 shadow-lg shadow-green-400/20 transition-all duration-700 ease-in-out"
              style={{
                borderWidth: isCompact ? "3px" : "4px",
                borderStyle: "solid"
              }}
            >
              <img
                src={profile.image_url}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
            {!isCompact && (
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-green-400"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>
        )}

        {/* Name and Title */}
        <div
          className={`transition-all duration-700 ease-in-out ${
            isCompact ? "text-left" : "text-center"
          }`}
        >
          <h1
            className="font-bold text-green-400 font-mono tracking-wider transition-all duration-700 ease-in-out"
            style={{
              fontSize: isCompact ? "1.5rem" : "2.25rem",
              marginBottom: isCompact ? "0.25rem" : "0.5rem",
            }}
          >
            {profile.name}
          </h1>
          <p
            className="text-gray-400 font-mono transition-all duration-700 ease-in-out"
            style={{
              fontSize: isCompact ? "0.875rem" : "1.25rem",
            }}
          >
            {profile.title}
          </p>
                  <div className={`flex items-center w-full  py-4 gap-2 ${isCompact ? "justify-start" : "justify-center "}`}>
           <svg
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            aria-label="PDF"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>PDF</title>
            <rect x="3" y="3" width="18" height="18" rx="2" fill="#F43F5E" />
            <text
              x="12"
              y="16"
              textAnchor="middle"
              fontSize="9"
              fontWeight="bold"
              fill="#fff"
              fontFamily="monospace"
              dominantBaseline="middle"
            >
              PDF
            </text>
          </svg>
          <a
            href="/cv_ranostaj.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 underline hover:text-green-300 transition-colors duration-300"
          >
            Resume.pdf
          </a>
        </div>
        </div>
      </div>


    </div>
  );
}