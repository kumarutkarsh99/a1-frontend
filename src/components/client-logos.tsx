// src/components/ClientLogos.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Logo {
  name: string;
  logo?: {
    asset: {
      url: string;
    };
  };
}
interface ClientLogosProps {
  title?: string;
  subtitle?: string;
  logos?: Logo[];
}

export default function ClientLogos({
  title,
  subtitle,
  logos = [],
}: ClientLogosProps) {
  if (!logos || logos.length === 0) {
    return null;
  }

  const duplicatedLogos = [...logos, ...logos];

  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{title}</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="relative overflow-hidden group">
          <motion.div
            className="flex"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ ease: "linear", duration: 40, repeat: Infinity }}
          >
            {duplicatedLogos.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center w-48 mx-6"
              >
                {client.logo?.asset?.url ? (
                  <Image
                    src={client.logo.asset.url}
                    alt={client.name}
                    width={150}
                    height={60}
                    className="object-contain h-16 w-auto grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                ) : (
                  <div className="w-36 h-12 bg-slate-200 rounded flex items-center justify-center">
                    <span className="text-slate-600 font-semibold text-sm">
                      {client.name}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
